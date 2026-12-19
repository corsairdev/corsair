// API contracts from https://api.checklyhq.com/openapi.json.
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const httpsUrl = z.url({ protocol: /^https$/ }).refine((raw) => {
	try {
		const u = new URL(raw);
		return !u.username && !u.password && !u.hash;
	} catch {
		return false;
	}
});
const outAccountAddonTier = z.object({
	tier: z.string().nullish(),
	tierDisplayName: z.string().nullish(),
});
const outAccountAddons = z.object({
	communicate: outAccountAddonTier.nullish(),
	resolve: outAccountAddonTier.nullish(),
});
const outAccountAlertSettings = z.record(z.string(), z.json());
const outAccountSlackIntegration = z.object({
	type: z.string(),
	connected: z.boolean().nullish(),
	entitled: z.boolean().nullish(),
});
const outAccountGenericIntegration = z.object({
	type: z.string(),
	connected: z.boolean().nullish(),
	entitled: z.boolean().nullish(),
});
const outAccountIntegration = z.union([
	outAccountSlackIntegration,
	outAccountGenericIntegration,
]);
const outAccount = z.object({
	id: z.string(),
	name: z.string().nullish(),
	runtimeId: z.string().nullish(),
	plan: z.string().nullish(),
	planDisplayName: z.string().nullish(),
	addons: outAccountAddons.nullish(),
	alertSettings: outAccountAlertSettings.nullish(),
	features: z.array(z.string()).nullish(),
	integrations: z.array(outAccountIntegration).nullish(),
});
const outAccountList = z.array(outAccount);
const outAccountEntitlementLocation = z.object({
	id: z.string(),
	name: z.string(),
	available: z.boolean().nullish(),
});
const outAccountEntitlementLocations = z.object({
	all: z.array(outAccountEntitlementLocation),
	maxPerCheck: numeric.nullish(),
});
const outAccountRequiredAddon = z.object({
	name: z.string(),
	displayName: z.string().nullish(),
	tier: z.string().nullish(),
	tierDisplayName: z.string().nullish(),
});
const outAccountEntitlement = z.object({
	key: z.string(),
	name: z.string(),
	description: z.string().nullish(),
	type: z.string(),
	enabled: z.boolean().nullish(),
	quantity: numeric.nullish(),
	requiredPlan: z.string().nullish(),
	requiredPlanDisplayName: z.string().nullish(),
	requiredAddon: outAccountRequiredAddon.nullish(),
});
const outEntitlements = z.object({
	plan: z.string().nullish(),
	planDisplayName: z.string().nullish(),
	addons: outAccountAddons.nullish(),
	locations: outAccountEntitlementLocations.nullish(),
	entitlements: z.array(outAccountEntitlement).nullish(),
});
const outAccountMember = z.object({
	type: z.string(),
	accountId: z.string().nullish(),
	userId: z.string().nullish(),
	name: z.string().nullable(),
	email: z.string().nullish(),
	role: z.string().nullish(),
	customRole: z
		.object({ id: z.string(), name: z.string() })
		.nullable()
		.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	isSupportMembership: z.boolean().nullish(),
	ssoEnabled: z.boolean().nullish(),
	mfaEnabled: z.boolean().nullish(),
});
const outAccountInvite = z.object({
	type: z.string(),
	id: z.string().nullish(),
	accountId: z.string().nullish(),
	email: z.string().nullish(),
	role: z.string().nullish(),
	customRole: z
		.object({ id: z.string(), name: z.string() })
		.nullable()
		.nullish(),
	status: z.string().nullish(),
	inviterEmail: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	expiresAt: z.string().nullish(),
});
const outAccountMembersListItems = z.union([
	outAccountMember,
	outAccountInvite,
]);
const outAccountMembersList = z.object({
	members: z.array(outAccountMembersListItems).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outType = z.string();
const outAlertChanelSubscription = z.object({
	id: numeric.nullish(),
	checkId: z.string().nullable().nullish(),
	groupId: numeric.nullable().nullish(),
	activated: z.boolean(),
});
const outAlertChanelSubscriptionList = z.array(outAlertChanelSubscription);
const outBindingProjectV1 = z.object({
	id: z.string(),
	logicalId: z.string().nullish(),
	name: z.string(),
});
const outProjectBindingDetailsV1 = z.object({
	logicalId: z.string(),
	pending: z.boolean(),
});
const outProjectBindingOwnerV1 = z
	.object({ project: outBindingProjectV1, binding: outProjectBindingDetailsV1 })
	.nullable();
const outProjectBindingV1 = z.object({
	project: outBindingProjectV1,
	binding: outProjectBindingDetailsV1,
});
const outProjectBindingReferencesV1 = z.array(outProjectBindingV1);
const outProjectBindingsV1 = z.object({
	owner: outProjectBindingOwnerV1,
	references: outProjectBindingReferencesV1,
});
const outAlertChannelRead = z.object({
	id: numeric,
	type: outType,
	subscriptions: outAlertChanelSubscriptionList.nullish(),
	sendRecovery: z.boolean().nullish(),
	sendFailure: z.boolean().nullish(),
	sendDegraded: z.boolean().nullish(),
	sslExpiry: z.boolean().nullish(),
	sslExpiryThreshold: numeric.nullish(),
	autoSubscribe: z.boolean().nullish(),
	sendErrorGroupCreated: z.boolean().nullable().nullish(),
	sendErrorGroupRegression: z.boolean().nullable().nullish(),
	sendErrorGroupResolved: z.boolean().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
});
const outAlertChannelList = z.array(outAlertChannelRead);
const outAlertGroupSource = z.object({
	sourceType: z.string().nullish(),
	id: z.string().nullable(),
	name: z.string().nullable(),
	type: z.string().nullable(),
});
const outAlertGroup = z.object({
	id: z.string(),
	state: z.string().nullish(),
	priority: z.string().nullable().nullish(),
	title: z.string().nullish(),
	firingCount: numeric.nullish(),
	count: numeric,
	alertCount: numeric.nullish(),
	firedAt: z.string().nullish(),
	lastFiredAt: z.string().nullish(),
	acknowledgedAt: z.string().nullable().nullish(),
	acknowledgedByUserId: z.string().nullable().nullish(),
	resolvedAt: z.string().nullable().nullish(),
	resolvedByUserId: z.string().nullable().nullish(),
	resolvedBy: z.string().nullable().nullish(),
	snoozedUntil: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	alertSources: z.array(outAlertGroupSource).nullish(),
});
const outAlertGroupList = z.object({
	groups: z.array(outAlertGroup),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outAlertGroupDetail = z.object({
	id: z.string(),
	state: z.string().nullish(),
	priority: z.string().nullable().nullish(),
	title: z.string().nullish(),
	firingCount: numeric.nullish(),
	count: numeric,
	alertCount: numeric.nullish(),
	firedAt: z.string().nullish(),
	lastFiredAt: z.string().nullish(),
	acknowledgedAt: z.string().nullable().nullish(),
	acknowledgedByUserId: z.string().nullable().nullish(),
	resolvedAt: z.string().nullable().nullish(),
	resolvedByUserId: z.string().nullable().nullish(),
	resolvedBy: z.string().nullable().nullish(),
	snoozedUntil: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	alertSources: z.array(outAlertGroupSource).nullish(),
	escalationStepRunCount: numeric.nullable().nullish(),
	escalationVersion: z.string().nullable().nullish(),
});
const outAlertGroupAlert = z.object({
	id: z.string(),
	groupId: z.string().nullish(),
	sourceType: z.string().nullish(),
	alertSourceId: z.string().nullable().nullish(),
	checkId: z.string().nullable().nullish(),
	dedupeKey: z.string().nullish(),
	state: z.string().nullish(),
	priority: z.string().nullable().nullish(),
	sourceSeverity: z.string().nullable().nullish(),
	title: z.string().nullish(),
	description: z.string().nullable().nullish(),
	labels: z.record(z.string(), z.string()).nullish(),
	firingCount: numeric.nullish(),
	count: numeric,
	firedAt: z.string().nullish(),
	lastFiredAt: z.string().nullish(),
	resolvedAt: z.string().nullable().nullish(),
	resolvedBy: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outAlertGroupAlertList = z.object({
	alerts: z.array(outAlertGroupAlert).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outAlertGroupTimelineEntry = z.object({
	id: z.string(),
	groupId: z.string().nullish(),
	alertId: z.string().nullable().nullish(),
	kind: z.string().nullish(),
	actorUserId: z.string().nullable().nullish(),
	occurredAt: z.string().nullish(),
	details: z.record(z.string(), z.null()).nullable().nullish(),
});
const outAlertGroupTimelineEntryList = z.object({
	entries: z.array(outAlertGroupTimelineEntry).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outModel5 = z.string();
const outStatus = z.string();
const outAlertConfig = z.record(z.string(), z.json());
const outCheckType = z.string();
const outAlertNotification = z.object({
	id: z.string(),
	type: outModel5.nullish(),
	status: outStatus.nullish(),
	alertConfig: outAlertConfig.nullish(),
	notificationResult: z.string().nullable().nullish(),
	timestamp: z.string().nullable().nullish(),
	checkType: outCheckType.nullish(),
	checkId: z.string().nullish(),
	checkAlertId: z.string().nullish(),
	alertChannelId: numeric.nullish(),
	checkResultId: z.string().nullish(),
});
const outAlertNotificationList = z.array(outAlertNotification);
const outAlertSource = z.object({
	id: z.string(),
	name: z.string(),
	type: z.string(),
	enabled: z.boolean().nullish(),
	escalationPolicy: z
		.object({ id: z.string(), name: z.string() })
		.nullable()
		.nullish(),
	slackChannel: z
		.object({
			id: z.string(),
			name: z.string(),
			workspaceMismatch: z.boolean().nullish(),
		})
		.nullable()
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outAlertSourceList = z.object({
	alertSources: z.array(outAlertSource).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outAnalyticsSeriesRow = z.record(z.string(), z.json());
const outAnalyticsSeriesData = z.union([
	z.array(outAnalyticsSeriesRow),
	outAnalyticsSeriesRow,
]);
const outAnalyticsSeriesEntry = z.object({ data: outAnalyticsSeriesData });
const outAnalyticsPagination = z.object({
	page: numeric.nullish(),
	limit: numeric.nullish(),
});
const outAnalyticsMetricMetadata = z.object({
	unit: z.string().nullish(),
	label: z.string().nullish(),
	aggregation: z.string().nullish(),
});
const outAnalyticsApiCheckMetadata = z.object({
	responseTime: outAnalyticsMetricMetadata.nullish(),
	wait: outAnalyticsMetricMetadata.nullish(),
	dns: outAnalyticsMetricMetadata.nullish(),
	tcp: outAnalyticsMetricMetadata.nullish(),
	firstByte: outAnalyticsMetricMetadata.nullish(),
	download: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	responseTime_avg: outAnalyticsMetricMetadata.nullish(),
	responseTime_max: outAnalyticsMetricMetadata.nullish(),
	responseTime_median: outAnalyticsMetricMetadata.nullish(),
	responseTime_min: outAnalyticsMetricMetadata.nullish(),
	responseTime_p50: outAnalyticsMetricMetadata.nullish(),
	responseTime_p90: outAnalyticsMetricMetadata.nullish(),
	responseTime_p95: outAnalyticsMetricMetadata.nullish(),
	responseTime_p99: outAnalyticsMetricMetadata.nullish(),
	responseTime_stddev: outAnalyticsMetricMetadata.nullish(),
	responseTime_sum: outAnalyticsMetricMetadata.nullish(),
	wait_avg: outAnalyticsMetricMetadata.nullish(),
	wait_max: outAnalyticsMetricMetadata.nullish(),
	wait_median: outAnalyticsMetricMetadata.nullish(),
	wait_min: outAnalyticsMetricMetadata.nullish(),
	wait_p50: outAnalyticsMetricMetadata.nullish(),
	wait_p90: outAnalyticsMetricMetadata.nullish(),
	wait_p95: outAnalyticsMetricMetadata.nullish(),
	wait_p99: outAnalyticsMetricMetadata.nullish(),
	wait_stddev: outAnalyticsMetricMetadata.nullish(),
	wait_sum: outAnalyticsMetricMetadata.nullish(),
	dns_avg: outAnalyticsMetricMetadata.nullish(),
	dns_max: outAnalyticsMetricMetadata.nullish(),
	dns_median: outAnalyticsMetricMetadata.nullish(),
	dns_min: outAnalyticsMetricMetadata.nullish(),
	dns_p50: outAnalyticsMetricMetadata.nullish(),
	dns_p90: outAnalyticsMetricMetadata.nullish(),
	dns_p95: outAnalyticsMetricMetadata.nullish(),
	dns_p99: outAnalyticsMetricMetadata.nullish(),
	dns_stddev: outAnalyticsMetricMetadata.nullish(),
	dns_sum: outAnalyticsMetricMetadata.nullish(),
	tcp_avg: outAnalyticsMetricMetadata.nullish(),
	tcp_max: outAnalyticsMetricMetadata.nullish(),
	tcp_median: outAnalyticsMetricMetadata.nullish(),
	tcp_min: outAnalyticsMetricMetadata.nullish(),
	tcp_p50: outAnalyticsMetricMetadata.nullish(),
	tcp_p90: outAnalyticsMetricMetadata.nullish(),
	tcp_p95: outAnalyticsMetricMetadata.nullish(),
	tcp_p99: outAnalyticsMetricMetadata.nullish(),
	tcp_stddev: outAnalyticsMetricMetadata.nullish(),
	tcp_sum: outAnalyticsMetricMetadata.nullish(),
	firstByte_avg: outAnalyticsMetricMetadata.nullish(),
	firstByte_max: outAnalyticsMetricMetadata.nullish(),
	firstByte_median: outAnalyticsMetricMetadata.nullish(),
	firstByte_min: outAnalyticsMetricMetadata.nullish(),
	firstByte_p50: outAnalyticsMetricMetadata.nullish(),
	firstByte_p90: outAnalyticsMetricMetadata.nullish(),
	firstByte_p95: outAnalyticsMetricMetadata.nullish(),
	firstByte_p99: outAnalyticsMetricMetadata.nullish(),
	firstByte_stddev: outAnalyticsMetricMetadata.nullish(),
	firstByte_sum: outAnalyticsMetricMetadata.nullish(),
	download_avg: outAnalyticsMetricMetadata.nullish(),
	download_max: outAnalyticsMetricMetadata.nullish(),
	download_median: outAnalyticsMetricMetadata.nullish(),
	download_min: outAnalyticsMetricMetadata.nullish(),
	download_p50: outAnalyticsMetricMetadata.nullish(),
	download_p90: outAnalyticsMetricMetadata.nullish(),
	download_p95: outAnalyticsMetricMetadata.nullish(),
	download_p99: outAnalyticsMetricMetadata.nullish(),
	download_stddev: outAnalyticsMetricMetadata.nullish(),
	download_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsApiCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsApiCheckMetadata.nullish(),
});
const outAnalyticsBrowserCheckMetadata = z.object({
	responseTime: outAnalyticsMetricMetadata.nullish(),
	TTFB: outAnalyticsMetricMetadata.nullish(),
	FCP: outAnalyticsMetricMetadata.nullish(),
	LCP: outAnalyticsMetricMetadata.nullish(),
	CLS: outAnalyticsMetricMetadata.nullish(),
	TBT: outAnalyticsMetricMetadata.nullish(),
	consoleErrors: outAnalyticsMetricMetadata.nullish(),
	networkErrors: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors: outAnalyticsMetricMetadata.nullish(),
	documentErrors: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	responseTime_avg: outAnalyticsMetricMetadata.nullish(),
	responseTime_max: outAnalyticsMetricMetadata.nullish(),
	responseTime_median: outAnalyticsMetricMetadata.nullish(),
	responseTime_min: outAnalyticsMetricMetadata.nullish(),
	responseTime_p50: outAnalyticsMetricMetadata.nullish(),
	responseTime_p90: outAnalyticsMetricMetadata.nullish(),
	responseTime_p95: outAnalyticsMetricMetadata.nullish(),
	responseTime_p99: outAnalyticsMetricMetadata.nullish(),
	responseTime_stddev: outAnalyticsMetricMetadata.nullish(),
	responseTime_sum: outAnalyticsMetricMetadata.nullish(),
	TTFB_avg: outAnalyticsMetricMetadata.nullish(),
	TTFB_max: outAnalyticsMetricMetadata.nullish(),
	TTFB_median: outAnalyticsMetricMetadata.nullish(),
	TTFB_min: outAnalyticsMetricMetadata.nullish(),
	TTFB_p50: outAnalyticsMetricMetadata.nullish(),
	TTFB_p90: outAnalyticsMetricMetadata.nullish(),
	TTFB_p95: outAnalyticsMetricMetadata.nullish(),
	TTFB_p99: outAnalyticsMetricMetadata.nullish(),
	TTFB_stddev: outAnalyticsMetricMetadata.nullish(),
	TTFB_sum: outAnalyticsMetricMetadata.nullish(),
	FCP_avg: outAnalyticsMetricMetadata.nullish(),
	FCP_max: outAnalyticsMetricMetadata.nullish(),
	FCP_median: outAnalyticsMetricMetadata.nullish(),
	FCP_min: outAnalyticsMetricMetadata.nullish(),
	FCP_p50: outAnalyticsMetricMetadata.nullish(),
	FCP_p90: outAnalyticsMetricMetadata.nullish(),
	FCP_p95: outAnalyticsMetricMetadata.nullish(),
	FCP_p99: outAnalyticsMetricMetadata.nullish(),
	FCP_stddev: outAnalyticsMetricMetadata.nullish(),
	FCP_sum: outAnalyticsMetricMetadata.nullish(),
	LCP_avg: outAnalyticsMetricMetadata.nullish(),
	LCP_max: outAnalyticsMetricMetadata.nullish(),
	LCP_median: outAnalyticsMetricMetadata.nullish(),
	LCP_min: outAnalyticsMetricMetadata.nullish(),
	LCP_p50: outAnalyticsMetricMetadata.nullish(),
	LCP_p90: outAnalyticsMetricMetadata.nullish(),
	LCP_p95: outAnalyticsMetricMetadata.nullish(),
	LCP_p99: outAnalyticsMetricMetadata.nullish(),
	LCP_stddev: outAnalyticsMetricMetadata.nullish(),
	LCP_sum: outAnalyticsMetricMetadata.nullish(),
	CLS_avg: outAnalyticsMetricMetadata.nullish(),
	CLS_max: outAnalyticsMetricMetadata.nullish(),
	CLS_median: outAnalyticsMetricMetadata.nullish(),
	CLS_min: outAnalyticsMetricMetadata.nullish(),
	CLS_p50: outAnalyticsMetricMetadata.nullish(),
	CLS_p90: outAnalyticsMetricMetadata.nullish(),
	CLS_p95: outAnalyticsMetricMetadata.nullish(),
	CLS_p99: outAnalyticsMetricMetadata.nullish(),
	CLS_stddev: outAnalyticsMetricMetadata.nullish(),
	CLS_sum: outAnalyticsMetricMetadata.nullish(),
	TBT_avg: outAnalyticsMetricMetadata.nullish(),
	TBT_max: outAnalyticsMetricMetadata.nullish(),
	TBT_median: outAnalyticsMetricMetadata.nullish(),
	TBT_min: outAnalyticsMetricMetadata.nullish(),
	TBT_p50: outAnalyticsMetricMetadata.nullish(),
	TBT_p90: outAnalyticsMetricMetadata.nullish(),
	TBT_p95: outAnalyticsMetricMetadata.nullish(),
	TBT_p99: outAnalyticsMetricMetadata.nullish(),
	TBT_stddev: outAnalyticsMetricMetadata.nullish(),
	TBT_sum: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_avg: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_max: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_median: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_min: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_p50: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_p90: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_p95: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_p99: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_stddev: outAnalyticsMetricMetadata.nullish(),
	consoleErrors_sum: outAnalyticsMetricMetadata.nullish(),
	networkErrors_avg: outAnalyticsMetricMetadata.nullish(),
	networkErrors_max: outAnalyticsMetricMetadata.nullish(),
	networkErrors_median: outAnalyticsMetricMetadata.nullish(),
	networkErrors_min: outAnalyticsMetricMetadata.nullish(),
	networkErrors_p50: outAnalyticsMetricMetadata.nullish(),
	networkErrors_p90: outAnalyticsMetricMetadata.nullish(),
	networkErrors_p95: outAnalyticsMetricMetadata.nullish(),
	networkErrors_p99: outAnalyticsMetricMetadata.nullish(),
	networkErrors_stddev: outAnalyticsMetricMetadata.nullish(),
	networkErrors_sum: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_avg: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_max: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_median: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_min: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_p50: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_p90: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_p95: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_p99: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_stddev: outAnalyticsMetricMetadata.nullish(),
	userScriptErrors_sum: outAnalyticsMetricMetadata.nullish(),
	documentErrors_avg: outAnalyticsMetricMetadata.nullish(),
	documentErrors_max: outAnalyticsMetricMetadata.nullish(),
	documentErrors_median: outAnalyticsMetricMetadata.nullish(),
	documentErrors_min: outAnalyticsMetricMetadata.nullish(),
	documentErrors_p50: outAnalyticsMetricMetadata.nullish(),
	documentErrors_p90: outAnalyticsMetricMetadata.nullish(),
	documentErrors_p95: outAnalyticsMetricMetadata.nullish(),
	documentErrors_p99: outAnalyticsMetricMetadata.nullish(),
	documentErrors_stddev: outAnalyticsMetricMetadata.nullish(),
	documentErrors_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsBrowserCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsBrowserCheckMetadata.nullish(),
});
const outAnalyticsBatchResponseItem = z.object({
	checkId: z.string(),
	checkType: z.string(),
	availability: numeric.nullable().nullish(),
	responseTime_avg: numeric.nullable().nullish(),
	responseTime_p50: numeric.nullable().nullish(),
	responseTime_p95: numeric.nullable().nullish(),
	responseTime_p99: numeric.nullable().nullish(),
	latency_avg: numeric.nullable().nullish(),
	latency_p50: numeric.nullable().nullish(),
	latency_p95: numeric.nullable().nullish(),
	latency_p99: numeric.nullable().nullish(),
	packetLoss_avg: numeric.nullable().nullish(),
	packetLoss_p95: numeric.nullable().nullish(),
	packetLoss_p99: numeric.nullable().nullish(),
	hopCount_avg: numeric.nullable().nullish(),
});
const outAnalyticsBatchResponse = z.array(outAnalyticsBatchResponseItem);
const inAnalyticsBatchRequest = z.strictObject({
	checkIds: z.array(z.string().min(1)).min(1),
});
const outAnalyticsDnsMonitorMetadata = z.object({
	total: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	total_avg: outAnalyticsMetricMetadata.nullish(),
	total_max: outAnalyticsMetricMetadata.nullish(),
	total_median: outAnalyticsMetricMetadata.nullish(),
	total_min: outAnalyticsMetricMetadata.nullish(),
	total_p50: outAnalyticsMetricMetadata.nullish(),
	total_p90: outAnalyticsMetricMetadata.nullish(),
	total_p95: outAnalyticsMetricMetadata.nullish(),
	total_p99: outAnalyticsMetricMetadata.nullish(),
	total_stddev: outAnalyticsMetricMetadata.nullish(),
	total_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsDnsMonitorResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsDnsMonitorMetadata.nullish(),
});
const outAnalyticsHeartbeatCheckMetadata = z.object({
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsHeartbeatCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsHeartbeatCheckMetadata.nullish(),
});
const outAnalyticsIcmpMonitorMetadata = z.object({
	packetLoss: outAnalyticsMetricMetadata.nullish(),
	latencyMin: outAnalyticsMetricMetadata.nullish(),
	latencyMax: outAnalyticsMetricMetadata.nullish(),
	latencyAvg: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	packetLoss_avg: outAnalyticsMetricMetadata.nullish(),
	packetLoss_max: outAnalyticsMetricMetadata.nullish(),
	packetLoss_median: outAnalyticsMetricMetadata.nullish(),
	packetLoss_min: outAnalyticsMetricMetadata.nullish(),
	packetLoss_p50: outAnalyticsMetricMetadata.nullish(),
	packetLoss_p90: outAnalyticsMetricMetadata.nullish(),
	packetLoss_p95: outAnalyticsMetricMetadata.nullish(),
	packetLoss_p99: outAnalyticsMetricMetadata.nullish(),
	packetLoss_stddev: outAnalyticsMetricMetadata.nullish(),
	packetLoss_sum: outAnalyticsMetricMetadata.nullish(),
	latencyMin_avg: outAnalyticsMetricMetadata.nullish(),
	latencyMin_max: outAnalyticsMetricMetadata.nullish(),
	latencyMin_median: outAnalyticsMetricMetadata.nullish(),
	latencyMin_min: outAnalyticsMetricMetadata.nullish(),
	latencyMin_p50: outAnalyticsMetricMetadata.nullish(),
	latencyMin_p90: outAnalyticsMetricMetadata.nullish(),
	latencyMin_p95: outAnalyticsMetricMetadata.nullish(),
	latencyMin_p99: outAnalyticsMetricMetadata.nullish(),
	latencyMin_stddev: outAnalyticsMetricMetadata.nullish(),
	latencyMin_sum: outAnalyticsMetricMetadata.nullish(),
	latencyMax_avg: outAnalyticsMetricMetadata.nullish(),
	latencyMax_max: outAnalyticsMetricMetadata.nullish(),
	latencyMax_median: outAnalyticsMetricMetadata.nullish(),
	latencyMax_min: outAnalyticsMetricMetadata.nullish(),
	latencyMax_p50: outAnalyticsMetricMetadata.nullish(),
	latencyMax_p90: outAnalyticsMetricMetadata.nullish(),
	latencyMax_p95: outAnalyticsMetricMetadata.nullish(),
	latencyMax_p99: outAnalyticsMetricMetadata.nullish(),
	latencyMax_stddev: outAnalyticsMetricMetadata.nullish(),
	latencyMax_sum: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_avg: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_max: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_median: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_min: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_p50: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_p90: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_p95: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_p99: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_stddev: outAnalyticsMetricMetadata.nullish(),
	latencyAvg_sum: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_avg: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_max: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_median: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_min: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_p50: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_p90: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_p95: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_p99: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_stddev: outAnalyticsMetricMetadata.nullish(),
	latencyStdDev_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsIcmpMonitorResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsIcmpMonitorMetadata.nullish(),
});
const outAnalyticsMetricDescriptor = z.object({
	name: z.string(),
	unit: z.string().nullish(),
	label: z.string().nullish(),
	type: z.string().nullish(),
	aggregated: z.boolean().nullish(),
});
const outAnalyticsMetricsResponse = z.array(outAnalyticsMetricDescriptor);
const outAnalyticsMultistepCheckMetadata = z.object({
	responseTime: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	responseTime_avg: outAnalyticsMetricMetadata.nullish(),
	responseTime_max: outAnalyticsMetricMetadata.nullish(),
	responseTime_median: outAnalyticsMetricMetadata.nullish(),
	responseTime_min: outAnalyticsMetricMetadata.nullish(),
	responseTime_p50: outAnalyticsMetricMetadata.nullish(),
	responseTime_p90: outAnalyticsMetricMetadata.nullish(),
	responseTime_p95: outAnalyticsMetricMetadata.nullish(),
	responseTime_p99: outAnalyticsMetricMetadata.nullish(),
	responseTime_stddev: outAnalyticsMetricMetadata.nullish(),
	responseTime_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsMultistepCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsMultistepCheckMetadata.nullish(),
});
const outAnalyticsPlaywrightCheckMetadata = z.object({
	responseTime: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	responseTime_avg: outAnalyticsMetricMetadata.nullish(),
	responseTime_max: outAnalyticsMetricMetadata.nullish(),
	responseTime_median: outAnalyticsMetricMetadata.nullish(),
	responseTime_min: outAnalyticsMetricMetadata.nullish(),
	responseTime_p50: outAnalyticsMetricMetadata.nullish(),
	responseTime_p90: outAnalyticsMetricMetadata.nullish(),
	responseTime_p95: outAnalyticsMetricMetadata.nullish(),
	responseTime_p99: outAnalyticsMetricMetadata.nullish(),
	responseTime_stddev: outAnalyticsMetricMetadata.nullish(),
	responseTime_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsPlaywrightCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsPlaywrightCheckMetadata.nullish(),
});
const outAnalyticsSslMonitorMetadata = z.object({
	handshakeTimeMs: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry: outAnalyticsMetricMetadata.nullish(),
	tlsVersion: outAnalyticsMetricMetadata.nullish(),
	cipherSuite: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified: outAnalyticsMetricMetadata.nullish(),
	chainTrusted: outAnalyticsMetricMetadata.nullish(),
	ocspStapled: outAnalyticsMetricMetadata.nullish(),
	keySizeBits: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict: outAnalyticsMetricMetadata.nullish(),
	baselineGrade: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_avg: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_max: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_median: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_min: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_p50: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_p90: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_p95: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_p99: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_stddev: outAnalyticsMetricMetadata.nullish(),
	handshakeTimeMs_sum: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_avg: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_max: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_median: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_min: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_p50: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_p90: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_p95: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_p99: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_stddev: outAnalyticsMetricMetadata.nullish(),
	daysUntilExpiry_sum: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_avg: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_max: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_median: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_min: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_p50: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_p90: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_p95: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_p99: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_stddev: outAnalyticsMetricMetadata.nullish(),
	tlsVersion_sum: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_avg: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_max: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_median: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_min: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_p50: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_p90: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_p95: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_p99: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_stddev: outAnalyticsMetricMetadata.nullish(),
	cipherSuite_sum: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_avg: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_max: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_median: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_min: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_p50: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_p90: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_p95: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_p99: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_stddev: outAnalyticsMetricMetadata.nullish(),
	hostnameVerified_sum: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_avg: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_max: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_median: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_min: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_p50: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_p90: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_p95: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_p99: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_stddev: outAnalyticsMetricMetadata.nullish(),
	chainTrusted_sum: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_avg: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_max: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_median: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_min: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_p50: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_p90: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_p95: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_p99: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_stddev: outAnalyticsMetricMetadata.nullish(),
	ocspStapled_sum: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_avg: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_max: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_median: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_min: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_p50: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_p90: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_p95: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_p99: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_stddev: outAnalyticsMetricMetadata.nullish(),
	keySizeBits_sum: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_avg: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_max: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_median: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_min: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_p50: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_p90: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_p95: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_p99: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_stddev: outAnalyticsMetricMetadata.nullish(),
	baselineVerdict_sum: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_avg: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_max: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_median: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_min: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_p50: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_p90: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_p95: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_p99: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_stddev: outAnalyticsMetricMetadata.nullish(),
	baselineGrade_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsSslMonitorResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsSslMonitorMetadata.nullish(),
});
const outAnalyticsTcpCheckMetadata = z.object({
	total: outAnalyticsMetricMetadata.nullish(),
	dns: outAnalyticsMetricMetadata.nullish(),
	connection: outAnalyticsMetricMetadata.nullish(),
	data: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	total_avg: outAnalyticsMetricMetadata.nullish(),
	total_max: outAnalyticsMetricMetadata.nullish(),
	total_median: outAnalyticsMetricMetadata.nullish(),
	total_min: outAnalyticsMetricMetadata.nullish(),
	total_p50: outAnalyticsMetricMetadata.nullish(),
	total_p90: outAnalyticsMetricMetadata.nullish(),
	total_p95: outAnalyticsMetricMetadata.nullish(),
	total_p99: outAnalyticsMetricMetadata.nullish(),
	total_stddev: outAnalyticsMetricMetadata.nullish(),
	total_sum: outAnalyticsMetricMetadata.nullish(),
	dns_avg: outAnalyticsMetricMetadata.nullish(),
	dns_max: outAnalyticsMetricMetadata.nullish(),
	dns_median: outAnalyticsMetricMetadata.nullish(),
	dns_min: outAnalyticsMetricMetadata.nullish(),
	dns_p50: outAnalyticsMetricMetadata.nullish(),
	dns_p90: outAnalyticsMetricMetadata.nullish(),
	dns_p95: outAnalyticsMetricMetadata.nullish(),
	dns_p99: outAnalyticsMetricMetadata.nullish(),
	dns_stddev: outAnalyticsMetricMetadata.nullish(),
	dns_sum: outAnalyticsMetricMetadata.nullish(),
	connection_avg: outAnalyticsMetricMetadata.nullish(),
	connection_max: outAnalyticsMetricMetadata.nullish(),
	connection_median: outAnalyticsMetricMetadata.nullish(),
	connection_min: outAnalyticsMetricMetadata.nullish(),
	connection_p50: outAnalyticsMetricMetadata.nullish(),
	connection_p90: outAnalyticsMetricMetadata.nullish(),
	connection_p95: outAnalyticsMetricMetadata.nullish(),
	connection_p99: outAnalyticsMetricMetadata.nullish(),
	connection_stddev: outAnalyticsMetricMetadata.nullish(),
	connection_sum: outAnalyticsMetricMetadata.nullish(),
	data_avg: outAnalyticsMetricMetadata.nullish(),
	data_max: outAnalyticsMetricMetadata.nullish(),
	data_median: outAnalyticsMetricMetadata.nullish(),
	data_min: outAnalyticsMetricMetadata.nullish(),
	data_p50: outAnalyticsMetricMetadata.nullish(),
	data_p90: outAnalyticsMetricMetadata.nullish(),
	data_p95: outAnalyticsMetricMetadata.nullish(),
	data_p99: outAnalyticsMetricMetadata.nullish(),
	data_stddev: outAnalyticsMetricMetadata.nullish(),
	data_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsTcpCheckResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsTcpCheckMetadata.nullish(),
});
const outAnalyticsUrlMonitorMetadata = z.object({
	responseTime: outAnalyticsMetricMetadata.nullish(),
	wait: outAnalyticsMetricMetadata.nullish(),
	dns: outAnalyticsMetricMetadata.nullish(),
	tcp: outAnalyticsMetricMetadata.nullish(),
	firstByte: outAnalyticsMetricMetadata.nullish(),
	download: outAnalyticsMetricMetadata.nullish(),
	availability: outAnalyticsMetricMetadata.nullish(),
	retries: outAnalyticsMetricMetadata.nullish(),
	responseTime_avg: outAnalyticsMetricMetadata.nullish(),
	responseTime_max: outAnalyticsMetricMetadata.nullish(),
	responseTime_median: outAnalyticsMetricMetadata.nullish(),
	responseTime_min: outAnalyticsMetricMetadata.nullish(),
	responseTime_p50: outAnalyticsMetricMetadata.nullish(),
	responseTime_p90: outAnalyticsMetricMetadata.nullish(),
	responseTime_p95: outAnalyticsMetricMetadata.nullish(),
	responseTime_p99: outAnalyticsMetricMetadata.nullish(),
	responseTime_stddev: outAnalyticsMetricMetadata.nullish(),
	responseTime_sum: outAnalyticsMetricMetadata.nullish(),
	wait_avg: outAnalyticsMetricMetadata.nullish(),
	wait_max: outAnalyticsMetricMetadata.nullish(),
	wait_median: outAnalyticsMetricMetadata.nullish(),
	wait_min: outAnalyticsMetricMetadata.nullish(),
	wait_p50: outAnalyticsMetricMetadata.nullish(),
	wait_p90: outAnalyticsMetricMetadata.nullish(),
	wait_p95: outAnalyticsMetricMetadata.nullish(),
	wait_p99: outAnalyticsMetricMetadata.nullish(),
	wait_stddev: outAnalyticsMetricMetadata.nullish(),
	wait_sum: outAnalyticsMetricMetadata.nullish(),
	dns_avg: outAnalyticsMetricMetadata.nullish(),
	dns_max: outAnalyticsMetricMetadata.nullish(),
	dns_median: outAnalyticsMetricMetadata.nullish(),
	dns_min: outAnalyticsMetricMetadata.nullish(),
	dns_p50: outAnalyticsMetricMetadata.nullish(),
	dns_p90: outAnalyticsMetricMetadata.nullish(),
	dns_p95: outAnalyticsMetricMetadata.nullish(),
	dns_p99: outAnalyticsMetricMetadata.nullish(),
	dns_stddev: outAnalyticsMetricMetadata.nullish(),
	dns_sum: outAnalyticsMetricMetadata.nullish(),
	tcp_avg: outAnalyticsMetricMetadata.nullish(),
	tcp_max: outAnalyticsMetricMetadata.nullish(),
	tcp_median: outAnalyticsMetricMetadata.nullish(),
	tcp_min: outAnalyticsMetricMetadata.nullish(),
	tcp_p50: outAnalyticsMetricMetadata.nullish(),
	tcp_p90: outAnalyticsMetricMetadata.nullish(),
	tcp_p95: outAnalyticsMetricMetadata.nullish(),
	tcp_p99: outAnalyticsMetricMetadata.nullish(),
	tcp_stddev: outAnalyticsMetricMetadata.nullish(),
	tcp_sum: outAnalyticsMetricMetadata.nullish(),
	firstByte_avg: outAnalyticsMetricMetadata.nullish(),
	firstByte_max: outAnalyticsMetricMetadata.nullish(),
	firstByte_median: outAnalyticsMetricMetadata.nullish(),
	firstByte_min: outAnalyticsMetricMetadata.nullish(),
	firstByte_p50: outAnalyticsMetricMetadata.nullish(),
	firstByte_p90: outAnalyticsMetricMetadata.nullish(),
	firstByte_p95: outAnalyticsMetricMetadata.nullish(),
	firstByte_p99: outAnalyticsMetricMetadata.nullish(),
	firstByte_stddev: outAnalyticsMetricMetadata.nullish(),
	firstByte_sum: outAnalyticsMetricMetadata.nullish(),
	download_avg: outAnalyticsMetricMetadata.nullish(),
	download_max: outAnalyticsMetricMetadata.nullish(),
	download_median: outAnalyticsMetricMetadata.nullish(),
	download_min: outAnalyticsMetricMetadata.nullish(),
	download_p50: outAnalyticsMetricMetadata.nullish(),
	download_p90: outAnalyticsMetricMetadata.nullish(),
	download_p95: outAnalyticsMetricMetadata.nullish(),
	download_p99: outAnalyticsMetricMetadata.nullish(),
	download_stddev: outAnalyticsMetricMetadata.nullish(),
	download_sum: outAnalyticsMetricMetadata.nullish(),
});
const outAnalyticsUrlMonitorResponse = z.object({
	checkId: z.string().nullish(),
	name: z.string(),
	checkType: z.string().nullish(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	frequency: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	series: z.array(outAnalyticsSeriesEntry).nullish(),
	pagination: outAnalyticsPagination.nullish(),
	metadata: outAnalyticsUrlMonitorMetadata.nullish(),
});
const outSpendingCap = z.object({
	spendingCapCents: numeric.nullable(),
	standing: z
		.object({
			measuredAt: z.string().nullish(),
			pools: z
				.object({
					API: z.object({
						used: numeric.nullish(),
						included: numeric.nullish(),
						overageRuns: numeric.nullish(),
						overageCents: numeric.nullish(),
					}),
					BROWSER: z.object({
						used: numeric.nullish(),
						included: numeric.nullish(),
						overageRuns: numeric.nullish(),
						overageCents: numeric.nullish(),
					}),
					ERROR_EVENTS: z
						.object({
							used: numeric.nullish(),
							included: numeric.nullish(),
							overageEvents: numeric.nullish(),
							overageCents: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			overageCents: numeric.nullish(),
			limit: z
				.object({
					capCents: numeric.nullish(),
					state: z.string().nullish(),
					closeAtCents: numeric.nullable().nullish(),
				})
				.nullable()
				.nullish(),
		})
		.nullable(),
});
const outCheckAlert = z.object({
	id: z.string().nullish(),
	name: z.string(),
	checkId: z.string().nullish(),
	alertType: z.string().nullish(),
	checkType: z.string().nullish(),
	runLocation: z.string().nullable().nullish(),
	responseTime: numeric.nullable().nullish(),
	error: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	startedAt: z.string().nullish(),
});
const outCheckAlertList = z.array(outCheckAlert);
const outCheckGroupTagList = z.array(z.string());
const outModel7 = z.string();
const outCheckGroupLocationList = z.array(outModel7);
const outKeyValue = z.object({
	key: z.string(),
	value: z.string(),
	locked: z.boolean().nullish(),
});
const outQueryParameterList = z.array(outKeyValue);
const outAssertionSource = z.string();
const outAssertionComparison = z.string();
const outAssertion = z.object({
	source: outAssertionSource.nullish(),
	comparison: outAssertionComparison.nullish(),
	property: z.string().nullish(),
	target: z.string().nullish(),
	regex: z.string().nullable().nullish(),
});
const outAssertionList = z.array(outAssertion);
const outCheckGroupAPICheckDefaults = z.object({
	queryParameters: outQueryParameterList.nullish(),
	assertions: outAssertionList.nullish(),
});
const outEscalationType = z.string();
const outAlertSettingsReminders = z.object({
	amount: numeric.nullish(),
	interval: numeric.nullish(),
});
const outAlertSettingsSSLCertificates = z.object({
	enabled: z.boolean().nullish(),
	alertThreshold: numeric.nullish(),
});
const outAlertSettingsRunBasedEscalation = z.object({
	failedRunThreshold: numeric,
});
const outAlertSettingsTimeBasedEscalation = z.object({
	minutesFailingThreshold: numeric,
});
const outParallelRunFailureThreshold = z.object({
	enabled: z.boolean().nullish(),
	percentage: numeric.nullish(),
});
const outCheckGroupAlertSettings = z.object({
	escalationType: outEscalationType.nullish(),
	reminders: outAlertSettingsReminders.nullish(),
	sslCertificates: outAlertSettingsSSLCertificates.nullish(),
	runBasedEscalation: outAlertSettingsRunBasedEscalation.nullish(),
	timeBasedEscalation: outAlertSettingsTimeBasedEscalation.nullish(),
	parallelRunFailureThreshold: outParallelRunFailureThreshold.nullish(),
});
const outModel8 = z.object({ alertChannelId: numeric, activated: z.boolean() });
const outAlertChannelSubscriptionCreateList = z.array(outModel8);
const outRuntimeId = z.string().nullable();
const outPrivateLocations = z.array(z.string()).nullable();
const outRetryStrategyType = z.string();
const outRetryOnlyOnValue = z.string();
const outRetryOnlyOn = z.array(outRetryOnlyOnValue);
const outRetryStrategy = z
	.object({
		type: outRetryStrategyType,
		baseBackoffSeconds: numeric.nullish(),
		sameRegion: z.boolean().nullish(),
		maxRetries: numeric.nullish(),
		maxDurationSeconds: numeric.nullish(),
		onlyOn: outRetryOnlyOn.nullish(),
	})
	.nullable();
const outFallbackRetryStrategy = z.string();
const outCheckGroupRead = z.object({
	id: numeric.nullish(),
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	tags: outCheckGroupTagList.nullish(),
	locations: outCheckGroupLocationList.nullish(),
	concurrency: numeric.nullish(),
	apiCheckDefaults: outCheckGroupAPICheckDefaults.nullish(),
	browserCheckDefaults: z.string().nullish(),
	doubleCheck: z.boolean().nullish(),
	useGlobalAlertSettings: z.boolean().nullable().nullish(),
	alertSettings: outCheckGroupAlertSettings.nullish(),
	alertChannelSubscriptions: outAlertChannelSubscriptionCreateList.nullish(),
	setupSnippetId: numeric.nullable().nullish(),
	tearDownSnippetId: numeric.nullable().nullish(),
	runtimeId: outRuntimeId.nullish(),
	privateLocations: outPrivateLocations.nullish(),
	retryStrategy: z
		.union([outRetryStrategy, outFallbackRetryStrategy])
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	runParallel: z.boolean().nullable().nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
});
const outCheckGroupList = z.array(outCheckGroupRead);
const outAgenticAssertion = z.object({
	condition: z.string().nullish(),
	passed: z.boolean().nullish(),
	actual: z.string().nullish(),
	expected: z.string().nullish(),
});
const outAgenticSuggestion = z.object({
	summary: z.string().nullish(),
	prompt: z.string().nullish(),
	promptReplacement: z.string().nullish(),
	category: z.string().nullish(),
});
const outAgenticStep = z.object({
	type: z.string().nullish(),
	name: z.string(),
	input: z.record(z.string(), z.null()).nullish(),
	output: z.string().nullish(),
	timestamp: z.string().nullish(),
	sequenceNumber: numeric.nullish(),
});
const outCheckResultFreeformObject = z.record(z.string(), z.null());
const outCheckResultAgentic = z
	.object({
		summary: z.string().nullable().nullish(),
		prompt: z.string().nullable().nullish(),
		assertions: z.array(outAgenticAssertion).nullable().nullish(),
		suggestions: z.array(outAgenticSuggestion).nullable().nullish(),
		steps: z.array(outAgenticStep).nullable().nullish(),
		errors: z.array(outCheckResultFreeformObject).nullable().nullish(),
		artifactManifest: z.record(z.string(), z.null()).nullable().nullish(),
	})
	.nullable();
const outCheckResultTraceroute = z
	.object({
		totalHops: numeric.nullish(),
		destinationReached: z.boolean().nullish(),
		finalHopLatency: z.record(z.string(), z.null()).nullable().nullish(),
		timingPhases: z.record(z.string(), z.null()).nullable().nullish(),
		requestError: z.string().nullable().nullish(),
		assertions: z.array(outCheckResultFreeformObject).nullable().nullish(),
	})
	.nullable();
const outCheckResultGrpc = z
	.object({
		healthStatus: numeric.nullable().nullish(),
		timingPhases: z.record(z.string(), z.null()).nullable().nullish(),
		requestError: z.string().nullable().nullish(),
		assertions: z.array(outCheckResultFreeformObject).nullable().nullish(),
	})
	.nullable();
const outCheckResultSsl = z
	.object({
		tlsVersion: z.string().nullish(),
		cipherSuite: z.string().nullish(),
		daysUntilExpiry: numeric.nullish(),
		handshakeTimeMs: numeric.nullish(),
		chainTrusted: z.boolean().nullish(),
		hostnameVerified: z.boolean().nullish(),
		baselineVerdict: z.string().nullish(),
		baselineGrade: z.string().nullish(),
		failureCategory: z.string().nullable().nullish(),
		requestError: z.string().nullable().nullish(),
		assertions: z.array(outCheckResultFreeformObject).nullable().nullish(),
	})
	.nullable();
const outCheckResult = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	checkId: z.string().nullish(),
	hasFailures: z.boolean().nullish(),
	hasErrors: z.boolean().nullish(),
	isDegraded: z.boolean().nullable().nullish(),
	isCancelled: z.boolean().nullish(),
	overMaxResponseTime: z.boolean().nullable().nullish(),
	runLocation: z.string().nullish(),
	startedAt: z.string().nullable().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	responseTime: numeric.nullish(),
	responseTimeWithoutDns: numeric.nullable().nullish(),
	agenticCheckResult: outCheckResultAgentic.nullish(),
	tracerouteCheckResult: outCheckResultTraceroute.nullish(),
	grpcCheckResult: outCheckResultGrpc.nullish(),
	sslCheckResult: outCheckResultSsl.nullish(),
	checkRunId: numeric.nullish(),
	attempts: numeric.nullish(),
	resultType: z.string(),
	sequenceId: z.string().nullable().nullish(),
	traceId: z.string().nullable(),
	errorGroupIds: z.array(z.string()).nullable().nullish(),
});
const outCheckStatus = z
	.object({
		name: z.string(),
		checkId: z.string().nullish(),
		hasFailures: z.boolean().nullish(),
		hasErrors: z.boolean().nullish(),
		isDegraded: z.boolean().nullish(),
		longestRun: numeric.nullable().nullish(),
		shortestRun: numeric.nullable().nullish(),
		lastRunLocation: z.string().nullable().nullish(),
		lastCheckRunId: z.string().nullable().nullish(),
		sslDaysRemaining: numeric.nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullable().nullish(),
	})
	.nullable();
const outCheckStatusList = z.array(outCheckStatus);
const outHeartbeatsV1AvailabilitySuccessRatio = z.object({
	previousPeriod: numeric.nullish(),
	currentPeriod: numeric.nullish(),
});
const outHeartbeatsV1AvailabilityResponse = z
	.object({
		successRatio: outHeartbeatsV1AvailabilitySuccessRatio.nullish(),
		totalEntitiesCurrentPeriod: numeric.nullish(),
	})
	.nullable();
const outHeartbeatsV1Event = z.object({
	id: z.string(),
	state: z.string().nullish(),
	timestamp: z.string().nullish(),
	source: z.string().nullable().nullish(),
	userAgent: z.string().nullable().nullish(),
});
const outHeartbeatsV1EventStats = z.object({
	last24Hours: outHeartbeatsV1AvailabilityResponse.nullish(),
	last7Days: outHeartbeatsV1AvailabilityResponse.nullish(),
});
const outHeartbeatsV1EventsForCheck = z.object({
	events: z.array(outHeartbeatsV1Event).nullish(),
	stats: outHeartbeatsV1EventStats.nullish(),
});
const outHeartbeatsV1EventsResponse = z.array(outHeartbeatsV1EventsForCheck);
const outHeartbeatsV1EventResponse = z.object({
	event: outHeartbeatsV1Event.nullish(),
	stats: outHeartbeatsV1EventStats.nullish(),
});
const outDashboardTagList = z.array(z.string());
const outDashboardListItem = z.object({
	customUrl: z.string().nullable().nullish(),
	customDomain: z.string().nullable().nullish(),
	logo: z.union([z.string(), z.null()]).nullish(),
	favicon: z.union([z.string(), z.null()]).nullish(),
	link: z.union([z.string(), z.null()]).nullish(),
	header: z.string().nullish(),
	description: z.string().nullable().nullish(),
	width: z.string().nullish(),
	refreshRate: numeric.nullish(),
	paginate: z.boolean().nullish(),
	paginationRate: numeric.nullish(),
	sortByStatus: z.boolean().nullish(),
	checksPerPage: numeric.nullable().nullish(),
	useTagsAndOperator: z.boolean().nullable().nullish(),
	hideTags: z.boolean().nullish(),
	enableIncidents: z.boolean().nullish(),
	expandChecks: z.boolean().nullish(),
	tags: outDashboardTagList.nullish(),
	showHeader: z.boolean().nullish(),
	showCheckRunLinks: z.boolean().nullish(),
	showGroupNames: z.boolean().nullish(),
	isPrivate: z.boolean().nullish(),
	showP95: z.boolean().nullish(),
	showP99: z.boolean().nullish(),
	id: numeric,
	dashboardId: z.string().nullish(),
	created_at: z.string().nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
});
const outDashboardsList = z.array(outDashboardListItem);
const outDashboard = z.object({
	customUrl: z.string().nullable().nullish(),
	customDomain: z.string().nullable().nullish(),
	logo: z.union([z.string(), z.null()]).nullish(),
	favicon: z.union([z.string(), z.null()]).nullish(),
	link: z.union([z.string(), z.null()]).nullish(),
	header: z.string().nullish(),
	description: z.string().nullable().nullish(),
	width: z.string().nullish(),
	refreshRate: numeric.nullish(),
	paginate: z.boolean().nullish(),
	paginationRate: numeric.nullish(),
	sortByStatus: z.boolean().nullish(),
	checksPerPage: numeric.nullable().nullish(),
	useTagsAndOperator: z.boolean().nullable().nullish(),
	hideTags: z.boolean().nullish(),
	enableIncidents: z.boolean().nullish(),
	expandChecks: z.boolean().nullish(),
	tags: outDashboardTagList.nullish(),
	showHeader: z.boolean().nullish(),
	showCheckRunLinks: z.boolean().nullish(),
	showGroupNames: z.boolean().nullish(),
	isPrivate: z.boolean().nullish(),
	showP95: z.boolean().nullish(),
	showP99: z.boolean().nullish(),
	id: numeric,
	dashboardId: z.string().nullish(),
	created_at: z.string().nullish(),
});
const inDashboardTagList = z.array(z.string());
const inDashboardCreate = z.strictObject({
	customUrl: z.string().max(255).nullable().optional(),
	customDomain: z.string().max(255).nullable().optional(),
	logo: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	favicon: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	link: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	header: z.string().max(255),
	description: z.string().max(255).nullable().optional(),
	width: z.enum(['FULL', '960PX']).optional(),
	refreshRate: z.number().optional(),
	paginate: z.boolean().optional(),
	paginationRate: z.number().optional(),
	sortByStatus: z.boolean().optional(),
	checksPerPage: z.number().min(1).max(20).nullable().optional(),
	useTagsAndOperator: z.boolean().nullable().optional(),
	hideTags: z.boolean().optional(),
	enableIncidents: z.boolean().optional(),
	expandChecks: z.boolean().optional(),
	tags: inDashboardTagList.optional(),
	showHeader: z.boolean().optional(),
	showCheckRunLinks: z.boolean().optional(),
	showGroupNames: z.boolean().optional(),
	isPrivate: z.boolean().optional(),
	showP95: z.boolean().optional(),
	showP99: z.boolean().optional(),
});
const inDashboardUpdate = z.strictObject({
	customUrl: z.string().max(255).nullable().optional(),
	customDomain: z.string().max(255).nullable().optional(),
	logo: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	favicon: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	link: z.union([httpsUrl, z.enum(['']), z.null()]).optional(),
	header: z.string().max(255).optional(),
	description: z.string().max(255).nullable().optional(),
	width: z.enum(['FULL', '960PX']).optional(),
	refreshRate: z.number().optional(),
	paginate: z.boolean().optional(),
	paginationRate: z.number().optional(),
	sortByStatus: z.boolean().optional(),
	checksPerPage: z.number().min(1).max(20).nullable().optional(),
	useTagsAndOperator: z.boolean().nullable().optional(),
	hideTags: z.boolean().optional(),
	enableIncidents: z.boolean().optional(),
	expandChecks: z.boolean().optional(),
	tags: inDashboardTagList.optional(),
	showHeader: z.boolean().optional(),
	showCheckRunLinks: z.boolean().optional(),
	showGroupNames: z.boolean().optional(),
	isPrivate: z.boolean().optional(),
	showP95: z.boolean().optional(),
	showP99: z.boolean().optional(),
});
const outAttributes = z.record(z.string(), z.json());
const outRootCauseAnalyses = z.array(outAttributes);
const outModel40 = z.object({
	id: z.string(),
	checkId: z.string().nullish(),
	errorHash: z.string().nullish(),
	rawErrorMessage: z.string().nullable().nullish(),
	cleanedErrorMessage: z.string().nullish(),
	firstSeen: z.string().nullish(),
	lastSeen: z.string().nullish(),
	archivedUntilNextEvent: z.boolean().nullish(),
	rootCauseAnalyses: outRootCauseAnalyses.nullish(),
});
const outErrorGroupsList = z.array(outModel40);
const outErrorGroup = z.object({
	id: z.string(),
	checkId: z.string().nullish(),
	errorHash: z.string().nullish(),
	rawErrorMessage: z.string().nullable().nullish(),
	cleanedErrorMessage: z.string().nullish(),
	firstSeen: z.string().nullish(),
	lastSeen: z.string().nullish(),
	archivedUntilNextEvent: z.boolean().nullish(),
	rootCauseAnalyses: outRootCauseAnalyses.nullish(),
});
const inErrorGroupPatch = z.strictObject({
	archiveForEver: z.boolean().optional(),
	archivedUntilNextEvent: z.boolean().optional(),
});
const outPublicLocation = z.object({ region: z.string(), name: z.string() });
const outLocationList = z.array(outPublicLocation);
const outMaintenanceWindowTagList = z.array(z.string());
const outRepeatUnit = z.string().nullable();
const outModel50 = z.string().nullable();
const outReminderMinutesBefore = z.array(numeric);
const outStatusPageIds = z.array(z.string());
const outServiceIds = z.array(z.string());
const outMaintenanceWindowComponentStatusResponse = z.string();
const outMaintenanceWindowComponentImpactResponse = z.object({
	componentId: z.string().nullish(),
	status: outMaintenanceWindowComponentStatusResponse.nullish(),
});
const outMaintenanceWindowComponentImpactListResponse = z.array(
	outMaintenanceWindowComponentImpactResponse,
);
const outMaintenanceWindowComponentConfigResponse = z.object({
	statusPageId: z.string().nullish(),
	affectAllComponents: z.boolean().nullish(),
	components: outMaintenanceWindowComponentImpactListResponse.nullish(),
});
const outMaintenanceWindowComponentConfigListResponse = z.array(
	outMaintenanceWindowComponentConfigResponse,
);
const outMaintenanceWindowStatusPageVisibilityResponse = z.object({
	enabled: z.boolean().nullish(),
	severity: outModel50.nullish(),
	affectAllServices: z.boolean().nullish(),
	suppressAutoIncidents: z.boolean().nullish(),
	notifyOnStart: z.boolean().nullish(),
	notifyOnEnd: z.boolean().nullish(),
	reminderMinutesBefore: outReminderMinutesBefore.nullish(),
	autoStart: z.boolean().nullish(),
	autoEnd: z.boolean().nullish(),
	showAffectedServices: z.boolean().nullish(),
	statusPageIds: outStatusPageIds.nullish(),
	serviceIds: outServiceIds.nullish(),
	componentConfigs: outMaintenanceWindowComponentConfigListResponse.nullish(),
});
const outSilenceAlertsTags = z.array(z.string());
const outMaintenanceWindow = z.object({
	id: numeric,
	name: z.string(),
	tags: outMaintenanceWindowTagList.nullish(),
	startsAt: z.string().nullish(),
	endsAt: z.string().nullish(),
	repeatInterval: numeric.nullable().nullish(),
	repeatUnit: outRepeatUnit.nullish(),
	repeatCron: z.string().nullable().nullish(),
	repeatEndsAt: z.string().nullable().nullish(),
	timezone: z.string().nullish(),
	description: z.string().nullable().nullish(),
	statusPageVisibility:
		outMaintenanceWindowStatusPageVisibilityResponse.nullish(),
	pauseAllChecks: z.boolean().nullish(),
	silenceAlertsTags: outSilenceAlertsTags.nullish(),
	silenceAllAlerts: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
});
const outMaintenanceWindowList = z.array(outMaintenanceWindow);
const inMaintenanceWindowTagList = z.array(z.string());
const inModel51 = z.array(z.string());
const inModel52 = z.enum(['MINOR', 'MEDIUM', 'MAJOR', 'CRITICAL']).nullable();
const inModel53 = z.array(z.number().int().min(60).max(10080));
const inModel54 = z.array(z.string());
const inModel55 = z.array(z.string());
const inMaintenanceWindowComponentStatus = z.enum([
	'OPERATIONAL',
	'UNDER_MAINTENANCE',
	'DEGRADED_PERFORMANCE',
	'PARTIAL_OUTAGE',
	'MAJOR_OUTAGE',
]);
const inMaintenanceWindowComponentImpact = z.strictObject({
	componentId: z.string(),
	status: inMaintenanceWindowComponentStatus.optional(),
});
const inMaintenanceWindowComponentImpactList = z.array(
	inMaintenanceWindowComponentImpact,
);
const inMaintenanceWindowComponentConfig = z.strictObject({
	statusPageId: z.string(),
	affectAllComponents: z.boolean().optional(),
	components: inMaintenanceWindowComponentImpactList.optional(),
});
const inMaintenanceWindowComponentConfigList = z.array(
	inMaintenanceWindowComponentConfig,
);
const inMaintenanceWindowStatusPageVisibility = z.strictObject({
	enabled: z.boolean().optional(),
	severity: inModel52.optional(),
	affectAllServices: z.boolean().optional(),
	notifyOnStart: z.boolean().optional(),
	notifyOnEnd: z.boolean().optional(),
	suppressAutoIncidents: z.boolean().optional(),
	reminderMinutesBefore: inModel53.optional(),
	autoStart: z.boolean().optional(),
	autoEnd: z.boolean().optional(),
	showAffectedServices: z.boolean().optional(),
	statusPageIds: inModel54.optional(),
	serviceIds: inModel55.optional(),
	componentConfigs: inMaintenanceWindowComponentConfigList.optional(),
});
const inMaintenanceWindowCreate = z.strictObject({
	name: z.string().max(200),
	tags: inMaintenanceWindowTagList.optional(),
	startsAt: z.string(),
	endsAt: z.string(),
	repeatInterval: z.number().int().min(1).max(365).nullable().optional(),
	repeatUnit: z.string(),
	repeatCron: z.string().max(100).nullable().optional(),
	repeatEndsAt: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	pauseAllChecks: z.boolean().optional(),
	silenceAlertsTags: inModel51.optional(),
	silenceAllAlerts: z.boolean().optional(),
	description: z.string().max(2000).nullable().optional(),
	statusPageVisibility: inMaintenanceWindowStatusPageVisibility.optional(),
});
const inModel56 = z.array(z.string());
const inModel57 = z.enum(['MINOR', 'MEDIUM', 'MAJOR', 'CRITICAL']).nullable();
const inModel58 = z.array(z.number().int().min(60).max(10080));
const inModel59 = z.array(z.string());
const inModel60 = z.array(z.string());
const inModel61 = z.strictObject({
	enabled: z.boolean().optional(),
	severity: inModel57.optional(),
	affectAllServices: z.boolean().optional(),
	notifyOnStart: z.boolean().optional(),
	notifyOnEnd: z.boolean().optional(),
	suppressAutoIncidents: z.boolean().optional(),
	reminderMinutesBefore: inModel58.optional(),
	autoStart: z.boolean().optional(),
	autoEnd: z.boolean().optional(),
	showAffectedServices: z.boolean().optional(),
	statusPageIds: inModel59.optional(),
	serviceIds: inModel60.optional(),
	componentConfigs: inMaintenanceWindowComponentConfigList.optional(),
});
const inRepeatUnit = z.enum(['DAY', 'WEEK', 'MONTH']).nullable();
const inMaintenanceWindowUpdate = z.strictObject({
	name: z.string().max(200).optional(),
	tags: inMaintenanceWindowTagList.optional(),
	startsAt: z.string().optional(),
	endsAt: z.string().optional(),
	repeatInterval: z.number().int().min(1).max(365).nullable().optional(),
	repeatCron: z.string().max(100).nullable().optional(),
	repeatEndsAt: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	pauseAllChecks: z.boolean().optional(),
	silenceAlertsTags: inModel56.optional(),
	silenceAllAlerts: z.boolean().optional(),
	description: z.string().max(2000).nullable().optional(),
	statusPageVisibility: inModel61.optional(),
	repeatUnit: inRepeatUnit.optional(),
});
const outDateAdjustments = z
	.object({ startsAt: z.string().nullish(), endsAt: z.string().nullish() })
	.nullable();
const outModel62 = z.object({
	id: z.string(),
	maintenanceWindowId: numeric.nullish(),
	maintenanceId: z.string().nullish(),
	status: z.string().nullish(),
	description: z.string().nullish(),
	notifySubscribers: z.boolean().nullish(),
	created_at: z.string().nullish(),
	previousStatus: z.string().nullable().nullish(),
	previousStartsAt: z.string().nullable().nullish(),
	previousEndsAt: z.string().nullable().nullish(),
	dateAdjustments: outDateAdjustments.nullish(),
});
const outUpdates = z.array(outModel62);
const outMaintenanceWindowMaintenance = z.object({
	id: z.string(),
	maintenanceWindowId: numeric.nullish(),
	startsAt: z.string().nullish(),
	endsAt: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	updates: outUpdates.nullish(),
});
const outMaintenanceWindowMaintenanceList = z.array(
	outMaintenanceWindowMaintenance,
);
const inModel63 = z.strictObject({
	startsAt: z.string().optional(),
	endsAt: z.string().optional(),
});
const inModel64 = z.enum([
	'SCHEDULED',
	'IN_PROGRESS',
	'VERIFYING',
	'COMPLETED',
	'CANCELLED',
]);
const inMaintenanceWindowUpdatePayload = z.strictObject({
	status: inModel64,
	description: z.string().max(2000),
	notifySubscribers: z.boolean().optional(),
});
const inModel65 = z.enum([
	'SCHEDULED',
	'IN_PROGRESS',
	'VERIFYING',
	'COMPLETED',
	'CANCELLED',
]);
const inMaintenanceWindowUpdateEditPublicPayload = z.strictObject({
	status: inModel65.optional(),
	description: z.string().max(2000),
});
const outEscalationPolicy = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	team: z.object({ id: z.string(), name: z.string() }).nullish(),
	repeatCount: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	stepCount: numeric.nullish(),
});
const outEscalationPolicyList = z.object({
	policies: z.array(outEscalationPolicy).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outEscalationPolicyDetail = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	team: z.object({ id: z.string(), name: z.string() }).nullish(),
	repeatCount: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	pagesNobody: z.boolean().nullish(),
	steps: z
		.array(
			z.object({
				position: numeric.nullish(),
				escalateAfterSeconds: numeric.nullish(),
				targets: z
					.array(
						z.object({
							type: z.string(),
							id: z.string(),
							name: z.string().nullable(),
							rotation: z
								.object({ id: z.string(), name: z.string() })
								.nullable()
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const outOnCallSchedule = z.object({
	id: z.string(),
	name: z.string(),
	timezone: z.string().nullish(),
	team: z.object({ id: z.string(), name: z.string() }).nullish(),
	archivedAt: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	rotations: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				position: numeric.nullish(),
			}),
		)
		.nullish(),
});
const outOnCallScheduleList = z.object({
	schedules: z.array(outOnCallSchedule).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outOnCallScheduleOnCall = z.object({
	schedule: z
		.object({
			id: z.string(),
			name: z.string(),
			timezone: z.string().nullish(),
			team: z.object({ id: z.string(), name: z.string() }).nullish(),
		})
		.nullish(),
	asOf: z.string().nullish(),
	state: z.string().nullish(),
	nextChangeAt: z.string().nullable().nullish(),
	onCall: z
		.array(
			z.object({
				user: z
					.object({
						id: z.string(),
						name: z.string().nullable(),
						email: z.string().nullable().nullish(),
					})
					.nullish(),
				rotation: z.object({ id: z.string(), name: z.string() }).nullish(),
				override: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const outOnCallScheduleOnCallList = z.object({
	schedules: z.array(outOnCallScheduleOnCall).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outOnCallScheduleDetail = z.object({
	id: z.string(),
	name: z.string(),
	timezone: z.string().nullish(),
	team: z.object({ id: z.string(), name: z.string() }).nullish(),
	archivedAt: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	rotations: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				position: numeric.nullish(),
				effectiveFrom: z.string().nullish(),
				effectiveUntil: z.string().nullable().nullish(),
			}),
		)
		.nullish(),
});
const outOnCallListedOverride = z.object({
	id: z.string(),
	scheduleId: z.string().nullish(),
	rotationId: z.string().nullable().nullish(),
	startsAt: z.string().nullish(),
	endsAt: z.string().nullish(),
	user: z
		.object({
			id: z.string(),
			name: z.string().nullable(),
			email: z.string().nullable().nullish(),
		})
		.nullish(),
	replacementIneligibleAt: z.string().nullable().nullish(),
	cancelledAt: z.string().nullable().nullish(),
	coverageRequestId: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	displacedUsers: z
		.array(
			z.object({
				id: z.string(),
				name: z.string().nullable(),
				email: z.string().nullable().nullish(),
			}),
		)
		.nullable()
		.nullish(),
});
const outOnCallOverrideList = z.object({
	overrides: z.array(outOnCallListedOverride).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outOnCallShift = z.object({
	startsAt: z.string().nullish(),
	endsAt: z.string().nullish(),
	user: z
		.object({
			id: z.string(),
			name: z.string().nullable(),
			email: z.string().nullable().nullish(),
		})
		.nullish(),
	rotation: z.object({ id: z.string(), name: z.string() }).nullish(),
	override: z.boolean().nullish(),
});
const outOnCallShiftList = z.object({
	from: z.string().nullish(),
	until: z.string().nullish(),
	shifts: z.array(outOnCallShift).nullish(),
});
const outRunningAgentInfo = z.object({
	id: z.string(),
	lastSeenAt: z.string(),
});
const outAgents = z.array(outRunningAgentInfo);
const outRunningAgent = z.object({
	version: z.string().nullish(),
	isOutdated: z.boolean().nullish(),
	count: numeric,
	agents: outAgents.nullish(),
});
const outRunningAgents = z.array(outRunningAgent);
const outPrivateLocationsSchema = z.object({
	id: z.string(),
	name: z.string(),
	slugName: z.string().nullish(),
	icon: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	lastSeen: z.string().nullable().nullish(),
	agentCount: numeric.nullable().nullish(),
	minAgentVersion: z.string().nullable().nullish(),
	runningAgents: outRunningAgents.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
});
const outPrivateLocationsListSchema = z.array(outPrivateLocationsSchema);
const outTimestamps = z.array(z.string());
const outQueueSize = z.array(numeric);
const outOldestScheduledCheckRun = z.array(numeric);
const outPrivateLocationsMetricsHistoryResponseSchema = z.object({
	timestamps: outTimestamps.nullish(),
	queueSize: outQueueSize.nullish(),
	oldestScheduledCheckRun: outOldestScheduledCheckRun.nullish(),
});
const outReportingTagList = z.array(z.string());
const outReportingAggregate = z.object({
	successRatio: numeric.nullish(),
	avg: numeric.nullish(),
	p95: numeric.nullish(),
	p99: numeric.nullish(),
});
const outReportingBucketAggregate = z.object({
	successRatio: numeric.nullish(),
	avg: numeric.nullish(),
	p95: numeric.nullish(),
	p99: numeric.nullish(),
	from: z.string().nullish(),
	to: z.string().nullish(),
});
const outReportingBucketAggregateList = z.array(outReportingBucketAggregate);
const outReporting = z.object({
	name: z.string(),
	checkId: z.string().nullish(),
	checkType: z.string().nullish(),
	deactivated: z.boolean().nullish(),
	tags: outReportingTagList.nullish(),
	aggregate: outReportingAggregate.nullish(),
	aggregates: outReportingBucketAggregateList.nullish(),
});
const outReportingList = z.array(outReporting);
const outResponseIncident = z.object({
	id: z.string(),
	number: numeric.nullish(),
	name: z.string(),
	severity: z.string().nullish(),
	status: z.string().nullish(),
	startedAt: z.string().nullish(),
	resolvedAt: z.string().nullable().nullish(),
	declaredBy: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	lead: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	alertGroupCount: numeric.nullish(),
});
const outResponseIncidentList = z.object({
	incidents: z.array(outResponseIncident).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outResponseIncidentResponder = z.object({
	user: z
		.object({
			id: z.string(),
			name: z.string().nullable(),
			email: z.string().nullable().nullish(),
		})
		.nullish(),
	roles: z.array(z.string()).nullish(),
	addedAt: z.string().nullish(),
});
const outResponseIncidentDetail = z.object({
	id: z.string(),
	number: numeric.nullish(),
	name: z.string(),
	severity: z.string().nullish(),
	status: z.string().nullish(),
	startedAt: z.string().nullish(),
	resolvedAt: z.string().nullable().nullish(),
	declaredBy: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	lead: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	alertGroupCount: numeric.nullish(),
	summary: z.string().nullable().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	responders: z.array(outResponseIncidentResponder).nullish(),
	updateCount: numeric.nullish(),
	latestUpdate: z
		.object({
			id: z.string(),
			status: z.string().nullish(),
			message: z.string().nullable().nullish(),
			createdBy: z
				.object({ id: z.string(), name: z.string().nullable() })
				.nullable()
				.nullish(),
			createdAt: z.string().nullish(),
			editedAt: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	statusPageIncident: z
		.object({
			id: z.string(),
			name: z.string(),
			status: z.string().nullish(),
			statusPage: z
				.object({ id: z.string(), name: z.string() })
				.nullable()
				.nullish(),
			lastUpdate: z
				.object({ message: z.string().nullable(), at: z.string() })
				.nullable()
				.nullish(),
		})
		.nullable()
		.nullish(),
	slackChannel: z
		.object({
			channelId: z.string().nullish(),
			channelName: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	slackChannelError: z.object({ message: z.string() }).nullish(),
});
const outResponseIncidentAlertGroup = z.object({
	alertGroupId: z.string().nullish(),
	title: z.string().nullish(),
	state: z.string().nullish(),
	priority: z.string().nullable().nullish(),
	count: numeric,
	firedAt: z.string().nullish(),
	lastFiredAt: z.string().nullish(),
	snoozedUntil: z.string().nullable().nullish(),
	updatedAt: z.string().nullish(),
	linkedAt: z.string().nullish(),
});
const outResponseIncidentAlertGroupList = z.object({
	alertGroups: z.array(outResponseIncidentAlertGroup).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outResponseIncidentResponderList = z.object({
	responders: z.array(outResponseIncidentResponder),
});
const outResponseIncidentStatusPageLink = z.object({
	statusPageIncident: z
		.object({
			id: z.string(),
			name: z.string(),
			status: z.string().nullish(),
			statusPage: z
				.object({ id: z.string(), name: z.string() })
				.nullable()
				.nullish(),
			lastUpdate: z
				.object({ message: z.string().nullable(), at: z.string() })
				.nullable()
				.nullish(),
		})
		.nullable(),
});
const outResponseIncidentTimelineEntry = z.object({
	id: z.string(),
	kind: z.string().nullish(),
	actor: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	details: z.record(z.string(), z.null()).nullable().nullish(),
	occurredAt: z.string().nullish(),
});
const outResponseIncidentTimelineEntryList = z.object({
	entries: z.array(outResponseIncidentTimelineEntry).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outResponseIncidentUpdate = z.object({
	id: z.string(),
	status: z.string().nullish(),
	message: z.string().nullable().nullish(),
	createdBy: z
		.object({ id: z.string(), name: z.string().nullable() })
		.nullable()
		.nullish(),
	createdAt: z.string().nullish(),
	editedAt: z.string().nullable().nullish(),
});
const outResponseIncidentUpdateList = z.object({
	updates: z.array(outResponseIncidentUpdate).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outModel69 = z.object({ name: z.string(), type: z.string() });
const outArtifacts = z.array(outModel69);
const outModel70 = z.object({
	artifacts: outArtifacts,
	description: z.string(),
});
const outEvidence = z.array(outModel70).nullable();
const outModel71 = z.object({ title: z.string() });
const outReferenceLinks = z.array(outModel71).nullable();
const outAnalysis = z.object({
	classification: z.string().nullish(),
	userImpact: z.string().nullish(),
	rootCause: z.string().nullish(),
	evidence: outEvidence.nullish(),
	referenceLinks: outReferenceLinks.nullish(),
});
const outModel72 = z.string();
const outGetRca = z.object({
	id: z.string(),
	checkType: z.string().nullish(),
	provider: z.string().nullish(),
	model: z.string().nullish(),
	checkId: z.string().nullable().nullish(),
	errorGroupId: z.string().nullable().nullish(),
	durationMs: numeric.nullish(),
	analysis: outAnalysis.nullish(),
	status: outModel72.nullish(),
	created_at: z.string().nullish(),
});
const outRoutingRule = z.object({
	id: z.string(),
	name: z.string(),
	alertSourceIds: z.array(z.string()).nullable().nullish(),
	priorities: z.array(z.string()).nullable().nullish(),
	timezone: z.string().nullable().nullish(),
	timeRanges: z
		.array(
			z.object({
				fromDay: numeric.nullish(),
				fromMinute: numeric.nullish(),
				toDay: numeric.nullish(),
				toMinute: numeric.nullish(),
			}),
		)
		.nullable()
		.nullish(),
	escalationPolicyId: z.string().nullable().nullish(),
	conditions: z
		.array(
			z.object({
				alertSourceId: z.string().nullable().nullish(),
				signal: z.string().nullable().nullish(),
				field: z.string().nullish(),
				key: z.string().nullable(),
				operator: z.string().nullish(),
				values: z.array(z.union([z.string(), numeric])).nullish(),
			}),
		)
		.nullable()
		.nullish(),
	conditionMatch: z.string().nullish(),
	priorityOverride: z.string().nullable().nullish(),
	slackChannel: z
		.object({
			id: z.string(),
			name: z.string(),
			workspaceMismatch: z.boolean().nullish(),
		})
		.nullable()
		.nullish(),
});
const outRoutingRuleList = z.object({
	rules: z.array(outRoutingRule),
	version: z.string(),
});
const outRuntimeStage = z.string();
const outRuntimeDependencies = z.record(z.string(), z.string());
const outRuntime = z.object({
	name: z.string(),
	multiStepSupport: z.boolean().nullish(),
	nodeJsVersion: z.string().nullish(),
	stage: outRuntimeStage.nullish(),
	runtimeEndOfLife: z.string().nullish(),
	description: z.string().nullish(),
	dependencies: outRuntimeDependencies.nullish(),
});
const outRuntimeList = z.array(outRuntime);
const outTeam = z.object({
	id: z.string(),
	name: z.string(),
	memberCount: numeric.nullish(),
	scheduleCount: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outTeamList = z.object({
	teams: z.array(outTeam).nullish(),
	length: numeric.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outTeamMember = z.object({
	id: z.string(),
	name: z.string().nullable(),
	email: z.string().nullable().nullish(),
});
const outTeamDetail = z.object({
	id: z.string(),
	name: z.string(),
	memberCount: numeric.nullish(),
	scheduleCount: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	members: z.array(outTeamMember).nullish(),
	schedules: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				timezone: z.string().nullish(),
				archivedAt: z.string().nullable().nullish(),
			}),
		)
		.nullish(),
});
const outTestSessionErrorGroupPlaywrightMetadata = z.object({
	projectName: z.string().nullish(),
	specId: z.string().nullish(),
	testFile: z.string().nullish(),
	testTitle: z.string().nullish(),
	suitePath: z.array(z.string()).nullish(),
});
const outTestSessionErrorGroupRootCauseAnalysis = z.object({
	id: z.string(),
	created_at: z.string().nullish(),
	analysis: z.null().nullish(),
	provider: z.string().nullable().nullish(),
	model: z.string().nullable().nullish(),
	durationMs: numeric.nullable().nullish(),
	userContext: z.null().nullish(),
});
const outTestSessionErrorGroup = z.object({
	id: z.string(),
	projectId: z.string().nullable().nullish(),
	environments: z.array(z.string()).nullable().nullish(),
	errorHash: z.string().nullish(),
	rawErrorMessage: z.string().nullable().nullish(),
	cleanedErrorMessage: z.string().nullish(),
	firstSeen: z.string().nullish(),
	lastSeen: z.string().nullish(),
	archivedUntilNextEvent: z.boolean().nullish(),
	pwtMetadata: z
		.array(outTestSessionErrorGroupPlaywrightMetadata)
		.nullable()
		.nullish(),
	rootCauseAnalyses: z
		.array(outTestSessionErrorGroupRootCauseAnalysis)
		.nullish(),
});
const outTestSessionErrorGroupsList = z.array(outTestSessionErrorGroup);
const inPatchTestSessionErrorGroupRequest = z.strictObject({
	archiveForEver: z.boolean().optional(),
	archivedUntilNextEvent: z.boolean().optional(),
});
const outTestSessionListEntryInvoker = z
	.object({ name: z.string(), picture: z.string().nullable().nullish() })
	.nullable();
const outTestSessionListEntry = z.object({
	id: z.string(),
	accountId: z.string().nullish(),
	projectId: z.string().nullable().nullish(),
	name: z.string(),
	provider: z.string().nullish(),
	errorGroupIds: z.array(z.string()).nullable().nullish(),
	running: z.array(z.string()).nullable().nullish(),
	passed: z.array(z.string()).nullable().nullish(),
	failed: z.array(z.string()).nullable().nullish(),
	cancelled: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	region: z.string().nullish(),
	privateLocationId: z.string().nullable().nullish(),
	invoker: outTestSessionListEntryInvoker.nullish(),
	repoUrl: z.string().nullable().nullish(),
	commitId: z.string().nullable().nullish(),
	commitOwner: z.string().nullable().nullish(),
	commitMessage: z.string().nullable().nullish(),
	branchName: z.string().nullable().nullish(),
	startedAt: z.string().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outListTestSessionsResponse = z.object({
	length: numeric,
	entries: z.array(outTestSessionListEntry),
	nextId: z.string().nullable().nullish(),
});
const outTestSessionGitHubMetadata = z.object({
	reporting: z.boolean(),
	repository: z.string().nullable().nullish(),
	sha: z.string().nullable().nullish(),
	runId: z.string().nullable().nullish(),
	runAttempt: z.string().nullable().nullish(),
	workflow: z.string().nullable().nullish(),
	job: z.string().nullable().nullish(),
	eventName: z.string().nullable().nullish(),
	ref: z.string().nullable().nullish(),
	headRef: z.string().nullable().nullish(),
	baseRef: z.string().nullable().nullish(),
	serverUrl: z.string().nullable().nullish(),
});
const outTestSessionMetadata = z.object({
	repoUrl: z.string().nullable().nullish(),
	commitId: z.string().nullable().nullish(),
	commitOwner: z.string().nullable().nullish(),
	commitMessage: z.string().nullable().nullish(),
	branchName: z.string().nullable().nullish(),
	github: outTestSessionGitHubMetadata.nullish(),
});
const outTestSessionResult = z.object({
	testSessionResultId: z.string().nullish(),
	testSessionResultLink: z.string().nullish(),
	checkId: z.string().nullable().nullish(),
	checkType: z.string().nullish(),
	name: z.string().nullish(),
	runLocation: z.string().nullish(),
	errorGroupIds: z.array(z.string()).nullish(),
	resultType: z.string().nullish(),
	status: z.string().nullish(),
	hasErrors: z.boolean().nullish(),
	hasFailures: z.boolean().nullish(),
	isDegraded: z.boolean().nullish(),
	aborted: z.boolean().nullish(),
	responseTime: numeric.nullable().nullish(),
	startedAt: z.string().nullable().nullish(),
	stoppedAt: z.string().nullable().nullish(),
});
const outFindOneTestSessionResponse = z.object({
	testSessionId: z.string().nullish(),
	testSessionLink: z.string().nullish(),
	name: z.string(),
	status: z.string().nullish(),
	errorGroupIds: z.array(z.string()).nullish(),
	startedAt: z.string().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	timeElapsed: numeric.nullish(),
	metadata: outTestSessionMetadata.nullish(),
	results: z.array(outTestSessionResult).nullish(),
});
const outAwaitTestSessionCompletionResponse = z.object({
	testSessionId: z.string().nullish(),
	testSessionLink: z.string().nullish(),
	name: z.string(),
	status: z.string().nullish(),
	errorGroupIds: z.array(z.string()).nullish(),
	startedAt: z.string().nullish(),
	stoppedAt: z.string().nullish(),
	timeElapsed: numeric.nullish(),
	metadata: outTestSessionMetadata.nullish(),
	results: z.array(outTestSessionResult).nullish(),
});
const outTestSessionAgenticResultDetails = z
	.object({
		summary: z.string().nullable().nullish(),
		prompt: z.string().nullable().nullish(),
		assertions: z.array(z.record(z.string(), z.null())).nullable().nullish(),
		suggestions: z.array(z.record(z.string(), z.null())).nullable().nullish(),
		steps: z.array(z.record(z.string(), z.null())).nullable().nullish(),
		errors: z.array(z.null()).nullable().nullish(),
		artifactManifest: z.record(z.string(), z.null()).nullable().nullish(),
		jobAssets: z.array(z.string()).nullable().nullish(),
	})
	.nullable();
const outFindOneTestSessionResultResponse = z.object({
	testSessionResultId: z.string().nullish(),
	testSessionResultLink: z.string().nullish(),
	checkId: z.string().nullable().nullish(),
	checkType: z.string().nullish(),
	name: z.string().nullish(),
	runLocation: z.string().nullish(),
	errorGroupIds: z.array(z.string()).nullish(),
	resultType: z.string().nullish(),
	status: z.string().nullish(),
	hasErrors: z.boolean().nullish(),
	hasFailures: z.boolean().nullish(),
	isDegraded: z.boolean().nullish(),
	aborted: z.boolean().nullish(),
	responseTime: numeric.nullable().nullish(),
	startedAt: z.string().nullable().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	id: z.string(),
	privateLocationId: z.string().nullable().nullish(),
	filePath: z.string().nullable().nullish(),
	isCancelled: z.boolean().nullish(),
	overMaxResponseTime: z.boolean().nullish(),
	attempts: numeric.nullish(),
	sequenceId: z.string().nullable().nullish(),
	scheduleError: z.string().nullable().nullish(),
	traceId: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	agenticCheckResult: outTestSessionAgenticResultDetails.nullish(),
});
const outCheckGroupCheckV2 = z.object({
	id: z.string().nullish(),
	checkType: outCheckType,
});
const outCheckGroupCheckListV2 = z.array(outCheckGroupCheckV2);
const outCheckResultProjection = z.object({
	id: z.string(),
	name: z.string().nullish(),
	checkId: z.string().nullish(),
	hasFailures: z.boolean().nullish(),
	hasErrors: z.boolean().nullish(),
	isDegraded: z.boolean().nullable().nullish(),
	isCancelled: z.boolean().nullish(),
	overMaxResponseTime: z.boolean().nullable().nullish(),
	runLocation: z.string().nullish(),
	startedAt: z.string().nullable().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	responseTime: numeric.nullish(),
	responseTimeWithoutDns: numeric.nullable().nullish(),
	agenticCheckResult: outCheckResultAgentic.nullish(),
	tracerouteCheckResult: outCheckResultTraceroute.nullish(),
	grpcCheckResult: outCheckResultGrpc.nullish(),
	sslCheckResult: outCheckResultSsl.nullish(),
	checkRunId: numeric.nullish(),
	attempts: numeric.nullish(),
	resultType: z.string().nullish(),
	sequenceId: z.string().nullable().nullish(),
	traceId: z.string().nullable().nullish(),
	errorGroupIds: z.array(z.string()).nullable().nullish(),
	createdAt: z.string().nullish(),
});
const outCheckResultListEntry = z.union([
	outCheckResult,
	outCheckResultProjection,
]);
const outCheckResultListV2 = z.object({
	length: numeric,
	entries: z.array(outCheckResultListEntry).nullish(),
	nextId: z.string().nullable().nullish(),
});
const outCheckSessionsV2CheckResult = z.object({
	checkResultId: z.string().nullish(),
	checkResultLink: z.string().nullish(),
	checkId: z.string().nullish(),
	checkType: z.string().nullish(),
	name: z.string(),
	runLocation: z.string().nullish(),
	resultType: z.string().nullable().nullish(),
	hasErrors: z.boolean().nullish(),
	hasFailures: z.boolean().nullish(),
	isDegraded: z.boolean().nullish(),
	aborted: z.boolean().nullish(),
	isCancelled: z.boolean().nullish(),
	responseTime: numeric.nullable().nullish(),
	startedAt: z.string().nullable().nullish(),
	stoppedAt: z.string().nullable().nullish(),
});
const outCheckSessionsV2FindOneResponse = z.object({
	checkSessionId: z.string().nullish(),
	checkSessionLink: z.string().nullish(),
	checkId: z.string().nullish(),
	checkType: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	startedAt: z.string().nullish(),
	stoppedAt: z.string().nullable().nullish(),
	timeElapsed: numeric.nullish(),
	runLocations: z.array(z.string()).nullish(),
	runSource: z.string().nullable().nullish(),
	results: z.array(outCheckSessionsV2CheckResult),
});
const outCheckSessionsV2CompletionResponse = z.object({
	checkSessionId: z.string().nullish(),
	checkSessionLink: z.string().nullish(),
	checkId: z.string().nullish(),
	checkType: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	startedAt: z.string().nullish(),
	stoppedAt: z.string().nullish(),
	timeElapsed: numeric.nullish(),
	runLocations: z.array(z.string()).nullish(),
	runSource: z.string().nullable().nullish(),
	results: z.array(outCheckSessionsV2CheckResult),
});
const outUsageV2ProjectionWindow = z.object({
	period: z.object({ from: z.string(), to: z.string() }).nullable().nullish(),
	observedDays: numeric.nullish(),
	creditsUsed: numeric.nullable().nullish(),
	unitsUsed: numeric.nullable().nullish(),
	averageDailyCredits: numeric.nullable().nullish(),
	averageDailyUnits: numeric.nullable().nullish(),
	projectedAnnualPercentOfBudget: numeric.nullable().nullish(),
	projectedCreditsAtContractEnd: numeric.nullable().nullish(),
	projectedUnitsAtContractEnd: numeric.nullable().nullish(),
	projectedRemainingCredits: numeric.nullable().nullish(),
	projectedUnitsRemaining: numeric.nullable().nullish(),
	projectedPercentAtContractEnd: numeric.nullable().nullish(),
	projectedWeeksUntilExhausted: numeric.nullable().nullish(),
});
const outUsageV2ProjectionsResponse = z.object({
	usageTermsId: z.string().nullish(),
	asOf: z.string().nullish(),
	period: z.object({ from: z.string(), to: z.string() }).nullable().nullish(),
	weeksSinceStart: numeric.nullish(),
	weeksRemaining: numeric.nullish(),
	unit: z.string().nullish(),
	creditsUsed: numeric.nullable().nullish(),
	unitsUsed: numeric.nullable().nullish(),
	remainingCredits: numeric.nullable().nullish(),
	unitsRemaining: numeric.nullable().nullish(),
	budgetedDailyCredits: numeric.nullable().nullish(),
	budgetedDailyUnits: numeric.nullable().nullish(),
	windows: z
		.object({
			sinceStart: outUsageV2ProjectionWindow.nullish(),
			last30Days: outUsageV2ProjectionWindow.nullish(),
			last7Days: outUsageV2ProjectionWindow.nullish(),
			last1Day: outUsageV2ProjectionWindow.nullish(),
		})
		.nullish(),
});
const outUsageV2PricingRule = z.union([
	z.object({
		method: z.string().nullish(),
		quantity: numeric.nullish(),
		unit: z.string().nullish(),
		credits: numeric.nullish(),
		rates: z.array(z.object({ when: z.string(), credits: numeric })).nullish(),
		included: z
			.object({ quantity: numeric, period: z.string().nullish() })
			.nullish(),
	}),
	z.object({
		method: z.string().nullish(),
		period: z.string().nullish(),
		price: z.object({ annualCredits: numeric }).nullish(),
		committed: z.object({ quantity: numeric }).nullish(),
	}),
	z.object({
		method: z.string().nullish(),
		period: z.string().nullish(),
		unit: z.string().nullish(),
		included: z.object({ quantity: numeric }).nullish(),
		block: z.object({ quantity: numeric, annualCredits: numeric }).nullish(),
	}),
]);
const outUsageV2Calculation = z.union([
	z.object({
		rateCondition: z.string().nullable().nullish(),
		measuredQuantity: numeric.nullish(),
		includedQuantity: numeric.nullable().nullish(),
		billableQuantity: numeric.nullable().nullish(),
		creditsUsed: numeric.nullable().nullish(),
		unitsUsed: numeric.nullable().nullish(),
	}),
	z.object({
		billableResourceDays: numeric.nullish(),
		appliedDailyCredits: numeric.nullish(),
		proration: z.object({ daysPerYear: numeric }).nullish(),
		creditsUsed: numeric.nullable().nullish(),
		unitsUsed: numeric.nullable().nullish(),
	}),
	z.object({
		scope: z.string().nullish(),
		measuredQuantity: numeric.nullish(),
		includedQuantity: numeric.nullish(),
		billableBlockDays: numeric.nullish(),
		appliedDailyCreditsPerBlock: numeric.nullish(),
		proration: z.object({ daysPerYear: numeric }).nullish(),
		creditsUsed: numeric.nullable().nullish(),
		unitsUsed: numeric.nullable().nullish(),
	}),
]);
const outUsageV2Contribution = z.object({
	usageTermsId: z.string().nullish(),
	pricingRuleKey: z.string().nullish(),
	creditsUsed: numeric.nullable().nullish(),
	unitsUsed: numeric.nullable().nullish(),
	period: z.object({ from: z.string(), to: z.string() }).nullish(),
	pricingRule: outUsageV2PricingRule.nullish(),
	calculations: z.array(outUsageV2Calculation).nullish(),
});
const outUsageV2SeriesRow = z.object({
	periodStart: z.string().nullish(),
	periodEnd: z.string().nullish(),
	dimensions: z
		.object({
			accountId: z.string().nullish(),
			usageTermsId: z.string().nullish(),
			pricingRuleKey: z.string().nullish(),
			checkType: z.string().nullable().nullish(),
		})
		.nullish(),
	creditsUsed: numeric.nullable().nullish(),
	unitsUsed: numeric.nullable().nullish(),
	contributions: z.array(outUsageV2Contribution).nullish(),
	monitorDays: numeric.nullable().nullish(),
	runs: z
		.object({
			totalRuns: numeric.nullish(),
			finalRuns: numeric.nullish(),
			retryRuns: numeric.nullish(),
			cancelledRuns: numeric.nullish(),
			degradedRuns: numeric.nullish(),
			failedRuns: numeric.nullish(),
			errorRuns: numeric.nullish(),
			abortedRuns: numeric.nullish(),
			overMaxResponseTimeRuns: numeric.nullish(),
		})
		.nullable()
		.nullish(),
});
const outUsageV2SeriesResponse = z.object({
	period: z.object({ from: z.string(), to: z.string() }).nullish(),
	usageTermsIds: z.array(z.string()).nullish(),
	unit: z.string().nullable().nullish(),
	interval: z.string().nullish(),
	groupBy: z.array(z.string()).nullish(),
	data: z.array(outUsageV2SeriesRow),
	coverage: z
		.object({ gaps: z.array(z.object({ from: z.string(), to: z.string() })) })
		.nullish(),
	nextId: z.string().nullable().nullish(),
});
const outUsageV2Breakdown = z.object({
	usageTermsId: z.string().nullish(),
	pricingRuleKey: z.string().nullish(),
	accountId: z.string().nullish(),
	period: z.object({ from: z.string(), to: z.string() }).nullish(),
	pricingRule: outUsageV2PricingRule.nullish(),
	calculations: z.array(outUsageV2Calculation).nullish(),
	creditsUsed: numeric.nullable().nullish(),
	unitsUsed: numeric.nullable().nullish(),
});
const outUsageV2SummaryResponse = z.object({
	period: z.object({ from: z.string(), to: z.string() }).nullish(),
	usageTermsIds: z.array(z.string()).nullish(),
	unit: z.string().nullable().nullish(),
	totals: z
		.object({ creditsUsed: numeric.nullable(), unitsUsed: numeric.nullable() })
		.nullish(),
	breakdown: z.array(outUsageV2Breakdown).nullish(),
	coverage: z
		.object({ gaps: z.array(z.object({ from: z.string(), to: z.string() })) })
		.nullish(),
});
const outUsageV1Account = z.object({ id: z.string(), name: z.string() });
const outUsageV2ReportingTerm = z.object({
	id: z.string(),
	name: z.string(),
	accounts: z.array(outUsageV1Account).nullish(),
	contractStartDate: z.string().nullish(),
	contractEndDate: z.string().nullish(),
	usageStartDate: z.string().nullish(),
	creditBudget: numeric.nullable().nullish(),
	standardCreditsPerUnit: numeric.nullable().nullish(),
	premiumCreditsPerUnit: numeric.nullable().nullish(),
	unit: z.string().nullish(),
	unitBudget: numeric.nullable().nullish(),
	packageModel: z.string().nullable().nullish(),
	pricingRules: z
		.object({
			apiChecks: outUsageV2PricingRule.nullish(),
			multistepChecks: outUsageV2PricingRule.nullish(),
			browserChecks: outUsageV2PricingRule.nullish(),
			playwrightCheckSuites: outUsageV2PricingRule.nullish(),
			apiAndMultistepChecks: outUsageV2PricingRule.nullish(),
			browserAndPlaywrightChecks: outUsageV2PricingRule.nullish(),
			uptimeMonitors: outUsageV2PricingRule.nullish(),
			aiInvocations: outUsageV2PricingRule.nullish(),
			statusPages: outUsageV2PricingRule.nullish(),
			statusPageAdditionalServices: outUsageV2PricingRule.nullish(),
			statusPageAdditionalSubscribers: outUsageV2PricingRule.nullish(),
			onCall: outUsageV2PricingRule.nullish(),
			additionalSms: outUsageV2PricingRule.nullish(),
			additionalPhoneAlerts: outUsageV2PricingRule.nullish(),
		})
		.nullable()
		.nullish(),
});
const outUsageV2TermsCollectionResponse = z.object({
	data: z.array(outUsageV2ReportingTerm),
	nextId: z.string().nullable(),
});
const outChecksV1AlertSettingsRunBasedEscalation = z.object({
	failedRunThreshold: numeric,
});
const outChecksV1AlertSettingsTimeBasedEscalation = z.object({
	minutesFailingThreshold: numeric,
});
const outChecksV1AlertSettings = z
	.object({
		escalationType: z.string().nullish(),
		reminders: z
			.object({ amount: numeric.nullish(), interval: numeric.nullish() })
			.nullish(),
		sslCertificates: z
			.object({
				enabled: z.boolean().nullish(),
				alertThreshold: numeric.nullish(),
			})
			.nullish(),
		runBasedEscalation: outChecksV1AlertSettingsRunBasedEscalation.nullish(),
		timeBasedEscalation: outChecksV1AlertSettingsTimeBasedEscalation.nullish(),
		parallelRunFailureThreshold: z
			.object({ enabled: z.boolean().nullish(), percentage: numeric.nullish() })
			.nullish(),
	})
	.nullable();
const outChecksV1AlertChannelSubscription = z.object({
	alertChannelId: numeric,
	activated: z.boolean(),
});
const outChecksV1TriggerIncident = z
	.object({
		serviceId: z.string().nullish(),
		severity: z.string().nullish(),
		name: z.string(),
		description: z.string().nullish(),
		notifySubscribers: z.boolean().nullish(),
	})
	.nullable();
const outChecksV3CheckIntentConstraintType = z.string();
const outChecksV3CheckIntentConstraint = z.object({
	type: outChecksV3CheckIntentConstraintType,
	statement: z.string(),
});
const outChecksV3CheckIntent = z
	.object({
		goal: z.string(),
		constraints: z.array(outChecksV3CheckIntentConstraint).nullish(),
	})
	.nullable();
const outChecksV1AlertEmail = z.object({ address: z.string() });
const outChecksV1KeyValue = z.object({
	key: z.string(),
	value: z.string(),
	locked: z.boolean().nullish(),
});
const outChecksV1AlertWebhook = z.object({
	name: z.string(),
	method: z.string().nullable().nullish(),
	queryParameters: z.array(outChecksV1KeyValue).nullish(),
});
const outChecksV1AlertSlack = z.record(z.string(), z.json());
const outChecksV1AlertSms = z.object({
	number: z.string().nullish(),
	name: z.string(),
});
const outChecksV1AlertChannels = z
	.object({
		email: z.array(outChecksV1AlertEmail).nullish(),
		webhook: z.array(outChecksV1AlertWebhook).nullish(),
		slack: z.array(outChecksV1AlertSlack).nullish(),
		sms: z.array(outChecksV1AlertSms).nullish(),
	})
	.nullable();
const outChecksV3HeartbeatCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3PlaywrightCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	checkType: z.string().nullish(),
	frequency: numeric.nullish(),
	cacheHash: z.string().nullable().nullish(),
	playwrightVersion: z.string().nullable().nullish(),
	workingDir: z.string().nullable().nullish(),
	testCommand: z.string().nullish(),
	installCommand: z.string().nullish(),
	browsers: z.array(z.string()).nullish(),
	engine: z.union([z.string(), z.null()]).nullish(),
	engineVersion: z.string().nullable().nullish(),
	resolvedEngineVersion: z.string().nullable().nullish(),
	resolvedEngine: z.string().nullish(),
});
const outChecksV1RetryStrategy = z
	.object({
		type: z.string(),
		baseBackoffSeconds: numeric.nullish(),
		sameRegion: z.boolean().nullish(),
		maxRetries: numeric.nullish(),
		maxDurationSeconds: numeric.nullish(),
		onlyOn: z.array(z.string()).nullish(),
	})
	.nullable();
const outChecksV3IcmpMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	checkType: z.string().nullish(),
	degradedPacketLossThreshold: numeric.nullable().nullish(),
	maxPacketLossThreshold: numeric.nullable().nullish(),
});
const outChecksV3TracerouteMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3GrpcMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3SslMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3ApiCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
	tearDownSnippetId: numeric.nullable().nullish(),
	setupSnippetId: numeric.nullable().nullish(),
});
const outChecksV3TcpCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3UrlMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3DnsMonitor = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: z.string().nullish(),
});
const outChecksV3BrowserCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	checkType: z.string().nullish(),
	frequency: numeric.nullish(),
	sslCheckDomain: z.string().nullable().nullish(),
});
const outChecksV3MultiStepCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	checkType: z.string().nullish(),
	frequency: numeric.nullish(),
});
const outChecksV1CheckType = z.string();
const outChecksV1Dependency = z.object({
	path: z.string(),
	content: z.string(),
});
const outChecksV1DependencyList = z.array(outChecksV1Dependency).nullable();
const outChecksV3GenericCheck = z.object({
	name: z.string(),
	activated: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	doubleCheck: z.boolean().nullish(),
	shouldFail: z.boolean().nullish(),
	locations: z.array(z.string()).nullable().nullish(),
	tags: z.array(z.string()).nullish(),
	alertSettings: outChecksV1AlertSettings.nullish(),
	useGlobalAlertSettings: z.boolean().nullish(),
	groupId: numeric.nullable().nullish(),
	groupOrder: numeric.nullable().nullish(),
	runtimeId: z.string().nullable().nullish(),
	alertChannelSubscriptions: z
		.array(outChecksV1AlertChannelSubscription)
		.nullish(),
	retryStrategy: outChecksV1RetryStrategy.nullish(),
	triggerIncident: outChecksV1TriggerIncident.nullish(),
	runParallel: z.boolean().nullish(),
	description: z.string().nullable().nullish(),
	intent: outChecksV3CheckIntent.nullish(),
	aiAutoRepairEnabled: z.boolean().nullable().nullish(),
	id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	alertChannels: outChecksV1AlertChannels.nullish(),
	projectBindings: outProjectBindingsV1.nullish(),
	privateLocations: z.array(z.string()).nullable().nullish(),
	frequency: numeric.nullish(),
	frequencyOffset: numeric.nullish(),
	degradedResponseTime: numeric.nullable().nullish(),
	maxResponseTime: numeric.nullable().nullish(),
	checkType: outChecksV1CheckType,
	sslCheckDomain: z.string().nullable().nullish(),
	setupSnippetId: numeric.nullable().nullish(),
	tearDownSnippetId: numeric.nullable().nullish(),
	dependencies: outChecksV1DependencyList.nullish(),
	setupScriptDependencies: outChecksV1DependencyList.nullish(),
	tearDownScriptDependencies: outChecksV1DependencyList.nullish(),
});
const outChecksV3Check = z.union([
	outChecksV3HeartbeatCheck,
	outChecksV3PlaywrightCheck,
	outChecksV3IcmpMonitor,
	outChecksV3TracerouteMonitor,
	outChecksV3GrpcMonitor,
	outChecksV3SslMonitor,
	outChecksV3ApiCheck,
	outChecksV3TcpCheck,
	outChecksV3UrlMonitor,
	outChecksV3DnsMonitor,
	outChecksV3BrowserCheck,
	outChecksV3MultiStepCheck,
	outChecksV3GenericCheck,
]);
const outChecksV3CheckList = z.array(outChecksV3Check);
const outStatusPageV3ThemeColorsGroup = z.object({
	bodyBackgroundColor: z.string().nullish(),
	headerBackgroundColor: z.string().nullish(),
	headerFontColor: z.string().nullish(),
	titleFontColor: z.string().nullish(),
	bodyFontColor: z.string().nullish(),
	bodyFontColorMuted: z.string().nullish(),
	navigationFontColor: z.string().nullish(),
	linkFontColor: z.string().nullish(),
	cardBackgroundColor: z.string().nullish(),
	borderColor: z.string().nullish(),
	primaryButtonBackgroundColor: z.string().nullish(),
	primaryButtonFontColor: z.string().nullish(),
});
const outStatusPageV3ThemeColors = z
	.object({
		light: outStatusPageV3ThemeColorsGroup,
		dark: outStatusPageV3ThemeColorsGroup,
	})
	.nullable();
const outDefaultTheme = z.string();
const outPublicStatusPageV3 = z.object({
	name: z.string(),
	description: z.string().nullable().nullish(),
	customDomain: z.string().nullable().nullish(),
	themeColors: outStatusPageV3ThemeColors.nullish(),
	logo: z.string().nullable().nullish(),
	logoDark: z.string().nullable().nullish(),
	redirectTo: z.string().nullable().nullish(),
	favicon: z.string().nullable().nullish(),
	defaultTheme: outDefaultTheme.nullish(),
	privacyPolicyLink: z.string().nullable().nullish(),
	termsOfServiceLink: z.string().nullable().nullish(),
	supportLink: z.string().nullable().nullish(),
	footerText: z.string().nullable().nullish(),
	googleAnalyticsTag: z.string().nullable().nullish(),
	allowIndexing: z.boolean().nullish(),
	isPrivate: z.boolean().nullish(),
	id: z.string(),
	accountId: z.string().nullish(),
	version: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outPublicStatusPagesV3Entries = z.array(outPublicStatusPageV3);
const outPublicStatusPagesV3PaginatedResponse = z.object({
	length: numeric,
	entries: outPublicStatusPagesV3Entries,
	nextId: z.string().nullable().nullish(),
});
const inStatusPageV3ThemeColorsGroup = z.strictObject({
	bodyBackgroundColor: z.string(),
	headerBackgroundColor: z.string(),
	headerFontColor: z.string(),
	titleFontColor: z.string(),
	bodyFontColor: z.string(),
	bodyFontColorMuted: z.string(),
	navigationFontColor: z.string(),
	linkFontColor: z.string(),
	cardBackgroundColor: z.string(),
	borderColor: z.string(),
	primaryButtonBackgroundColor: z.string(),
	primaryButtonFontColor: z.string(),
});
const inStatusPageV3ThemeColors = z
	.strictObject({
		light: inStatusPageV3ThemeColorsGroup,
		dark: inStatusPageV3ThemeColorsGroup,
	})
	.nullable();
const inDefaultTheme = z.enum(['LIGHT', 'DARK', 'AUTO']);
const inPublicStatusPageV3Mutation = z.strictObject({
	name: z.string(),
	description: z.string().max(500).nullable().optional(),
	url: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
	customDomain: z.string().nullable().optional(),
	themeColors: inStatusPageV3ThemeColors.optional(),
	logo: z.string().nullable().optional(),
	logoDark: z.string().nullable().optional(),
	redirectTo: z.string().nullable().optional(),
	favicon: z.string().nullable().optional(),
	defaultTheme: inDefaultTheme.optional(),
	privacyPolicyLink: z.string().max(255).nullable().optional(),
	termsOfServiceLink: z.string().max(255).nullable().optional(),
	supportLink: z.string().max(255).nullable().optional(),
	footerText: z.string().max(1000).nullable().optional(),
	googleAnalyticsTag: z.string().max(255).nullable().optional(),
	allowIndexing: z.boolean().optional(),
	isPrivate: z.boolean().optional(),
});
const outPublicStatusPageV3AutomationRuleTags = z.array(z.string());
const outPublicStatusPageV3AutomationRuleTargetImpact = z.string();
const outPublicStatusPageV3AutomationRuleComponentResponse = z.object({
	componentId: z.string().nullish(),
	targetImpact: outPublicStatusPageV3AutomationRuleTargetImpact.nullish(),
	id: z.string(),
});
const outPublicStatusPageV3AutomationRuleComponentsResponse = z.array(
	outPublicStatusPageV3AutomationRuleComponentResponse,
);
const outPublicStatusPageV3AutomationRule = z.object({
	name: z.string(),
	enabled: z.boolean().nullish(),
	firstUpdate: z.string().nullish(),
	lastUpdate: z.string().nullish(),
	notifySubscribers: z.boolean().nullish(),
	coolDownWindowMinutes: numeric.nullish(),
	tags: outPublicStatusPageV3AutomationRuleTags.nullish(),
	id: z.string(),
	statusPageId: z.string().nullish(),
	incidentId: z.string().nullable().nullish(),
	components: outPublicStatusPageV3AutomationRuleComponentsResponse.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outPublicStatusPageV3AutomationRulesEntries = z.array(
	outPublicStatusPageV3AutomationRule,
);
const outPublicStatusPageV3AutomationRulesPaginatedResponse = z.object({
	length: numeric,
	entries: outPublicStatusPageV3AutomationRulesEntries,
	nextId: z.string().nullable().nullish(),
});
const outModel90 = z.string();
const outPublicStatusPageV3Component = z.object({
	type: outModel90.nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	displayOrder: numeric.nullish(),
	hidden: z.boolean().nullish(),
	parentId: z.string().nullable().nullish(),
	id: z.string(),
	statusPageId: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outPublicStatusPageV3ComponentsEntries = z.array(
	outPublicStatusPageV3Component,
);
const outPublicStatusPageV3ComponentsPaginatedResponse = z.object({
	length: numeric,
	entries: outPublicStatusPageV3ComponentsEntries,
	nextId: z.string().nullable().nullish(),
});
const inModel91 = z.enum(['SERVICE', 'GROUP']);
const inPublicStatusPageV3ComponentMutation = z.strictObject({
	type: inModel91.optional(),
	name: z.string().min(1).max(255),
	description: z.string().nullable().optional(),
	displayOrder: z.number().int(),
	hidden: z.boolean().optional(),
	parentId: z.string().nullable().optional(),
});
const outStatusPageV3ValidationMethod = z.string();
const outStatusPageV3VerificationErrors = z.array(z.string());
const outOwnershipVerificationTypeV3 = z.string();
const outStatusPageV3OwnershipVerification = z.object({
	type: outOwnershipVerificationTypeV3,
	name: z.string(),
	value: z.string().nullish(),
});
const outStatusPageV3ValidationRecord = z.object({
	status: z.string().nullish(),
	txt_name: z.string().nullish(),
	txt_value: z.string().nullish(),
});
const outValidationRecords = z.array(outStatusPageV3ValidationRecord);
const outStatusPageV3SslValidationError = z.object({ message: z.string() });
const outSslValidationErrors = z.array(outStatusPageV3SslValidationError);
const outPublicStatusPageV3CustomDomainVerification = z.object({
	status: z.string(),
	sslStatus: z.string(),
	validationMethod: outStatusPageV3ValidationMethod.nullish(),
	verificationErrors: outStatusPageV3VerificationErrors.nullish(),
	ownershipVerification: outStatusPageV3OwnershipVerification.nullish(),
	validationRecords: outValidationRecords.nullish(),
	sslValidationErrors: outSslValidationErrors.nullish(),
	CNAME: z.string().nullish(),
});
const outPublicStatusPageV3IncidentStatus = z.string();
const outModel92 = z.string();
const outPublicStatusPageV3ComponentImpactResponse = z.object({
	componentId: z.string().nullish(),
	status: outModel92.nullish(),
	startedAt: z.string().nullish(),
	endedAt: z.string().nullable().nullish(),
});
const outPublicStatusPageV3ComponentImpactsResponse = z.array(
	outPublicStatusPageV3ComponentImpactResponse,
);
const outPublicStatusPageV3IncidentListItem = z.object({
	id: z.string(),
	statusPageId: z.string().nullish(),
	name: z.string(),
	lastUpdateStatus: outPublicStatusPageV3IncidentStatus.nullish(),
	duration: numeric.nullable().nullish(),
	componentImpacts: outPublicStatusPageV3ComponentImpactsResponse.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outPublicStatusPageV3IncidentsEntries = z.array(
	outPublicStatusPageV3IncidentListItem,
);
const outPublicStatusPageV3IncidentsPaginatedResponse = z.object({
	length: numeric,
	entries: outPublicStatusPageV3IncidentsEntries,
	nextId: z.string().nullable().nullish(),
});
const outPublicStatusPageV3IncidentUpdate = z.object({
	description: z.string().nullish(),
	status: outPublicStatusPageV3IncidentStatus.nullish(),
	publicIncidentUpdateDate: z.string().nullish(),
	notifySubscribers: z.boolean().nullish(),
	id: z.string(),
	created_at: z.string().nullish(),
});
const outPublicStatusPageV3IncidentUpdatesResponse = z.array(
	outPublicStatusPageV3IncidentUpdate,
);
const outPublicStatusPageV3Incident = z.object({
	id: z.string(),
	statusPageId: z.string().nullish(),
	name: z.string(),
	lastUpdateStatus: outPublicStatusPageV3IncidentStatus.nullish(),
	duration: numeric.nullable().nullish(),
	componentImpacts: outPublicStatusPageV3ComponentImpactsResponse.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullable().nullish(),
	incidentUpdates: outPublicStatusPageV3IncidentUpdatesResponse.nullish(),
});
const inModel93 = z.enum([
	'OPERATIONAL',
	'UNDER_MAINTENANCE',
	'DEGRADED_PERFORMANCE',
	'PARTIAL_OUTAGE',
	'MAJOR_OUTAGE',
]);
const inPublicStatusPageV3ComponentImpact = z.strictObject({
	componentId: z.string(),
	status: inModel93,
});
const inPublicStatusPageV3ComponentImpacts = z.array(
	inPublicStatusPageV3ComponentImpact,
);
const inPublicStatusPageV3IncidentStatus = z.enum([
	'INVESTIGATING',
	'IDENTIFIED',
	'MONITORING',
	'RESOLVED',
]);
const inPublicStatusPageV3IncidentUpdateMutation = z.strictObject({
	description: z.string(),
	status: inPublicStatusPageV3IncidentStatus,
	publicIncidentUpdateDate: z.string().optional(),
	notifySubscribers: z.boolean().optional(),
});
const inPublicStatusPageV3IncidentCreateUpdates = z.array(
	inPublicStatusPageV3IncidentUpdateMutation,
);
const inPublicStatusPageV3IncidentCreate = z.strictObject({
	name: z.string().max(255),
	componentImpacts: inPublicStatusPageV3ComponentImpacts.optional(),
	incidentUpdates: inPublicStatusPageV3IncidentCreateUpdates,
});
const inPublicStatusPageV3IncidentMutation = z.strictObject({
	name: z.string().max(255),
	componentImpacts: inPublicStatusPageV3ComponentImpacts.optional(),
});
const inModel94 = z.enum([
	'UNDER_MAINTENANCE',
	'DEGRADED_PERFORMANCE',
	'PARTIAL_OUTAGE',
	'MAJOR_OUTAGE',
]);
const inPublicStatusPageV3ComponentImpactWindow = z.strictObject({
	componentId: z.string(),
	status: inModel94,
	startedAt: z.string(),
	endedAt: z.string().nullable(),
});
const inPublicStatusPageV3ComponentImpactWindows = z.array(
	inPublicStatusPageV3ComponentImpactWindow,
);
const inPublicStatusPageV3ReplaceComponentImpacts = z.strictObject({
	componentImpacts: inPublicStatusPageV3ComponentImpactWindows,
});
const outPublicStatusPageV3IncidentUpdates = z.array(
	outPublicStatusPageV3IncidentUpdate,
);
export const checklyEndpointInputSchemas = {
	'accounts.list': z.strictObject({}),
	'accounts.current': z.strictObject({}),
	'accounts.entitlements': z.strictObject({}),
	'accounts.members': z.strictObject({
		search: z.string().optional(),
		type: z.enum(['member', 'invite']).optional(),
		role: z
			.enum(['OWNER', 'ADMIN', 'READ_WRITE', 'READ_RUN', 'READ_ONLY'])
			.optional(),
		status: z.enum(['ACTIVE', 'PENDING', 'EXPIRED']).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		nextId: z.string().min(1).optional(),
	}),
	'alertChannels.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
	}),
	'alertChannels.get': z.strictObject({ id: z.number().int() }),
	'alertGroups.list': z.strictObject({
		state: z.array(z.enum(['FIRING', 'ACKNOWLEDGED', 'RESOLVED'])).optional(),
		priority: z.array(z.enum(['P1', 'P2', 'P3', 'P4', 'P5'])).optional(),
		alertSourceId: z.string().optional(),
		snoozed: z.enum(['true', 'false']).optional(),
		search: z.string().max(200).optional(),
		from: z.string().optional(),
		until: z.string().optional(),
		nextId: z.string().min(1).max(2048).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'alertGroups.get': z.strictObject({ groupId: pathId }),
	'alertGroups.acknowledge': z.strictObject({ groupId: pathId }),
	'alertGroups.alerts': z.strictObject({
		groupId: pathId,
		state: z.array(z.enum(['FIRING', 'RESOLVED'])).optional(),
		nextId: z.string().min(1).max(2048).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'alertGroups.alert': z.strictObject({ groupId: pathId, alertId: pathId }),
	'alertGroups.endSnooze': z.strictObject({ groupId: pathId }),
	'alertGroups.resolve': z.strictObject({ groupId: pathId }),
	'alertGroups.snooze': z.strictObject({
		groupId: pathId,
		body: z.union([
			z.strictObject({ until: z.string() }),
			z.strictObject({
				extendByMs: z.number().int().min(300000).max(604800000),
			}),
		]),
	}),
	'alertGroups.timeline': z.strictObject({
		groupId: pathId,
		nextId: z.string().min(1).max(2048).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'notifications.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
		from: z.string().optional(),
		to: z.string().optional(),
		alertChannelId: z.number().int().optional(),
		hasFailures: z.boolean().optional(),
	}),
	'alertSources.list': z.strictObject({
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		type: z
			.enum([
				'CHECKLY',
				'CORALOGIX',
				'DATADOG',
				'DYNATRACE',
				'GRAFANA',
				'HONEYCOMB',
				'AMAZON_CLOUDWATCH',
				'NEW_RELIC',
				'PROMETHEUS_ALERTMANAGER',
				'OPSGENIE',
				'WEBHOOK',
			])
			.optional(),
		enabled: z.enum(['true', 'false']).optional(),
	}),
	'alertSources.get': z.strictObject({ alertSourceId: pathId }),
	'analytics.apiChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation', 'statusCode']).optional(),
		metrics: z.array(
			z.enum([
				'responseTime',
				'wait',
				'dns',
				'tcp',
				'firstByte',
				'download',
				'availability',
				'retries',
				'responseTime_avg',
				'responseTime_max',
				'responseTime_median',
				'responseTime_min',
				'responseTime_p50',
				'responseTime_p90',
				'responseTime_p95',
				'responseTime_p99',
				'responseTime_stddev',
				'responseTime_sum',
				'wait_avg',
				'wait_max',
				'wait_median',
				'wait_min',
				'wait_p50',
				'wait_p90',
				'wait_p95',
				'wait_p99',
				'wait_stddev',
				'wait_sum',
				'dns_avg',
				'dns_max',
				'dns_median',
				'dns_min',
				'dns_p50',
				'dns_p90',
				'dns_p95',
				'dns_p99',
				'dns_stddev',
				'dns_sum',
				'tcp_avg',
				'tcp_max',
				'tcp_median',
				'tcp_min',
				'tcp_p50',
				'tcp_p90',
				'tcp_p95',
				'tcp_p99',
				'tcp_stddev',
				'tcp_sum',
				'firstByte_avg',
				'firstByte_max',
				'firstByte_median',
				'firstByte_min',
				'firstByte_p50',
				'firstByte_p90',
				'firstByte_p95',
				'firstByte_p99',
				'firstByte_stddev',
				'firstByte_sum',
				'download_avg',
				'download_max',
				'download_median',
				'download_min',
				'download_p50',
				'download_p90',
				'download_p95',
				'download_p99',
				'download_stddev',
				'download_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.browserChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation', 'pageIndex']).optional(),
		metrics: z.array(
			z.enum([
				'responseTime',
				'TTFB',
				'FCP',
				'LCP',
				'CLS',
				'TBT',
				'consoleErrors',
				'networkErrors',
				'userScriptErrors',
				'documentErrors',
				'availability',
				'retries',
				'responseTime_avg',
				'responseTime_max',
				'responseTime_median',
				'responseTime_min',
				'responseTime_p50',
				'responseTime_p90',
				'responseTime_p95',
				'responseTime_p99',
				'responseTime_stddev',
				'responseTime_sum',
				'TTFB_avg',
				'TTFB_max',
				'TTFB_median',
				'TTFB_min',
				'TTFB_p50',
				'TTFB_p90',
				'TTFB_p95',
				'TTFB_p99',
				'TTFB_stddev',
				'TTFB_sum',
				'FCP_avg',
				'FCP_max',
				'FCP_median',
				'FCP_min',
				'FCP_p50',
				'FCP_p90',
				'FCP_p95',
				'FCP_p99',
				'FCP_stddev',
				'FCP_sum',
				'LCP_avg',
				'LCP_max',
				'LCP_median',
				'LCP_min',
				'LCP_p50',
				'LCP_p90',
				'LCP_p95',
				'LCP_p99',
				'LCP_stddev',
				'LCP_sum',
				'CLS_avg',
				'CLS_max',
				'CLS_median',
				'CLS_min',
				'CLS_p50',
				'CLS_p90',
				'CLS_p95',
				'CLS_p99',
				'CLS_stddev',
				'CLS_sum',
				'TBT_avg',
				'TBT_max',
				'TBT_median',
				'TBT_min',
				'TBT_p50',
				'TBT_p90',
				'TBT_p95',
				'TBT_p99',
				'TBT_stddev',
				'TBT_sum',
				'consoleErrors_avg',
				'consoleErrors_max',
				'consoleErrors_median',
				'consoleErrors_min',
				'consoleErrors_p50',
				'consoleErrors_p90',
				'consoleErrors_p95',
				'consoleErrors_p99',
				'consoleErrors_stddev',
				'consoleErrors_sum',
				'networkErrors_avg',
				'networkErrors_max',
				'networkErrors_median',
				'networkErrors_min',
				'networkErrors_p50',
				'networkErrors_p90',
				'networkErrors_p95',
				'networkErrors_p99',
				'networkErrors_stddev',
				'networkErrors_sum',
				'userScriptErrors_avg',
				'userScriptErrors_max',
				'userScriptErrors_median',
				'userScriptErrors_min',
				'userScriptErrors_p50',
				'userScriptErrors_p90',
				'userScriptErrors_p95',
				'userScriptErrors_p99',
				'userScriptErrors_stddev',
				'userScriptErrors_sum',
				'documentErrors_avg',
				'documentErrors_max',
				'documentErrors_median',
				'documentErrors_min',
				'documentErrors_p50',
				'documentErrors_p90',
				'documentErrors_p95',
				'documentErrors_p99',
				'documentErrors_stddev',
				'documentErrors_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.batch': z.strictObject({
		quickRange: z
			.enum(['last24Hours', 'last7Days', 'thisWeek', 'lastWeek', 'lastMonth'])
			.optional(),
		body: inAnalyticsBatchRequest,
	}),
	'analytics.dns': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'total',
				'availability',
				'retries',
				'total_avg',
				'total_max',
				'total_median',
				'total_min',
				'total_p50',
				'total_p90',
				'total_p95',
				'total_p99',
				'total_stddev',
				'total_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.heartbeatChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		filterByStatus: z
			.array(z.enum(['FAILING', 'EARLY', 'RECEIVED', 'GRACE', 'LATE']))
			.optional(),
		metrics: z.array(z.enum(['availability', 'retries'])),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.icmp': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'packetLoss',
				'latencyMin',
				'latencyMax',
				'latencyAvg',
				'latencyStdDev',
				'availability',
				'retries',
				'packetLoss_avg',
				'packetLoss_max',
				'packetLoss_median',
				'packetLoss_min',
				'packetLoss_p50',
				'packetLoss_p90',
				'packetLoss_p95',
				'packetLoss_p99',
				'packetLoss_stddev',
				'packetLoss_sum',
				'latencyMin_avg',
				'latencyMin_max',
				'latencyMin_median',
				'latencyMin_min',
				'latencyMin_p50',
				'latencyMin_p90',
				'latencyMin_p95',
				'latencyMin_p99',
				'latencyMin_stddev',
				'latencyMin_sum',
				'latencyMax_avg',
				'latencyMax_max',
				'latencyMax_median',
				'latencyMax_min',
				'latencyMax_p50',
				'latencyMax_p90',
				'latencyMax_p95',
				'latencyMax_p99',
				'latencyMax_stddev',
				'latencyMax_sum',
				'latencyAvg_avg',
				'latencyAvg_max',
				'latencyAvg_median',
				'latencyAvg_min',
				'latencyAvg_p50',
				'latencyAvg_p90',
				'latencyAvg_p95',
				'latencyAvg_p99',
				'latencyAvg_stddev',
				'latencyAvg_sum',
				'latencyStdDev_avg',
				'latencyStdDev_max',
				'latencyStdDev_median',
				'latencyStdDev_min',
				'latencyStdDev_p50',
				'latencyStdDev_p90',
				'latencyStdDev_p95',
				'latencyStdDev_p99',
				'latencyStdDev_stddev',
				'latencyStdDev_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.metrics': z.strictObject({
		checkType: z.enum([
			'AGENTIC',
			'API',
			'BROWSER',
			'HEARTBEAT',
			'ICMP',
			'MULTI_STEP',
			'TCP',
			'PLAYWRIGHT',
			'TRACEROUTE',
			'URL',
			'DNS',
			'SSL',
			'GRPC',
		]),
	}),
	'analytics.multistepChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'responseTime',
				'availability',
				'retries',
				'responseTime_avg',
				'responseTime_max',
				'responseTime_median',
				'responseTime_min',
				'responseTime_p50',
				'responseTime_p90',
				'responseTime_p95',
				'responseTime_p99',
				'responseTime_stddev',
				'responseTime_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.playwrightChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'responseTime',
				'availability',
				'retries',
				'responseTime_avg',
				'responseTime_max',
				'responseTime_median',
				'responseTime_min',
				'responseTime_p50',
				'responseTime_p90',
				'responseTime_p95',
				'responseTime_p99',
				'responseTime_stddev',
				'responseTime_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.ssl': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'handshakeTimeMs',
				'daysUntilExpiry',
				'tlsVersion',
				'cipherSuite',
				'hostnameVerified',
				'chainTrusted',
				'ocspStapled',
				'keySizeBits',
				'baselineVerdict',
				'baselineGrade',
				'availability',
				'retries',
				'handshakeTimeMs_avg',
				'handshakeTimeMs_max',
				'handshakeTimeMs_median',
				'handshakeTimeMs_min',
				'handshakeTimeMs_p50',
				'handshakeTimeMs_p90',
				'handshakeTimeMs_p95',
				'handshakeTimeMs_p99',
				'handshakeTimeMs_stddev',
				'handshakeTimeMs_sum',
				'daysUntilExpiry_avg',
				'daysUntilExpiry_max',
				'daysUntilExpiry_median',
				'daysUntilExpiry_min',
				'daysUntilExpiry_p50',
				'daysUntilExpiry_p90',
				'daysUntilExpiry_p95',
				'daysUntilExpiry_p99',
				'daysUntilExpiry_stddev',
				'daysUntilExpiry_sum',
				'tlsVersion_avg',
				'tlsVersion_max',
				'tlsVersion_median',
				'tlsVersion_min',
				'tlsVersion_p50',
				'tlsVersion_p90',
				'tlsVersion_p95',
				'tlsVersion_p99',
				'tlsVersion_stddev',
				'tlsVersion_sum',
				'cipherSuite_avg',
				'cipherSuite_max',
				'cipherSuite_median',
				'cipherSuite_min',
				'cipherSuite_p50',
				'cipherSuite_p90',
				'cipherSuite_p95',
				'cipherSuite_p99',
				'cipherSuite_stddev',
				'cipherSuite_sum',
				'hostnameVerified_avg',
				'hostnameVerified_max',
				'hostnameVerified_median',
				'hostnameVerified_min',
				'hostnameVerified_p50',
				'hostnameVerified_p90',
				'hostnameVerified_p95',
				'hostnameVerified_p99',
				'hostnameVerified_stddev',
				'hostnameVerified_sum',
				'chainTrusted_avg',
				'chainTrusted_max',
				'chainTrusted_median',
				'chainTrusted_min',
				'chainTrusted_p50',
				'chainTrusted_p90',
				'chainTrusted_p95',
				'chainTrusted_p99',
				'chainTrusted_stddev',
				'chainTrusted_sum',
				'ocspStapled_avg',
				'ocspStapled_max',
				'ocspStapled_median',
				'ocspStapled_min',
				'ocspStapled_p50',
				'ocspStapled_p90',
				'ocspStapled_p95',
				'ocspStapled_p99',
				'ocspStapled_stddev',
				'ocspStapled_sum',
				'keySizeBits_avg',
				'keySizeBits_max',
				'keySizeBits_median',
				'keySizeBits_min',
				'keySizeBits_p50',
				'keySizeBits_p90',
				'keySizeBits_p95',
				'keySizeBits_p99',
				'keySizeBits_stddev',
				'keySizeBits_sum',
				'baselineVerdict_avg',
				'baselineVerdict_max',
				'baselineVerdict_median',
				'baselineVerdict_min',
				'baselineVerdict_p50',
				'baselineVerdict_p90',
				'baselineVerdict_p95',
				'baselineVerdict_p99',
				'baselineVerdict_stddev',
				'baselineVerdict_sum',
				'baselineGrade_avg',
				'baselineGrade_max',
				'baselineGrade_median',
				'baselineGrade_min',
				'baselineGrade_p50',
				'baselineGrade_p90',
				'baselineGrade_p95',
				'baselineGrade_p99',
				'baselineGrade_stddev',
				'baselineGrade_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.tcpChecks': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation']).optional(),
		metrics: z.array(
			z.enum([
				'total',
				'dns',
				'connection',
				'data',
				'availability',
				'retries',
				'total_avg',
				'total_max',
				'total_median',
				'total_min',
				'total_p50',
				'total_p90',
				'total_p95',
				'total_p99',
				'total_stddev',
				'total_sum',
				'dns_avg',
				'dns_max',
				'dns_median',
				'dns_min',
				'dns_p50',
				'dns_p90',
				'dns_p95',
				'dns_p99',
				'dns_stddev',
				'dns_sum',
				'connection_avg',
				'connection_max',
				'connection_median',
				'connection_min',
				'connection_p50',
				'connection_p90',
				'connection_p95',
				'connection_p99',
				'connection_stddev',
				'connection_sum',
				'data_avg',
				'data_max',
				'data_median',
				'data_min',
				'data_p50',
				'data_p90',
				'data_p95',
				'data_p99',
				'data_stddev',
				'data_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'analytics.urlMonitors': z.strictObject({
		id: pathId,
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hours',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		aggregationInterval: z.number().min(1).max(43200).optional(),
		filterByStatus: z.array(z.enum(['success', 'failure'])).optional(),
		groupBy: z.enum(['runLocation', 'statusCode']).optional(),
		metrics: z.array(
			z.enum([
				'responseTime',
				'wait',
				'dns',
				'tcp',
				'firstByte',
				'download',
				'availability',
				'retries',
				'responseTime_avg',
				'responseTime_max',
				'responseTime_median',
				'responseTime_min',
				'responseTime_p50',
				'responseTime_p90',
				'responseTime_p95',
				'responseTime_p99',
				'responseTime_stddev',
				'responseTime_sum',
				'wait_avg',
				'wait_max',
				'wait_median',
				'wait_min',
				'wait_p50',
				'wait_p90',
				'wait_p95',
				'wait_p99',
				'wait_stddev',
				'wait_sum',
				'dns_avg',
				'dns_max',
				'dns_median',
				'dns_min',
				'dns_p50',
				'dns_p90',
				'dns_p95',
				'dns_p99',
				'dns_stddev',
				'dns_sum',
				'tcp_avg',
				'tcp_max',
				'tcp_median',
				'tcp_min',
				'tcp_p50',
				'tcp_p90',
				'tcp_p95',
				'tcp_p99',
				'tcp_stddev',
				'tcp_sum',
				'firstByte_avg',
				'firstByte_max',
				'firstByte_median',
				'firstByte_min',
				'firstByte_p50',
				'firstByte_p90',
				'firstByte_p95',
				'firstByte_p99',
				'firstByte_stddev',
				'firstByte_sum',
				'download_avg',
				'download_max',
				'download_median',
				'download_min',
				'download_p50',
				'download_p90',
				'download_p95',
				'download_p99',
				'download_stddev',
				'download_sum',
			]),
		),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'billing.spendingCap': z.strictObject({}),
	'checkAlerts.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
		from: z.string().optional(),
		to: z.string().optional(),
	}),
	'checkAlerts.get': z.strictObject({
		checkId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
		from: z.string().optional(),
		to: z.string().optional(),
	}),
	'checkGroups.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
		tag: z.array(z.string()).optional(),
		name: z.array(z.string()).optional(),
	}),
	'checkGroups.get': z.strictObject({ id: z.number().int() }),
	'checkResults.get': z.strictObject({
		checkId: pathId,
		checkResultId: pathId,
	}),
	'checkStatuses.list': z.strictObject({}),
	'checkStatuses.get': z.strictObject({ checkId: pathId }),
	'heartbeats.availability': z.strictObject({
		checkId: pathId,
		startTime: z.string().optional(),
		endTime: z.string().optional(),
	}),
	'heartbeats.events': z.strictObject({
		checkId: pathId,
		startTime: z.string().optional(),
		endTime: z.string().optional(),
		limit: z.number().max(10).optional(),
	}),
	'heartbeats.event': z.strictObject({ checkId: pathId, id: pathId }),
	'checks.remove': z.strictObject({ id: pathId }),
	'dashboards.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'dashboards.create': z.strictObject({ body: inDashboardCreate }),
	'dashboards.remove': z.strictObject({ dashboardId: pathId }),
	'dashboards.get': z.strictObject({
		dashboardId: pathId,
		type: z.enum(['customUrl', 'customDomain']).optional(),
	}),
	'dashboards.replace': z.strictObject({
		dashboardId: pathId,
		body: inDashboardUpdate,
	}),
	'errorGroups.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
	}),
	'errorGroups.byCheck': z.strictObject({
		checkId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
	}),
	'errorGroups.get': z.strictObject({ id: pathId }),
	'errorGroups.update': z.strictObject({ id: pathId, body: inErrorGroupPatch }),
	'locations.list': z.strictObject({}),
	'maintenanceWindows.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
		startsAt: z
			.union([
				z.strictObject({ gt: z.string() }),
				z.strictObject({ gte: z.string() }),
				z.strictObject({ lt: z.string() }),
				z.strictObject({ lte: z.string() }),
			])
			.optional(),
		endsAt: z
			.union([
				z.strictObject({ gt: z.string() }),
				z.strictObject({ gte: z.string() }),
				z.strictObject({ lt: z.string() }),
				z.strictObject({ lte: z.string() }),
			])
			.optional(),
	}),
	'maintenanceWindows.create': z.strictObject({
		body: inMaintenanceWindowCreate,
	}),
	'maintenanceWindows.remove': z.strictObject({ id: z.number().int() }),
	'maintenanceWindows.get': z.strictObject({ id: z.number().int() }),
	'maintenanceWindows.replace': z.strictObject({
		id: z.number().int(),
		body: inMaintenanceWindowUpdate,
	}),
	'maintenances.list': z.strictObject({
		id: z.number().int(),
		page: z.number().int().min(1).optional(),
		limit: z.number().int().min(1).max(50).optional(),
	}),
	'maintenances.remove': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
	}),
	'maintenances.get': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
	}),
	'maintenances.update': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
		body: inModel63,
	}),
	'maintenanceUpdates.create': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
		body: inMaintenanceWindowUpdatePayload,
	}),
	'maintenanceUpdates.remove': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
		updateId: pathId,
	}),
	'maintenanceUpdates.replace': z.strictObject({
		id: z.number().int(),
		maintenanceId: pathId,
		updateId: pathId,
		body: inMaintenanceWindowUpdateEditPublicPayload,
	}),
	'escalationPolicies.list': z.strictObject({
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'escalationPolicies.get': z.strictObject({ policyId: pathId }),
	'onCall.current': z.strictObject({}),
	'schedules.list': z.strictObject({
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		search: z.string().max(200).optional(),
		teamId: z.string().optional(),
	}),
	'onCall.active': z.strictObject({
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'schedules.get': z.strictObject({ scheduleId: pathId }),
	'onCall.bySchedule': z.strictObject({ scheduleId: pathId }),
	'overrides.list': z.strictObject({
		scheduleId: pathId,
		from: z.string().optional(),
		until: z.string().optional(),
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'onCall.shifts': z.strictObject({
		scheduleId: pathId,
		from: z.string(),
		until: z.string(),
	}),
	'privateLocations.list': z.strictObject({ versions: z.boolean().optional() }),
	'privateLocations.get': z.strictObject({ id: pathId }),
	'privateLocations.metrics': z.strictObject({
		id: pathId,
		from: z.string(),
		to: z.string(),
	}),
	'reports.summary': z.strictObject({
		from: z.string().optional(),
		to: z.string().optional(),
		quickRange: z
			.enum([
				'last24Hrs',
				'last7Days',
				'last30Days',
				'thisWeek',
				'thisMonth',
				'lastWeek',
				'lastMonth',
			])
			.optional(),
		filterByTags: z.array(z.string()).optional(),
		deactivated: z.boolean().nullable().optional(),
		granularity: z.enum(['day', 'week', 'month']).optional(),
		timezone: z.string().optional(),
	}),
	'incidents.list': z.strictObject({
		state: z.enum(['open', 'resolved', 'all']).optional(),
		from: z.string().optional(),
		until: z.string().optional(),
		alertGroupId: z.string().optional(),
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'incidents.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).max(255),
			severity: z.enum(['MINOR', 'MEDIUM', 'MAJOR', 'CRITICAL']),
			summary: z.string().max(5000).nullable().optional(),
			status: z
				.enum(['INVESTIGATING', 'IDENTIFIED', 'MONITORING', 'RESOLVED'])
				.optional(),
			message: z.string().max(10000).nullable().optional(),
			lead: z
				.strictObject({
					id: z.string(),
					name: z.string().max(320).nullable().optional(),
					email: z.string().max(320).nullable().optional(),
				})
				.nullable()
				.optional(),
			responders: z
				.array(
					z.strictObject({
						id: z.string(),
						name: z.string().max(320).nullable().optional(),
						email: z.string().max(320).nullable().optional(),
					}),
				)
				.optional(),
			alertGroupIds: z.array(z.string()).optional(),
			slackChannel: z
				.union([
					z.strictObject({ mode: z.enum(['CREATE']) }),
					z.strictObject({
						mode: z.enum(['LINK']),
						channel: z.string().min(1),
					}),
					z.strictObject({ mode: z.enum(['NONE']) }),
				])
				.optional(),
		}),
	}),
	'incidents.remove': z.strictObject({ incidentId: pathId }),
	'incidents.get': z.strictObject({ incidentId: pathId }),
	'incidents.update': z.strictObject({
		incidentId: pathId,
		body: z.strictObject({
			name: z.string().min(1).max(255).optional(),
			severity: z.enum(['MINOR', 'MEDIUM', 'MAJOR', 'CRITICAL']).optional(),
			summary: z.string().max(5000).nullable().optional(),
		}),
	}),
	'incidents.alertGroups': z.strictObject({
		incidentId: pathId,
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'incidents.responders': z.strictObject({ incidentId: pathId }),
	'incidents.statusPage': z.strictObject({ incidentId: pathId }),
	'incidents.timeline': z.strictObject({
		incidentId: pathId,
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'incidentUpdates.list': z.strictObject({
		incidentId: pathId,
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'incidentUpdates.create': z.strictObject({
		incidentId: pathId,
		body: z.strictObject({
			status: z.enum(['INVESTIGATING', 'IDENTIFIED', 'MONITORING', 'RESOLVED']),
			expectedStatus: z.enum([
				'INVESTIGATING',
				'IDENTIFIED',
				'MONITORING',
				'RESOLVED',
			]),
			message: z.string().max(10000).nullable().optional(),
		}),
	}),
	'incidentUpdates.remove': z.strictObject({
		incidentId: pathId,
		updateId: pathId,
	}),
	'incidentUpdates.update': z.strictObject({
		incidentId: pathId,
		updateId: pathId,
		body: z.strictObject({
			status: z
				.enum(['INVESTIGATING', 'IDENTIFIED', 'MONITORING', 'RESOLVED'])
				.optional(),
			message: z.string().max(10000).nullable().optional(),
			expectedEditedAt: z.string().nullable(),
		}),
	}),
	'analyses.get': z.strictObject({ id: pathId }),
	'routingRules.list': z.strictObject({}),
	'runtimes.list': z.strictObject({}),
	'runtimes.get': z.strictObject({ id: pathId }),
	'teams.list': z.strictObject({
		nextId: z.string().min(1).max(4096).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		search: z.string().max(200).optional(),
	}),
	'teams.get': z.strictObject({
		teamId: pathId,
		includeArchived: z.enum(['true', 'false']).optional(),
	}),
	'sessionErrors.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
	}),
	'sessionErrors.byProject': z.strictObject({ projectId: pathId }),
	'sessionErrors.get': z.strictObject({ id: pathId }),
	'sessionErrors.update': z.strictObject({
		id: pathId,
		body: inPatchTestSessionErrorGroupRequest,
	}),
	'testSessions.list': z.strictObject({
		from: z.number().optional(),
		to: z.number().optional(),
		limit: z.number().int().max(100).nullable().optional(),
		statuses: z
			.array(z.enum(['RUNNING', 'FAILED', 'PASSED', 'CANCELLED']))
			.optional(),
		branches: z.array(z.string()).optional(),
		users: z.array(z.string()).optional(),
		providers: z
			.array(z.enum(['GITHUB', 'VERCEL', 'API', 'TRIGGER', 'PW_REPORTER']))
			.optional(),
		noUsers: z.boolean().optional(),
		nextId: z.string().min(1).optional(),
		textSearch: z.string().min(3).max(200).optional(),
		errorGroupId: z.string().min(1).nullable().optional(),
	}),
	'testSessions.get': z.strictObject({ testSessionId: pathId }),
	'testSessions.completion': z.strictObject({
		testSessionId: pathId,
		maxWaitSeconds: z.number().min(1).max(30).optional(),
	}),
	'testSessions.result': z.strictObject({
		testSessionId: pathId,
		testSessionResultId: pathId,
	}),
	'checkGroups.check': z.strictObject({
		groupId: z.number().int(),
		checkId: pathId,
	}),
	'checkGroups.checks': z.strictObject({
		id: z.number().int(),
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().optional(),
	}),
	'checkResults.list': z.strictObject({
		checkId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		location: z
			.enum([
				'us-east-1',
				'us-east-2',
				'us-west-1',
				'us-west-2',
				'ca-central-1',
				'sa-east-1',
				'eu-west-1',
				'eu-central-1',
				'eu-west-2',
				'eu-west-3',
				'eu-north-1',
				'eu-south-1',
				'me-south-1',
				'ap-southeast-1',
				'ap-northeast-1',
				'ap-east-1',
				'ap-southeast-2',
				'ap-southeast-3',
				'ap-northeast-2',
				'ap-northeast-3',
				'ap-south-1',
				'af-south-1',
			])
			.optional(),
		checkType: z
			.enum([
				'AGENTIC',
				'API',
				'BROWSER',
				'HEARTBEAT',
				'ICMP',
				'MULTI_STEP',
				'TCP',
				'PLAYWRIGHT',
				'TRACEROUTE',
				'URL',
				'DNS',
				'SSL',
				'GRPC',
			])
			.optional(),
		hasFailures: z.boolean().optional(),
		resultType: z.enum(['FINAL', 'ATTEMPT', 'ALL']).optional(),
		from: z.number().optional(),
		to: z.number().optional(),
		nextId: z.string().optional(),
		fields: z
			.array(
				z.enum([
					'id',
					'name',
					'checkId',
					'hasFailures',
					'hasErrors',
					'isDegraded',
					'isCancelled',
					'overMaxResponseTime',
					'runLocation',
					'startedAt',
					'stoppedAt',
					'created_at',
					'createdAt',
					'responseTime',
					'responseTimeWithoutDns',
					'apiCheckResult',
					'browserCheckResult',
					'multiStepCheckResult',
					'agenticCheckResult',
					'playwrightCheckResult',
					'tracerouteCheckResult',
					'urlCheckResult',
					'grpcCheckResult',
					'sslCheckResult',
					'checkRunId',
					'attempts',
					'resultType',
					'sequenceId',
					'traceId',
					'errorGroupIds',
				]),
			)
			.optional(),
		maxAgeSeconds: z.number().int().min(1).max(31622400).optional(),
	}),
	'checkSessions.get': z.strictObject({ checkSessionId: pathId }),
	'checkSessions.completion': z.strictObject({
		checkSessionId: pathId,
		maxWaitSeconds: z.number().int().min(1).max(30).optional(),
	}),
	'usage.projections': z.strictObject({
		usageTermsId: z.string().optional(),
		asOf: z.string().optional(),
	}),
	'usage.series': z.strictObject({
		from: z.string().optional(),
		to: z.string().optional(),
		usageTermsIds: z.array(z.string()).min(1).optional(),
		accountIds: z.array(z.string()).min(1).optional(),
		pricingRuleKeys: z
			.array(
				z.enum([
					'apiChecks',
					'multistepChecks',
					'browserChecks',
					'playwrightCheckSuites',
					'apiAndMultistepChecks',
					'browserAndPlaywrightChecks',
					'uptimeMonitors',
					'aiInvocations',
					'statusPages',
					'statusPageAdditionalServices',
					'statusPageAdditionalSubscribers',
					'onCall',
					'additionalSms',
					'additionalPhoneAlerts',
				]),
			)
			.min(1)
			.optional(),
		limit: z.number().int().min(1).max(500).optional(),
		nextId: z.string().min(1).max(4096).optional(),
		interval: z.enum(['total', 'day', 'week', 'month']).optional(),
		groupBy: z
			.array(z.enum(['account', 'usageTerm', 'pricingRule', 'checkType']))
			.min(1)
			.optional(),
		include: z
			.array(z.enum(['calculations', 'runs', 'monitorDays']))
			.min(1)
			.optional(),
	}),
	'usage.summary': z.strictObject({
		from: z.string().optional(),
		to: z.string().optional(),
		usageTermsIds: z.array(z.string()).min(1).optional(),
		accountIds: z.array(z.string()).min(1).optional(),
		pricingRuleKeys: z
			.array(
				z.enum([
					'apiChecks',
					'multistepChecks',
					'browserChecks',
					'playwrightCheckSuites',
					'apiAndMultistepChecks',
					'browserAndPlaywrightChecks',
					'uptimeMonitors',
					'aiInvocations',
					'statusPages',
					'statusPageAdditionalServices',
					'statusPageAdditionalSubscribers',
					'onCall',
					'additionalSms',
					'additionalPhoneAlerts',
				]),
			)
			.min(1)
			.optional(),
	}),
	'usage.terms': z.strictObject({
		from: z.string().optional(),
		to: z.string().optional(),
		limit: z.number().int().min(1).max(500).optional(),
		nextId: z.string().min(1).max(4096).optional(),
	}),
	'usage.term': z.strictObject({ id: pathId }),
	'checks.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		page: z.number().min(0).optional(),
		apiCheckUrlFilterPattern: z.string().min(1).optional(),
		tag: z.array(z.string()).optional(),
		checkType: z
			.enum([
				'AGENTIC',
				'API',
				'BROWSER',
				'HEARTBEAT',
				'ICMP',
				'MULTI_STEP',
				'TCP',
				'PLAYWRIGHT',
				'TRACEROUTE',
				'URL',
				'DNS',
				'SSL',
				'GRPC',
			])
			.optional(),
		search: z.string().optional(),
		status: z.enum(['passing', 'failing', 'degraded']).optional(),
		applyGroupSettings: z.boolean().optional(),
	}),
	'checks.get': z.strictObject({
		id: pathId,
		includeDependencies: z.boolean().optional(),
		applyGroupSettings: z.boolean().optional(),
	}),
	'statusPages.list': z.strictObject({
		limit: z.number().int().min(1).max(100).optional(),
		nextId: z.string().optional(),
	}),
	'statusPages.create': z.strictObject({ body: inPublicStatusPageV3Mutation }),
	'statusPages.remove': z.strictObject({ statusPageId: pathId }),
	'statusPages.get': z.strictObject({ statusPageId: pathId }),
	'statusPages.replace': z.strictObject({
		statusPageId: pathId,
		body: inPublicStatusPageV3Mutation,
	}),
	'automationRules.list': z.strictObject({
		statusPageId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		nextId: z.string().optional(),
	}),
	'automationRules.get': z.strictObject({
		statusPageId: pathId,
		ruleId: pathId,
	}),
	'components.list': z.strictObject({
		statusPageId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		nextId: z.string().optional(),
	}),
	'components.create': z.strictObject({
		statusPageId: pathId,
		body: inPublicStatusPageV3ComponentMutation,
	}),
	'components.remove': z.strictObject({
		statusPageId: pathId,
		componentId: pathId,
	}),
	'components.get': z.strictObject({
		statusPageId: pathId,
		componentId: pathId,
	}),
	'components.replace': z.strictObject({
		statusPageId: pathId,
		componentId: pathId,
		body: inPublicStatusPageV3ComponentMutation,
	}),
	'statusPages.domains': z.strictObject({ statusPageId: pathId }),
	'pageIncidents.list': z.strictObject({
		statusPageId: pathId,
		limit: z.number().int().min(1).max(100).optional(),
		nextId: z.string().optional(),
	}),
	'pageIncidents.create': z.strictObject({
		statusPageId: pathId,
		body: inPublicStatusPageV3IncidentCreate,
	}),
	'pageIncidents.remove': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
	}),
	'pageIncidents.get': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
	}),
	'pageIncidents.replace': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		body: inPublicStatusPageV3IncidentMutation,
	}),
	'pageIncidents.setImpacts': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		body: inPublicStatusPageV3ReplaceComponentImpacts,
	}),
	'pageUpdates.list': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
	}),
	'pageUpdates.create': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		body: inPublicStatusPageV3IncidentUpdateMutation,
	}),
	'pageUpdates.remove': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		incidentUpdateId: pathId,
	}),
	'pageUpdates.get': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		incidentUpdateId: pathId,
	}),
	'pageUpdates.replace': z.strictObject({
		statusPageId: pathId,
		incidentId: pathId,
		incidentUpdateId: pathId,
		body: inPublicStatusPageV3IncidentUpdateMutation,
	}),
};
export const checklyEndpointOutputSchemas = {
	'accounts.list': outAccountList,
	'accounts.current': outAccount,
	'accounts.entitlements': outEntitlements,
	'accounts.members': outAccountMembersList,
	'alertChannels.list': outAlertChannelList,
	'alertChannels.get': outAlertChannelRead,
	'alertGroups.list': outAlertGroupList,
	'alertGroups.get': outAlertGroupDetail,
	'alertGroups.acknowledge': outAlertGroupDetail,
	'alertGroups.alerts': outAlertGroupAlertList,
	'alertGroups.alert': outAlertGroupAlert,
	'alertGroups.endSnooze': outAlertGroupDetail,
	'alertGroups.resolve': outAlertGroupDetail,
	'alertGroups.snooze': outAlertGroupDetail,
	'alertGroups.timeline': outAlertGroupTimelineEntryList,
	'notifications.list': outAlertNotificationList,
	'alertSources.list': outAlertSourceList,
	'alertSources.get': outAlertSource,
	'analytics.apiChecks': outAnalyticsApiCheckResponse,
	'analytics.browserChecks': outAnalyticsBrowserCheckResponse,
	'analytics.batch': outAnalyticsBatchResponse,
	'analytics.dns': outAnalyticsDnsMonitorResponse,
	'analytics.heartbeatChecks': outAnalyticsHeartbeatCheckResponse,
	'analytics.icmp': outAnalyticsIcmpMonitorResponse,
	'analytics.metrics': outAnalyticsMetricsResponse,
	'analytics.multistepChecks': outAnalyticsMultistepCheckResponse,
	'analytics.playwrightChecks': outAnalyticsPlaywrightCheckResponse,
	'analytics.ssl': outAnalyticsSslMonitorResponse,
	'analytics.tcpChecks': outAnalyticsTcpCheckResponse,
	'analytics.urlMonitors': outAnalyticsUrlMonitorResponse,
	'billing.spendingCap': outSpendingCap,
	'checkAlerts.list': outCheckAlertList,
	'checkAlerts.get': outCheckAlertList,
	'checkGroups.list': outCheckGroupList,
	'checkGroups.get': outCheckGroupRead,
	'checkResults.get': outCheckResult,
	'checkStatuses.list': outCheckStatusList,
	'checkStatuses.get': outCheckStatus,
	'heartbeats.availability': outHeartbeatsV1AvailabilityResponse,
	'heartbeats.events': outHeartbeatsV1EventsResponse,
	'heartbeats.event': outHeartbeatsV1EventResponse,
	'checks.remove': z.null(),
	'dashboards.list': outDashboardsList,
	'dashboards.create': outDashboard,
	'dashboards.remove': z.null(),
	'dashboards.get': outDashboard,
	'dashboards.replace': outDashboard,
	'errorGroups.list': outErrorGroupsList,
	'errorGroups.byCheck': outErrorGroupsList,
	'errorGroups.get': outErrorGroup,
	'errorGroups.update': outErrorGroup,
	'locations.list': outLocationList,
	'maintenanceWindows.list': outMaintenanceWindowList,
	'maintenanceWindows.create': outMaintenanceWindow,
	'maintenanceWindows.remove': z.null(),
	'maintenanceWindows.get': outMaintenanceWindow,
	'maintenanceWindows.replace': outMaintenanceWindow,
	'maintenances.list': outMaintenanceWindowMaintenanceList,
	'maintenances.remove': z.null(),
	'maintenances.get': outMaintenanceWindowMaintenance,
	'maintenances.update': outMaintenanceWindowMaintenance,
	'maintenanceUpdates.create': outModel62,
	'maintenanceUpdates.remove': z.null(),
	'maintenanceUpdates.replace': outModel62,
	'escalationPolicies.list': outEscalationPolicyList,
	'escalationPolicies.get': outEscalationPolicyDetail,
	'onCall.current': z.object({
		asOf: z.string().nullish(),
		onCall: z.boolean().nullish(),
		currentAssignments: z
			.array(
				z.object({
					schedule: z
						.object({
							id: z.string(),
							name: z.string(),
							timezone: z.string().nullish(),
							team: z.object({ id: z.string(), name: z.string() }).nullish(),
						})
						.nullish(),
					rotation: z.object({ id: z.string(), name: z.string() }).nullish(),
					override: z.boolean().nullish(),
					endsAt: z.string().nullable().nullish(),
				}),
			)
			.nullish(),
	}),
	'schedules.list': outOnCallScheduleList,
	'onCall.active': outOnCallScheduleOnCallList,
	'schedules.get': outOnCallScheduleDetail,
	'onCall.bySchedule': outOnCallScheduleOnCall,
	'overrides.list': outOnCallOverrideList,
	'onCall.shifts': outOnCallShiftList,
	'privateLocations.list': outPrivateLocationsListSchema,
	'privateLocations.get': outPrivateLocationsSchema,
	'privateLocations.metrics': outPrivateLocationsMetricsHistoryResponseSchema,
	'reports.summary': outReportingList,
	'incidents.list': outResponseIncidentList,
	'incidents.create': outResponseIncidentDetail,
	'incidents.remove': z.null(),
	'incidents.get': outResponseIncidentDetail,
	'incidents.update': outResponseIncidentDetail,
	'incidents.alertGroups': outResponseIncidentAlertGroupList,
	'incidents.responders': outResponseIncidentResponderList,
	'incidents.statusPage': outResponseIncidentStatusPageLink,
	'incidents.timeline': outResponseIncidentTimelineEntryList,
	'incidentUpdates.list': outResponseIncidentUpdateList,
	'incidentUpdates.create': outResponseIncidentUpdate,
	'incidentUpdates.remove': z.null(),
	'incidentUpdates.update': outResponseIncidentUpdate,
	'analyses.get': outGetRca,
	'routingRules.list': outRoutingRuleList,
	'runtimes.list': outRuntimeList,
	'runtimes.get': outRuntime,
	'teams.list': outTeamList,
	'teams.get': outTeamDetail,
	'sessionErrors.list': outTestSessionErrorGroupsList,
	'sessionErrors.byProject': outTestSessionErrorGroupsList,
	'sessionErrors.get': outTestSessionErrorGroup,
	'sessionErrors.update': outTestSessionErrorGroup,
	'testSessions.list': outListTestSessionsResponse,
	'testSessions.get': outFindOneTestSessionResponse,
	'testSessions.completion': outAwaitTestSessionCompletionResponse,
	'testSessions.result': outFindOneTestSessionResultResponse,
	'checkGroups.check': outCheckGroupCheckV2,
	'checkGroups.checks': outCheckGroupCheckListV2,
	'checkResults.list': outCheckResultListV2,
	'checkSessions.get': outCheckSessionsV2FindOneResponse,
	'checkSessions.completion': outCheckSessionsV2CompletionResponse,
	'usage.projections': outUsageV2ProjectionsResponse,
	'usage.series': outUsageV2SeriesResponse,
	'usage.summary': outUsageV2SummaryResponse,
	'usage.terms': outUsageV2TermsCollectionResponse,
	'usage.term': outUsageV2ReportingTerm,
	'checks.list': outChecksV3CheckList,
	'checks.get': outChecksV3Check,
	'statusPages.list': outPublicStatusPagesV3PaginatedResponse,
	'statusPages.create': outPublicStatusPageV3,
	'statusPages.remove': z.null(),
	'statusPages.get': outPublicStatusPageV3,
	'statusPages.replace': outPublicStatusPageV3,
	'automationRules.list': outPublicStatusPageV3AutomationRulesPaginatedResponse,
	'automationRules.get': outPublicStatusPageV3AutomationRule,
	'components.list': outPublicStatusPageV3ComponentsPaginatedResponse,
	'components.create': outPublicStatusPageV3Component,
	'components.remove': z.null(),
	'components.get': outPublicStatusPageV3Component,
	'components.replace': outPublicStatusPageV3Component,
	'statusPages.domains': outPublicStatusPageV3CustomDomainVerification,
	'pageIncidents.list': outPublicStatusPageV3IncidentsPaginatedResponse,
	'pageIncidents.create': outPublicStatusPageV3Incident,
	'pageIncidents.remove': z.null(),
	'pageIncidents.get': outPublicStatusPageV3Incident,
	'pageIncidents.replace': outPublicStatusPageV3Incident,
	'pageIncidents.setImpacts': outPublicStatusPageV3Incident,
	'pageUpdates.list': outPublicStatusPageV3IncidentUpdates,
	'pageUpdates.create': outPublicStatusPageV3IncidentUpdate,
	'pageUpdates.remove': z.null(),
	'pageUpdates.get': outPublicStatusPageV3IncidentUpdate,
	'pageUpdates.replace': outPublicStatusPageV3IncidentUpdate,
};
