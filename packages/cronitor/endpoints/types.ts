// API contracts from https://monitor.io/api/openapi.json.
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
const outGroup = z.object({
	key: z.string(),
	name: z.string(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	monitors: z.array(z.string()).nullish(),
	latest_event: z
		.object({ stamp: numeric.nullish(), state: z.string().nullish() })
		.nullish(),
	latest_issue: z.record(z.string(), z.json()).nullish(),
});
const outEnvironment = z.object({
	key: z.string(),
	name: z.string(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	with_alerts: z.boolean().nullish(),
	default: z.boolean().nullish(),
	active_monitors: numeric.nullish(),
});
const outErrorApp = z.object({
	key: z.string(),
	name: z.string(),
	filter_browser_extensions: z.boolean().nullish(),
	allow_pings: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	last_event_at: z.string().nullable().nullish(),
});
const outErrorAppPage = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outErrorApp),
});
const outMonitorRef = z.object({ key: z.string(), name: z.string() });
const outErrorAppDeleteImpact = z.object({
	alerts_deleted: z.array(outMonitorRef),
	alerts_updated: z.array(outMonitorRef),
});
const outErrorAppDetail = z.object({
	key: z.string(),
	name: z.string(),
	filter_browser_extensions: z.boolean().nullish(),
	allow_pings: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	last_event_at: z.string().nullable().nullish(),
	delete_impact: outErrorAppDeleteImpact.nullish(),
	rum_bridge_active: z.boolean().nullish(),
});
const outErrorAppRef = z.object({ key: z.string(), name: z.string() });
const outStatusEnum = z.string();
const outErrorIssueRef = z.object({
	key: z.string(),
	state: z.string().nullish(),
	listed: z.boolean().nullish(),
	assigned_to: z.string().nullable().nullish(),
});
const outErrorGroupEnvironment = z.object({
	key: z.string(),
	name: z.string(),
	status: outStatusEnum.nullish(),
	first_seen: z.string().nullish(),
	last_seen: z.string().nullish(),
	event_count: numeric.nullish(),
	resolved_at: z.string().nullable().nullish(),
	ignored_at: z.string().nullable().nullish(),
	regressed_at: z.string().nullable().nullish(),
	issue: outErrorIssueRef.nullable().nullish(),
});
const outErrorSparklineBucket = z.object({
	timestamp: z.string(),
	count: numeric,
});
const outErrorGroup = z.object({
	key: z.string(),
	app: outErrorAppRef.nullish(),
	title: z.string().nullish(),
	culprit: z.string().nullish(),
	type: z.string(),
	level: z.string().nullish(),
	fingerprint: z.string().nullish(),
	first_seen: z.string().nullish(),
	last_seen: z.string().nullish(),
	event_count: numeric.nullish(),
	first_release: z.string().nullable().nullish(),
	last_release: z.string().nullable().nullish(),
	last_event_id: z.string().nullable().nullish(),
	status: outStatusEnum.nullish(),
	issue: outErrorIssueRef.nullable().nullish(),
	environments: z.array(outErrorGroupEnvironment).nullish(),
	sparkline: z.array(outErrorSparklineBucket).nullish(),
	handled: z.boolean().nullable().nullish(),
});
const outErrorGroupPage = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outErrorGroup),
});
const outErrorEnvironmentRef = z.object({ key: z.string(), name: z.string() });
const outErrorEventException = z.object({
	type: z.string(),
	value: z.string().nullish(),
	module: z.string().nullish(),
});
const outErrorEventDetail = z.object({
	event_id: z.string().nullish(),
	group_key: z.string().nullish(),
	app: outErrorAppRef.nullish(),
	environment: outErrorEnvironmentRef.nullable().nullish(),
	timestamp: z.string().nullish(),
	received: z.string().nullish(),
	level: z.string().nullish(),
	platform: z.string().nullish(),
	logger: z.string().nullish(),
	transaction: z.string().nullish(),
	server_name: z.string().nullish(),
	release: z.string().nullable().nullish(),
	dist: z.string().nullable().nullish(),
	tag: z.string().nullable().nullish(),
	title: z.string().nullish(),
	culprit: z.string().nullish(),
	exception: outErrorEventException.nullable().nullish(),
	handled: z.boolean().nullable().nullish(),
	mechanism: z.string().nullable().nullish(),
	fingerprint: z.string().nullish(),
	fingerprint_parts: z.array(z.string()).nullish(),
	tags: z.record(z.string(), z.string()).nullish(),
	extra: z.record(z.string(), z.string()).nullish(),
	user: z.record(z.string(), z.string()).nullable().nullish(),
	sdk: z.record(z.string(), z.string()).nullable().nullish(),
});
const outErrorGroupDetail = z.object({
	key: z.string(),
	app: outErrorAppRef.nullish(),
	title: z.string().nullish(),
	culprit: z.string().nullish(),
	type: z.string(),
	level: z.string().nullish(),
	fingerprint: z.string().nullish(),
	first_seen: z.string().nullish(),
	last_seen: z.string().nullish(),
	event_count: numeric.nullish(),
	first_release: z.string().nullable().nullish(),
	last_release: z.string().nullable().nullish(),
	last_event_id: z.string().nullable().nullish(),
	status: outStatusEnum.nullish(),
	issue: outErrorIssueRef.nullable().nullish(),
	environments: z.array(outErrorGroupEnvironment).nullish(),
	sparkline: z.array(outErrorSparklineBucket).nullish(),
	handled: z.boolean().nullable().nullish(),
	latest_event: outErrorEventDetail.nullable().nullish(),
});
const inStatusEnum = z.enum(['open', 'resolved', 'ignored']);
const inPatchedErrorGroupUpdateRequest = z.strictObject({
	status: inStatusEnum.optional(),
	env: z.string().min(1).optional(),
});
const outSeverityEnum = z.string();
const outNullEnum = z.string();
const outStateEnum = z.string();
const outIncidentUpdate = z.object({
	key: z.string().nullish(),
	timestamp: z.string().nullish(),
	state: outStateEnum.nullish(),
	created: z.string(),
	updated: z.string(),
	created_by: z.string().nullable().nullish(),
});
const outIssue = z.object({
	key: z.string(),
	name: z.string(),
	severity: z.union([outSeverityEnum, outNullEnum]).nullable().nullish(),
	state: outStateEnum.nullish(),
	updates: z.array(outIncidentUpdate).nullish(),
	started: z.string().nullish(),
	ended: z.string().nullable().nullish(),
	duration: numeric.nullish(),
	statuspages: z.array(z.string()).nullish(),
	affected_components: z.array(z.string()).nullish(),
	monitors: z
		.array(z.object({ key: z.string(), name: z.string().nullish() }))
		.nullable(),
	alerts: z.array(z.record(z.string(), z.json())).nullable().nullish(),
	environment: z.string().nullish(),
	created_by: z.json().nullable().nullish(),
	assigned_to: z.string().nullable().nullish(),
	listed: z.boolean().nullish(),
	error_group_key: z.string().nullable().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedIssueList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outIssue),
});
const inSeverityEnum = z.enum([
	'missing_data',
	'operational',
	'maintenance',
	'degraded_performance',
	'minor_outage',
	'outage',
]);
const inNullEnum = z.string();
const inStateEnum = z.enum([
	'unresolved',
	'investigating',
	'identified',
	'monitoring',
	'resolved',
	'ignored',
	'update',
]);
const inIncidentUpdateRequest = z.strictObject({
	message: z.string().max(2048).optional(),
	key: z.string().min(1).optional(),
	timestamp: z.string().optional(),
	state: inStateEnum.optional(),
	created_by: z.email().nullable().optional(),
});
const inIssueRequest = z.strictObject({
	name: z.string().min(1),
	severity: z.union([inSeverityEnum, inNullEnum]).nullable().optional(),
	state: inStateEnum.optional(),
	updates: z.array(inIncidentUpdateRequest).optional(),
	started: z.string().optional(),
	statuspages: z.array(z.string()).optional(),
	affected_components: z.array(z.string()).optional(),
	environment: z.string().optional(),
	assigned_to: z.email().nullable().optional(),
	reset_monitors: z.union([z.boolean(), z.array(z.string())]).optional(),
});
const outIssueUpdateResponse = z.object({
	key: z.string(),
	name: z.string(),
	severity: z.union([outSeverityEnum, outNullEnum]).nullable().nullish(),
	state: outStateEnum.nullish(),
	updates: z.array(outIncidentUpdate).nullish(),
	started: z.string().nullish(),
	ended: z.string().nullish(),
	duration: z.string().nullish(),
	statuspages: z.array(z.string()).nullish(),
	affected_components: z.array(z.string()).nullish(),
	monitors: z.string(),
	alerts: z.string().nullish(),
	environment: z.string().nullish(),
	created_by: z.json().nullable().nullish(),
	assigned_to: z.string().nullable().nullish(),
	listed: z.boolean().nullish(),
	error_group_key: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	reset_monitors: z.array(z.string()).nullish(),
});
const inIssueUpdateRequest = z.strictObject({
	name: z.string().min(1).optional(),
	severity: z.union([inSeverityEnum, inNullEnum]).nullable().optional(),
	state: inStateEnum.optional(),
	updates: z.array(inIncidentUpdateRequest).optional(),
	started: z.string().optional(),
	statuspages: z.array(z.string()).optional(),
	affected_components: z.array(z.string()).optional(),
	environment: z.string().optional(),
	assigned_to: z.email().nullable().optional(),
	reset_monitors: z.union([z.boolean(), z.array(z.string())]).optional(),
});
const outIssueBulkResponse = z.object({
	reset_monitors: z.record(z.string(), z.array(z.string())),
});
const inActionEnum = z.enum(['assign_to', 'change_state', 'delete']);
const inIssueBulkActionsRequest = z.strictObject({
	action: inActionEnum,
	issues: z.array(z.string()),
	state: inStateEnum.optional(),
	assign_to: z.email().nullable().optional(),
	reset_monitors: z.union([z.boolean(), z.array(z.string())]).optional(),
});
const outMaintenanceWindow = z.object({
	key: z.string(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	affects_all_monitors: z.boolean().nullish(),
	affects_statuspage_components: z.boolean().nullish(),
	environment: z.string().nullable().nullish(),
	statuspages: z.array(z.string()).nullish(),
	monitors: z.array(z.json()).nullish(),
	groups: z.array(z.json()).nullish(),
	all_affected_monitors: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedMaintenanceWindowList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outMaintenanceWindow),
});
const inMaintenanceWindowRequest = z.strictObject({
	name: z.string().min(1).max(128),
	description: z.string().nullable().optional(),
	start: z.string(),
	end: z.string(),
	affects_all_monitors: z.boolean().optional(),
	affects_statuspage_components: z.boolean().optional(),
	environment: z.string().nullable().optional(),
	statuspages: z.array(z.string()).optional(),
	monitors: z.array(z.json()).optional(),
	groups: z.array(z.json()).optional(),
});
const inPatchedMaintenanceWindowRequest = z.strictObject({
	name: z.string().min(1).max(128).optional(),
	description: z.string().nullable().optional(),
	start: z.string().optional(),
	end: z.string().optional(),
	affects_all_monitors: z.boolean().optional(),
	affects_statuspage_components: z.boolean().optional(),
	environment: z.string().nullable().optional(),
	statuspages: z.array(z.string()).optional(),
	monitors: z.array(z.json()).optional(),
	groups: z.array(z.json()).optional(),
});
const outEventEnum = z.string();
const outEvent = z.object({
	stamp: numeric.nullish(),
	event: outEventEnum.nullish(),
	metrics: z.record(z.string(), numeric).nullish(),
});
const outTypeEnum = z.string();
const outMonitor = z.object({
	created: z.string().nullish(),
	disabled: z.boolean().nullish(),
	failure_tolerance: numeric.nullable().nullish(),
	grace_seconds: numeric.nullable().nullish(),
	consecutive_alert_threshold: numeric.nullish(),
	group: z.string().nullable().nullish(),
	initialized: z.boolean().nullable().nullish(),
	key: z.string().nullable().nullish(),
	latest_event: outEvent.nullable().nullish(),
	latest_events: z.record(z.string(), outEvent).nullable().nullish(),
	latest_issue: z
		.object({ stamp: numeric.nullish(), state: z.string().nullish() })
		.nullable()
		.nullish(),
	metric_names: z.array(z.string()).nullable().nullish(),
	name: z.string().nullish(),
	next_expected_at: numeric.nullable().nullish(),
	passing: z.boolean().nullable().nullish(),
	paused: z.boolean().nullish(),
	platform: z.string().nullable().nullish(),
	realert_interval: z.string().nullable().nullish(),
	running: z.boolean().nullable().nullish(),
	schedules: z.array(z.string()).nullable().nullish(),
	schedule_tolerance: numeric.nullable().nullish(),
	tags: z.array(z.string()).nullable().nullish(),
	timezone: z.string().nullable().nullish(),
	type: outTypeEnum.nullish(),
	environments: z.array(z.string()).nullish(),
	deleted_environments: z.array(z.string()).nullish(),
	statuspages: z.array(z.string()).nullish(),
	site: z.string().nullable().nullish(),
	last_fired: z.string().nullable().nullish(),
	open_issue: z
		.object({
			key: z.string(),
			name: z.string().nullish(),
			started: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	open_issue_count: numeric.nullish(),
});
const outMonitorPage = z.object({
	monitors: z.array(outMonitor),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
	total_monitor_count: numeric.nullish(),
	version: z.string().nullish(),
});
// Refer to configured integrations rather than sending arbitrary callback URLs.
const integrationLabel = z
	.string()
	.trim()
	.min(1)
	.max(255)
	.refine((x) => !/[\\/:?#@]/.test(x));
const destinations = z.strictObject({
	emails: z.array(z.email()).optional(),
	phones: z.array(z.string().regex(/^\+[1-9]\d{6,14}$/)).optional(),
	webhooks: z.array(integrationLabel).optional(),
	slack: z
		.array(
			z.union([
				integrationLabel,
				z
					.string()
					.trim()
					.max(255)
					.regex(/^#[^\\/:?#@]+$/),
			]),
		)
		.optional(),
	pagerduty: z.array(integrationLabel).optional(),
	'datadog-on-call': z.array(integrationLabel).optional(),
	opsgenie: z.array(integrationLabel).optional(),
	jira: z.array(integrationLabel).optional(),
	victorops: z.array(integrationLabel).optional(),
	'microsoft-teams': z.array(integrationLabel).optional(),
	discord: z.array(integrationLabel).optional(),
	telegram: z.array(integrationLabel).optional(),
	gchat: z.array(integrationLabel).optional(),
	larksuite: z.array(integrationLabel).optional(),
});
const outNotificationList = z.object({
	key: z.string(),
	name: z.string(),
	created: z.string().nullish(),
	status: z.string().nullish(),
	monitors: numeric.nullish(),
	monitor_details: z.array(outMonitorRef).nullish(),
	notifications: z
		.object({
			...destinations.shape,
			// Some receivers are URLs with private tokens. Only expose reusable labels.
			webhooks: z
				.array(z.string())
				.transform((values) =>
					values.filter((value) => integrationLabel.safeParse(value).success),
				)
				.nullish(),
		})
		.nullish(),
	environments: z.array(z.string()).nullish(),
});
const inMonitorRequest = z.strictObject({
	failure_tolerance: z.number().int().nullable().optional(),
	grace_seconds: z.number().int().nullable().optional(),
	group: z.string().nullable().optional(),
	key: z.string().min(1),
	name: z.string(),
	notify: z.array(integrationLabel).optional(),
	schedules: z.array(z.string()).nullable().optional(),
	tags: z.array(z.string()).nullable().optional(),
	timezone: z.string().nullable().optional(),
	type: z.enum(['heartbeat', 'job']),
	environments: z.array(z.string()).optional(),
});
const outMonitorPauseResult = z.object({
	key: z.string(),
	paused: z.boolean().nullish(),
	paused_until: z.string().nullable().nullish(),
});
const outIntervalEnum = z.string();
const outChannelEnum = z.string();
const outReportSections = z.object({
	monitors: z.boolean().nullish(),
	sites: z.union([z.string(), z.array(z.string())]).nullish(),
	errors: z.union([z.string(), z.array(z.string())]).nullish(),
});
const outReportSubscription = z.object({
	key: z.string(),
	interval: outIntervalEnum.nullish(),
	time_of_day: z.string().nullish(),
	environment: z.string().nullish(),
	channel: outChannelEnum.nullish(),
	sections: outReportSections.nullish(),
	enabled: z.boolean().nullish(),
	owner: z.string().nullable().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outReportSubscriptionPage = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outReportSubscription),
});
const outSiteError = z.object({
	key: z.string(),
	ignored: z.boolean().nullish(),
	error_type: z.string().nullable().nullish(),
	filename: z.string().nullable().nullish(),
	lineno: numeric.nullable().nullish(),
	colno: numeric.nullable().nullish(),
	first_seen: z.string().nullable().nullish(),
	last_seen: z.string().nullable().nullish(),
	occurrences: numeric.nullish(),
	latest_event: z.string().nullish(),
	site: z.string().nullable().nullish(),
	environment: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedSiteErrorList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outSiteError),
});
const outSite = z.object({
	key: z.string(),
	name: z.string(),
	public_report_enabled: z.boolean().nullish(),
	webvitals_enabled: z.boolean().nullish(),
	errors_enabled: z.boolean().nullish(),
	filter_localhost: z.boolean().nullish(),
	filter_bots: z.boolean().nullish(),
	filter_browser_extensions: z.boolean().nullish(),
	exclude_internal_referrers: z.boolean().nullish(),
	origin_allowlist: z.string().nullable().nullish(),
	ip_denylist: z.string().nullable().nullish(),
	country_code_denylist: z.string().nullable().nullish(),
	path_denylist: z.string().nullable().nullish(),
	sampling: numeric.nullish(),
	error_app: z.string().nullable().nullish(),
	ingestion_enabled: z.boolean().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedSiteList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outSite),
});
const inSiteRequest = z.strictObject({
	name: z.string().min(1).max(100),
	public_report_enabled: z.boolean().optional(),
	webvitals_enabled: z.boolean().optional(),
	errors_enabled: z.boolean().optional(),
	filter_localhost: z.boolean().optional(),
	filter_bots: z.boolean().optional(),
	filter_browser_extensions: z.boolean().optional(),
	exclude_internal_referrers: z.boolean().optional(),
	origin_allowlist: z.string().nullable().optional(),
	ip_denylist: z.string().nullable().optional(),
	country_code_denylist: z.string().nullable().optional(),
	path_denylist: z.string().nullable().optional(),
	sampling: z.number().int().min(0).max(100).optional(),
	error_app: z.string().min(1).nullable().optional(),
});
const outStatusPageComponent = z.object({
	key: z.string(),
	position: z.string().nullish(),
	type: z.string(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	status: z.string().nullish(),
	uptime_history: z.string().nullish(),
	monitor: z.string().nullish(),
	group: z.string().nullish(),
	statuspage: z.string().nullish(),
	autopublish: z.boolean().nullish(),
	children: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedStatusPageComponentList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outStatusPageComponent),
});
const inStatusPageComponentRequest = z.strictObject({
	position: z.string().min(1).max(64).optional(),
	name: z.string().max(128).optional(),
	description: z.string().max(2048).nullable().optional(),
	monitor: z.string().optional(),
	group: z.string().optional(),
	statuspage: z.string().optional(),
	autopublish: z.boolean().optional(),
});
const outDefaultTimePeriodEnum = z.string();
const outAccessEnum = z.string();
const outStatusPage = z.object({
	key: z.string(),
	name: z.string(),
	logo_url: z.string().nullable().nullish(),
	website_url: z.string().nullable().nullish(),
	support_url: z.string().nullable().nullish(),
	allow_search_index: z.boolean().nullish(),
	enable_performance_metrics: z.boolean().nullish(),
	default_time_period: outDefaultTimePeriodEnum.nullish(),
	enable_dark_mode: z.boolean().nullish(),
	hosted_subdomain: z.string().nullish(),
	custom_domain: z.string().nullable().nullish(),
	access: outAccessEnum.nullish(),
	components: z.string().nullish(),
	components_count: z.string().nullish(),
	status: z.string().nullish(),
	environment: z.string().nullable().nullish(),
	badge_url_light: z.string().nullish(),
	badge_url_dark: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
});
const outPaginatedStatusPageList = z.object({
	page: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	total_count: numeric.nullish(),
	data: z.array(outStatusPage),
});
const inDefaultTimePeriodEnum = z.enum(['24h', '7d', '30d', '90d']);
const inAccessEnum = z.enum(['public', 'password']);
const inStatusPageRequest = z.strictObject({
	name: z.string().min(1).max(100),
	logo_url: httpsUrl.nullable().optional(),
	website_url: httpsUrl.nullable().optional(),
	support_url: httpsUrl.nullable().optional(),
	allow_search_index: z.boolean().optional(),
	enable_performance_metrics: z.boolean().optional(),
	default_time_period: inDefaultTimePeriodEnum.optional(),
	enable_dark_mode: z.boolean().optional(),
	hosted_subdomain: z.string().min(1).max(63),
	custom_domain: z.string().min(1).max(255).nullable().optional(),
	access: inAccessEnum.optional(),
	environment: z.string().nullable().optional(),
});
export const cronitorEndpointInputSchemas = {
	'groups.list': z.strictObject({
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).optional(),
		withStatus: z.boolean().optional(),
		env: z.string().optional(),
	}),
	'groups.get': z.strictObject({
		withStatus: z.boolean().optional(),
		env: z.string().optional(),
		key: pathId,
	}),
	'groups.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			monitors: z.array(z.string()).optional(),
			key: z.string().optional(),
		}),
	}),
	'groups.update': z.strictObject({
		key: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			monitors: z.array(z.string()).optional(),
		}),
	}),
	'groups.remove': z.strictObject({ key: pathId }),
	'environments.list': z.strictObject({
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).optional(),
	}),
	'environments.get': z.strictObject({ key: pathId }),
	'environments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			with_alerts: z.boolean().optional(),
			key: z.string(),
		}),
	}),
	'environments.update': z.strictObject({
		key: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			with_alerts: z.boolean().optional(),
		}),
	}),
	'environments.remove': z.strictObject({ key: pathId }),
	'notifications.list': z.strictObject({
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).optional(),
	}),
	'notifications.get': z.strictObject({ key: pathId }),
	'notifications.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			environments: z.array(z.string()).optional(),
			notifications: destinations,
			key: z.string().optional(),
		}),
	}),
	'notifications.update': z.strictObject({
		key: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			environments: z.array(z.string()).optional(),
			notifications: destinations.optional(),
		}),
	}),
	'notifications.remove': z.strictObject({ key: pathId }),
	'metrics.series': z.strictObject({
		monitor: z.array(z.string()).optional(),
		group: z.array(z.string()).optional(),
		tag: z.array(z.string()).optional(),
		type: z.array(z.string()).optional(),
		time: z.string().optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		env: z.string().optional(),
		region: z.array(z.string()).optional(),
		field: z.array(z.string()).optional(),
		withNulls: z.boolean().optional(),
		metricNames: z.boolean().optional(),
		metric: z.string().optional(),
	}),
	'metrics.aggregates': z.strictObject({
		monitor: z.array(z.string()).optional(),
		group: z.array(z.string()).optional(),
		tag: z.array(z.string()).optional(),
		type: z.array(z.string()).optional(),
		time: z.string().optional(),
		start: z.number().int().optional(),
		end: z.number().int().optional(),
		env: z.string().optional(),
		region: z.array(z.string()).optional(),
		field: z.array(z.string()).optional(),
	}),
	'integrations.list': z.strictObject({
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).optional(),
		service: z.string().optional(),
		label: z.string().optional(),
	}),
	'integrations.services': z.strictObject({}),
	'errorApps.list': z.strictObject({
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'errorApps.get': z.strictObject({ key: pathId }),
	'errors.list': z.strictObject({
		alerted: z.boolean().optional(),
		app: z.string().optional(),
		end: z.string().optional(),
		env: z.string().optional(),
		level: z.string().optional(),
		orderBy: z
			.enum([
				'-event_count',
				'-first_seen',
				'-last_seen',
				'event_count',
				'first_seen',
				'last_seen',
			])
			.optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		q: z.string().optional(),
		start: z.string().optional(),
		status: z.enum(['ignored', 'open', 'resolved']).optional(),
	}),
	'errors.get': z.strictObject({ env: z.string().optional(), key: pathId }),
	'errors.update': z.strictObject({
		key: pathId,
		body: inPatchedErrorGroupUpdateRequest,
	}),
	'issues.list': z.strictObject({
		check: z.array(z.string()).optional(),
		component: z.array(z.string()).optional(),
		env: z.string().optional(),
		group: z.array(z.string()).optional(),
		heartbeat: z.array(z.string()).optional(),
		job: z.array(z.string()).optional(),
		orderBy: z
			.enum(['-relevance', '-started', 'relevance', 'started'])
			.optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		search: z.string().optional(),
		severity: z
			.array(
				z
					.enum([
						'degraded_performance',
						'maintenance',
						'minor_outage',
						'missing_data',
						'operational',
						'outage',
					])
					.nullable(),
			)
			.optional(),
		site: z.array(z.string()).optional(),
		state: z
			.array(
				z.enum([
					'identified',
					'ignored',
					'investigating',
					'monitoring',
					'resolved',
					'unresolved',
					'unresolved',
					'update',
				]),
			)
			.optional(),
		statuspage: z.string().optional(),
		tag: z.array(z.string()).optional(),
		time: z.string().optional(),
		type: z.array(z.string()).optional(),
		withAlertDetails: z.boolean().optional(),
		withComponentDetails: z.boolean().optional(),
		withEnvironmentDetails: z.boolean().optional(),
		withMonitorDetails: z.boolean().optional(),
		withStatusPageDetails: z.boolean().optional(),
		withSummary: z.boolean().optional(),
	}),
	'issues.create': z.strictObject({
		withAlertDetails: z.boolean().optional(),
		withComponentDetails: z.boolean().optional(),
		withEnvironmentDetails: z.boolean().optional(),
		withMonitorDetails: z.boolean().optional(),
		withStatusPageDetails: z.boolean().optional(),
		body: inIssueRequest,
	}),
	'issues.get': z.strictObject({
		key: pathId,
		withAlertDetails: z.boolean().optional(),
		withComponentDetails: z.boolean().optional(),
		withEnvironmentDetails: z.boolean().optional(),
		withMonitorDetails: z.boolean().optional(),
		withStatusPageDetails: z.boolean().optional(),
	}),
	'issues.replace': z.strictObject({
		key: pathId,
		withAlertDetails: z.boolean().optional(),
		withComponentDetails: z.boolean().optional(),
		withEnvironmentDetails: z.boolean().optional(),
		withMonitorDetails: z.boolean().optional(),
		withStatusPageDetails: z.boolean().optional(),
		body: inIssueUpdateRequest,
	}),
	'issues.remove': z.strictObject({ key: pathId }),
	'issues.bulk': z.strictObject({ body: inIssueBulkActionsRequest }),
	'maintenance.list': z.strictObject({
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'maintenance.create': z.strictObject({ body: inMaintenanceWindowRequest }),
	'maintenance.get': z.strictObject({ key: pathId }),
	'maintenance.update': z.strictObject({
		key: pathId,
		body: inPatchedMaintenanceWindowRequest,
	}),
	'maintenance.remove': z.strictObject({ key: pathId }),
	'monitors.list': z.strictObject({
		env: z.string().optional(),
		group: z.string().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		search: z.string().optional(),
		site: z.string().optional(),
		sort: z.enum(['-created', '-name', 'created', 'name']).optional(),
		state: z
			.array(z.enum(['failing', 'passing', 'paused', 'running']))
			.optional(),
		tag: z.array(z.string()).optional(),
		type: z
			.array(z.enum(['check', 'error', 'heartbeat', 'job', 'site']))
			.optional(),
		withStatus: z.boolean().optional(),
	}),
	'monitors.create': z.strictObject({ body: inMonitorRequest }),
	'monitors.get': z.strictObject({
		code: pathId,
		env: z.string().optional(),
		withEvents: z.boolean().optional(),
		withInvocations: z.boolean().optional(),
		withStatus: z.boolean().optional(),
	}),
	'monitors.remove': z.strictObject({ code: pathId }),
	'monitors.pause': z.strictObject({ code: pathId }),
	'monitors.pauseFor': z.strictObject({
		code: pathId,
		hours: z.string().regex(/^\d+$/),
	}),
	'reports.list': z.strictObject({
		channel: z.enum(['email', 'slack']).optional(),
		enabled: z.boolean().optional(),
		env: z.string().optional(),
		interval: z.enum(['daily', 'monthly', 'weekly']).optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'reports.get': z.strictObject({ key: pathId }),
	'siteErrors.list': z.strictObject({
		env: z.string().optional(),
		environment: z.number().int().optional(),
		ignored: z.boolean().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		site: z.string().optional(),
	}),
	'siteErrors.get': z.strictObject({ key: pathId }),
	'sites.list': z.strictObject({
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'sites.create': z.strictObject({ body: inSiteRequest }),
	'sites.get': z.strictObject({ key: pathId }),
	'sites.replace': z.strictObject({ key: pathId, body: inSiteRequest }),
	'sites.remove': z.strictObject({ key: pathId }),
	'components.list': z.strictObject({
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		statuspage: z.string().optional(),
	}),
	'components.create': z.strictObject({ body: inStatusPageComponentRequest }),
	'components.get': z.strictObject({ key: pathId }),
	'components.replace': z.strictObject({
		key: pathId,
		body: inStatusPageComponentRequest,
	}),
	'components.remove': z.strictObject({ key: pathId }),
	'statusPages.list': z.strictObject({
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'statusPages.create': z.strictObject({ body: inStatusPageRequest }),
	'statusPages.get': z.strictObject({ key: pathId }),
	'statusPages.replace': z.strictObject({
		key: pathId,
		body: inStatusPageRequest,
	}),
	'statusPages.remove': z.strictObject({ key: pathId }),
	'groups.pause': z.strictObject({ key: pathId }),
	'groups.pauseFor': z.strictObject({
		key: pathId,
		hours: z.string().regex(/^\d+$/),
	}),
};
export const cronitorEndpointOutputSchemas = {
	'groups.list': z.object({
		groups: z.array(outGroup),
		page: numeric.nullish(),
		page_size: numeric.nullish(),
		count: numeric,
	}),
	'groups.get': outGroup,
	'groups.create': outGroup,
	'groups.update': outGroup,
	'groups.remove': z.null(),
	'environments.list': z.object({
		environments: z.array(outEnvironment).nullish(),
		page: numeric.nullish(),
		page_size: numeric.nullish(),
		count: numeric,
	}),
	'environments.get': outEnvironment,
	'environments.create': outEnvironment,
	'environments.update': outEnvironment,
	'environments.remove': z.null(),
	'notifications.list': z.object({
		templates: z.array(outNotificationList).nullish(),
		page: numeric.nullish(),
		page_size: numeric.nullish(),
		total_template_count: numeric.nullish(),
	}),
	'notifications.get': outNotificationList,
	'notifications.create': outNotificationList,
	'notifications.update': outNotificationList,
	'notifications.remove': z.null(),
	'metrics.series': z.union([
		z.object({
			monitors: z.record(
				z.string(),
				z.record(z.string(), z.array(z.record(z.string(), numeric.nullable()))),
			),
		}),
		z.object({
			metric_names: z.record(
				z.string(),
				z.record(z.string(), z.array(z.string())),
			),
		}),
	]),
	'metrics.aggregates': z.object({
		monitors: z.record(
			z.string(),
			z.record(z.string(), z.record(z.string(), numeric.nullable())),
		),
	}),
	'integrations.list': z.object({
		integrations: z
			.array(
				z.object({
					id: z.string().nullish(),
					service: z.string(),
					service_name: z.string().nullish(),
					method: z.string().nullish(),
					name: z.string().nullish(),
					label: z.string(),
					identifier: z.string().nullish(),
					created: z.string().nullish(),
					available: z.boolean().nullish(),
					signing_enabled: z.boolean().nullish(),
				}),
			)
			.nullish(),
		page: numeric.nullish(),
		page_size: numeric.nullish(),
		total_integration_count: numeric.nullish(),
	}),
	'integrations.services': z.object({
		services: z.array(
			z.object({
				service: z.string(),
				service_name: z.string().nullish(),
				available: z.boolean().nullish(),
				method: z.string(),
				type: z.string().nullish(),
			}),
		),
	}),
	'errorApps.list': outErrorAppPage,
	'errorApps.get': outErrorAppDetail,
	'errors.list': outErrorGroupPage,
	'errors.get': outErrorGroupDetail,
	'errors.update': outErrorGroup,
	'issues.list': outPaginatedIssueList,
	'issues.create': outIssue,
	'issues.get': outIssue,
	'issues.replace': outIssueUpdateResponse,
	'issues.remove': z.null(),
	'issues.bulk': outIssueBulkResponse,
	'maintenance.list': outPaginatedMaintenanceWindowList,
	'maintenance.create': outMaintenanceWindow,
	'maintenance.get': outMaintenanceWindow,
	'maintenance.update': outMaintenanceWindow,
	'maintenance.remove': z.null(),
	'monitors.list': outMonitorPage,
	'monitors.create': outMonitor,
	'monitors.get': outMonitor,
	'monitors.remove': z.null(),
	'monitors.pause': outMonitorPauseResult,
	'monitors.pauseFor': outMonitorPauseResult,
	'reports.list': outReportSubscriptionPage,
	'reports.get': outReportSubscription,
	'siteErrors.list': outPaginatedSiteErrorList,
	'siteErrors.get': outSiteError,
	'sites.list': outPaginatedSiteList,
	'sites.create': outSite,
	'sites.get': outSite,
	'sites.replace': outSite,
	'sites.remove': z.null(),
	'components.list': outPaginatedStatusPageComponentList,
	'components.create': outStatusPageComponent,
	'components.get': outStatusPageComponent,
	'components.replace': outStatusPageComponent,
	'components.remove': z.null(),
	'statusPages.list': outPaginatedStatusPageList,
	'statusPages.create': outStatusPage,
	'statusPages.get': outStatusPage,
	'statusPages.replace': outStatusPage,
	'statusPages.remove': z.null(),
	'groups.pause': outGroup,
	'groups.pauseFor': outGroup,
};
