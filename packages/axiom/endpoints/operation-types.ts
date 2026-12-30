// Generated from Axiom's OpenAPI spec (https://github.com/axiomhq/docs/tree/e0677e6bd129c1955780396886daf1a0be5ceb98/content/docs/(api-reference)/restapi/versions,
// fetched 2026-12-08); axiom-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type AxiomJsonValue =
	| null
	| boolean
	| number
	| string
	| AxiomJsonValue[]
	| { [key: string]: AxiomJsonValue | undefined };

export const AXIOM_OPERATION_IDS = [
	'annotations.create',
	'annotations.delete',
	'annotations.get',
	'annotations.list',
	'annotations.update',
	'dashboards.charts.update',
	'dashboards.create',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.list',
	'dashboards.update',
	'datasets.create',
	'datasets.delete',
	'datasets.fields.delete',
	'datasets.fields.deleteMany',
	'datasets.fields.get',
	'datasets.fields.list',
	'datasets.fields.update',
	'datasets.get',
	'datasets.ingest',
	'datasets.list',
	'datasets.mapFields.create',
	'datasets.mapFields.delete',
	'datasets.mapFields.list',
	'datasets.mapFields.replace',
	'datasets.trim',
	'datasets.update',
	'datasets.vacuum',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'labels.assignments.list',
	'labels.assignments.replace',
	'labels.create',
	'labels.delete',
	'labels.get',
	'labels.list',
	'labels.update',
	'metrics.list',
	'metrics.search',
	'metrics.tags.list',
	'metrics.tags.listForMetric',
	'metrics.tags.listValues',
	'metrics.tags.listValuesForMetric',
	'monitors.create',
	'monitors.delete',
	'monitors.get',
	'monitors.history.list',
	'monitors.list',
	'monitors.update',
	'notifiers.create',
	'notifiers.delete',
	'notifiers.get',
	'notifiers.list',
	'notifiers.update',
	'orgs.create',
	'orgs.get',
	'orgs.list',
	'orgs.update',
	'query.runApl',
	'query.runMpl',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'starredQueries.create',
	'starredQueries.delete',
	'starredQueries.get',
	'starredQueries.list',
	'starredQueries.update',
	'tokens.create',
	'tokens.delete',
	'tokens.get',
	'tokens.list',
	'tokens.regenerate',
	'users.create',
	'users.delete',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.updateCurrent',
	'users.updateRole',
	'views.create',
	'views.delete',
	'views.get',
	'views.list',
	'views.update',
	'virtualFields.create',
	'virtualFields.delete',
	'virtualFields.get',
	'virtualFields.list',
	'virtualFields.update',
] as const;

export type AxiomOperationId = (typeof AXIOM_OPERATION_IDS)[number];

export type AxiomAPLRequestWithOptionsInput = {
	apl: string;
	cursor?: string;
	defaultLimit?: number;
	defaultOrder?: Array<AxiomAPLRequestWithOptionsDefaultOrderInput>;
	endTime?: string;
	includeCursor?: boolean;
	includeCursorField?: boolean;
	libraries?: Array<string>;
	queryOptions?: AxiomQueryOptionsInput;
	startTime?: string;
	variables?: Record<string, AxiomJsonValue>;
};

export type AxiomAPLRequestWithOptionsDefaultOrderInput = {
	desc?: boolean;
	field?: string;
};

export type AxiomAdvancedColumnSettingInput = {
	name: string;
	width?: number;
};

/** Amp Orb webhook. The receiving plugin must accept {"text": "<monitor summary>"}. */
export type AxiomAmpConfigInput = {
	/** Secret HTTPS URL from the Amp plugin createWebhook registration. Returned encrypted on reads; submit it unchanged to retain it on updates. */
	webhookUrl: string;
};

export type AxiomAplStringInput = string;

export type AxiomBarVisualizationInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'bar';
	bindings: AxiomBarVisualizationBindingsInput;
	settings: AxiomVisualizeBarSettingsInput;
};

export type AxiomBarVisualizationBindingsInput = {
	category: AxiomVisualizeCategoricalColumnRefInput;
	value: AxiomVisualizeNumericColumnRefInput;
	series?: AxiomVisualizeCategoricalColumnRefInput;
};

export type AxiomBooleanStringInput = 'true' | 'false' | '';

export type AxiomChartInput =
	| AxiomTimeSeriesChartInput
	| AxiomHeatmapChartInput
	| AxiomLogStreamChartInput
	| AxiomPieChartInput
	| AxiomScatterChartInput
	| AxiomTableChartInput
	| AxiomTopKChartInput
	| AxiomStatisticChartInput
	| AxiomGaugeChartInput
	| AxiomNoteChartInput
	| AxiomMonitorListChartInput
	| AxiomSmartFilterChartInput
	| AxiomSpacerChartInput
	| AxiomVisualizeChartInput;

export type AxiomChartIdInput = string;

/** Published ChatGPT Workspace Agent API channel. Axiom sends {"input": "<monitor summary>"}. */
export type AxiomChatGPTWorkspaceAgentConfigInput = {
	/** ChatGPT access token with the Workspace Agents scope */
	token: string;
	/** API channel trigger ID beginning with agtch_ */
	triggerId: string;
};

/** Claude Code routine. Axiom sends a fixed text body when the monitor fires. */
export type AxiomClaudeCodeConfigInput = {
	/** Routine ID from a Claude Code API trigger */
	routineId: string;
	/** Bearer token for the routine */
	token: string;
};

export type AxiomColumnSettingInput = string | AxiomAdvancedColumnSettingInput;

export type AxiomCreateAPITokenInput = {
	datasetCapabilities?: AxiomDatasetCapabilitiesInput;
	/** Description of the token */
	description?: string;
	/** Expiration date of the token (ISO 8601 format) */
	expiresAt?: string | null;
	/** Name of the token */
	name: string;
	orgCapabilities?: AxiomOrgCapabilitiesInput;
	viewCapabilities?: AxiomViewCapabilitiesInput;
};

export type AxiomCssColorInput = string;

/** Cursor automation webhook. Axiom sends a fixed context body when the monitor fires. */
export type AxiomCursorConfigInput = {
	/** Bearer token for the automation webhook */
	token: string;
	/** Automation webhook URL from a Cursor automation */
	webhookUrl: string;
};

/** Configuration for custom webhook notifications with flexible headers and body template. Supports variable substitution in the body template using {{.Variable}} syntax. */
export type AxiomCustomNotifierConfigInput = {
	/** Template for the webhook body, supports variable substitution */
	body: string;
	/** HTTP headers to include in the request */
	headers?: { [key: string]: string };
	/** Sensitive HTTP headers (tokens, keys) that should be masked in logs */
	secretHeaders?: { [key: string]: string };
	/** Custom webhook endpoint URL */
	url: string;
};

export type AxiomDashboardInput = {
	name: string;
	owner: AxiomOwnerInput;
	description?: string;
	charts: Array<AxiomChartInput>;
	layout: Array<AxiomLayoutItemInput>;
	sections?: Array<AxiomSectionInput>;
	refreshTime: 0 | 15 | 60 | 300;
	schemaVersion: AxiomSchemaVersionInput;
	/** Relative time comparison offset. Compares the current time window against a previous period offset by this duration. Mutually exclusive with `againstTimestamp` — setting one clears the other. Use an empty string or omit to disable comparison. */
	against?:
		| ''
		| '-1h'
		| '-3h'
		| '-6h'
		| '-12h'
		| '-1d'
		| '-3d'
		| '-7d'
		| '-1w'
		| '-2w'
		| '-3w'
		| '-30d'
		| '-60d'
		| '-90d';
	/** Absolute or relative timestamp to compare against. Mutually exclusive with `against` — setting one clears the other. Accepts ISO 8601, `now-{duration}` (e.g. `now-1h`), or epoch milliseconds as a string. */
	againstTimestamp?: AxiomDatetimeStringInput;
	timeWindowStart: AxiomTimeWindowStartInput;
	timeWindowEnd: AxiomTimeWindowEndInput;
	uid?: AxiomDashboardUIDInput;
};

export type AxiomDashboardChartPatchDocumentInput = Record<
	string,
	AxiomJsonValue
>;

export type AxiomDashboardDocumentInput = AxiomDashboardInput;

/** Optional dashboard UID. Must contain only letters, numbers, underscores, or hyphens, with length 1-128 when provided. */
export type AxiomDashboardUIDInput = string;

export type AxiomDatasetStreamSettingsInput = {
	fontSize?: string;
	highlightSeverity?: boolean;
	showRaw?: boolean;
	showEvent?: boolean;
	showTimestamp?: boolean;
	wrapLines?: boolean;
	hideNulls?: boolean;
	fitColumns?: boolean;
};

/** A datetime value. Accepts ISO 8601 (e.g. `2024-01-02T00:00:00.000Z`), relative time using `now-{duration}` where duration is a number followed by `s` (seconds), `m` (minutes), `h` (hours), `d` (days), or `w` (weeks) (e.g. `now-1h`, `now-7d`), a Unix epoch millisecond timestamp as a string (e.g.… */
export type AxiomDatetimeStringInput = string;

/** Configuration for Discord notifications using bot token */
export type AxiomDiscordConfigInput = {
	/** Discord channel ID to send notifications */
	discordChannel?: string;
	/** Discord bot token for authentication */
	discordToken?: string;
	messageTemplate?: AxiomMessageTemplateInput;
};

/** Configuration for Discord notifications using webhooks */
export type AxiomDiscordWebhookConfigInput = {
	/** Discord webhook URL */
	discordWebhookUrl?: string;
	messageTemplate?: AxiomMessageTemplateInput;
};

export type AxiomEdgeQueryOptionsInput = {
	against?: string;
	againstStart?: string;
	againstTimestamp?: string;
	aggChartOpts?: string;
	caseSensitive?: string;
	containsTimeFilter?: string;
	datasets?: string;
	displayNull?: string;
	editorContent?: string;
	endColumn?: string;
	endLineNumber?: string;
	endTime?: string;
	integrationsFilter?: string;
	nanosecondPrecision?: string;
	openIntervals?: string;
	overlayCharts?: string;
	queryObject?: string;
	quickRange?: string;
	resolution?: string;
	resultsHistogram?: string;
	selection?: string;
	shownColumns?: string;
	startColumn?: string;
	startLineNumber?: string;
	startTime?: string;
	timeSeriesVariant?: string;
	timeSeriesView?: string;
};

/** Configuration for email notifications */
export type AxiomEmailConfigInput = {
	/** List of email addresses to receive notifications */
	emails?: Array<string>;
	messageTemplate?: AxiomMessageTemplateInput;
};

export type AxiomFrequencyBarVisualizationInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'frequencyBar';
	bindings: AxiomFrequencyBarVisualizationBindingsInput;
	settings: AxiomFrequencyBarVisualizationSettingsInput;
};

export type AxiomFrequencyBarVisualizationBindingsInput = {
	category: AxiomVisualizeCategoricalColumnRefInput;
};

export type AxiomFrequencyBarVisualizationSettingsInput = {
	categoryLimit: AxiomVisualizeCategoryLimitInput;
	colors?: AxiomVisualizeColorSettingsInput;
	yAxis?: AxiomVisualizeAxisSettingsInput;
};

export type AxiomGaugeChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Gauge';
	name?: string;
	query: AxiomSimpleChartQueryInput;
	segments: Array<AxiomGaugeChartSegmentInput>;
	colorScale?: 'green-to-red' | 'red-to-green';
	showRing?: boolean;
	labelMode?: 'none' | 'boundaries' | 'intervals';
	showSparkline?: boolean;
	scaleToTimeRange?: boolean;
	scaleBaseDurationMs?: number;
	customUnits?: string;
};

export type AxiomGaugeChartSegmentInput = {
	from: number;
	to: number;
};

export type AxiomHeatmapChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Heatmap';
	name?: string;
	query: AxiomHeatmapChartQueryInput;
	colorScheme?:
		| 'Blue'
		| 'Orange'
		| 'Red'
		| 'Purple'
		| 'Teal'
		| 'Yellow'
		| 'Green'
		| 'Pink'
		| 'Grey'
		| 'Brown';
};

export type AxiomHeatmapChartQueryInput =
	| AxiomHeatmapNonMetricsAplQueryInput
	| AxiomHeatmapNativeMplQueryInput;

export type AxiomHeatmapNativeMplQueryInput = {
	mpl: AxiomMplStringInput;
	queryOptions?: AxiomHeatmapQueryOptionsInput;
};

export type AxiomHeatmapNonMetricsAplQueryInput = {
	apl: AxiomAplStringInput;
	queryOptions?: AxiomHeatmapQueryOptionsInput;
};

export type AxiomHeatmapQueryOptionsInput = {
	timeSeriesView?: 'charts' | 'resultsTable' | 'charts|resultsTable' | '';
};

export type AxiomHistogramVisualizationInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'histogram';
	bindings: AxiomHistogramVisualizationBindingsInput;
	settings: AxiomHistogramVisualizationSettingsInput;
};

export type AxiomHistogramVisualizationBindingsInput = {
	value: AxiomVisualizeNumericColumnRefInput;
};

export type AxiomHistogramVisualizationSettingsInput = {
	binCount: AxiomVisualizeBinCountInput;
	colors?: AxiomVisualizeColorSettingsInput;
	yAxis?: AxiomVisualizeAxisSettingsInput;
};

export type AxiomHorizontalBarVisualizationInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'horizontalBar';
	bindings: AxiomHorizontalBarVisualizationBindingsInput;
	settings: AxiomVisualizeBarSettingsInput;
};

export type AxiomHorizontalBarVisualizationBindingsInput = {
	category: AxiomVisualizeCategoricalColumnRefInput;
	value: AxiomVisualizeNumericColumnRefInput;
	series?: AxiomVisualizeCategoricalColumnRefInput;
};

/** Configuration for Jira Service Management Ops alerts using an API integration */
export type AxiomJiraServiceManagementConfigInput = {
	/** API key of the Jira Service Management API integration */
	apiKey: string;
};

/** A resource that supports organization labels. Single-identifier targets use id; frontend-generated integration dashboards use templateId and dataset. */
export type AxiomLabelAssignmentTargetInput = {
	/** Required only for frontend-generated integration dashboards and rejected for other target types. Use the current dataset name. Assignments use the underlying dataset instance, so permanent deletion and recreation do not restore old labels. */
	dataset?: string;
	/** Public identifier for the resource. Use the dashboard UID for a dashboard, the dataset name for a dataset, and the ID returned by the monitor, notifier, or backend-provided integration dashboard APIs. */
	id?: string;
	/** Stable frontend-owned template key for a frontend-generated integration dashboard, such as k8s.stats. Requires dataset and rejects id. Whitespace and control characters are rejected. */
	templateId?: string;
	type:
		| 'dashboard'
		| 'integration_dashboard'
		| 'dataset'
		| 'monitor'
		| 'notifier';
};

export type AxiomLabelColorInput = {
	name:
		| 'red'
		| 'coral'
		| 'orange'
		| 'amber'
		| 'yellow'
		| 'lime'
		| 'green'
		| 'teal'
		| 'blue'
		| 'iris'
		| 'purple'
		| 'pink';
	type: 'palette';
};

export type AxiomLabelIDInput = string;

export type AxiomLayoutItemInput = {
	i: AxiomChartIdInput;
	x: number;
	y: number | null;
	w: number;
	h: number;
	minW?: number;
	minH?: number;
	maxW?: number;
	maxH?: number;
	static?: boolean;
};

export type AxiomLogStreamChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'LogStream';
	name?: string;
	query: AxiomSimpleChartQueryInput;
	tableSettings?: AxiomTableSettingsInput;
};

export type AxiomLogoUrlInput = string;

/** A list of map field names */
export type AxiomMapFieldsInput = Array<string>;

/** Go templates that replace the title and body of the notifier's default message. An empty field keeps the default. Variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}} and {{.MatchedEvent}}. If a template fails when a notification… */
export type AxiomMessageTemplateInput = {
	/** Template for the message body */
	body?: string;
	/** Template for the message title */
	title?: string;
};

/** Configuration for Microsoft Teams notifications */
export type AxiomMicrosoftTeamsConfigInput = {
	messageTemplate?: AxiomMessageTemplateInput;
	/** Microsoft Teams webhook URL */
	microsoftTeamsUrl?: string;
};

export type AxiomMonitorListChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'MonitorList';
	name?: string;
	selectedMonitors: Array<string>;
	columns: AxiomMonitorListColumnsInput;
};

export type AxiomMonitorListColumnsInput = {
	status: boolean;
	history: boolean;
	dataset: boolean;
	type: boolean;
	notifiers: boolean;
};

export type AxiomMplStringInput = string;

export type AxiomNoteChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Note';
	text: string;
	variant?: '' | 'default' | 'plain' | null;
};

/** Configuration options for different notification channels. Only one channel should be configured per notifier. */
export type AxiomNotifierPropertiesInput = {
	amp?: AxiomAmpConfigInput;
	chatgptWorkspaceAgent?: AxiomChatGPTWorkspaceAgentConfigInput;
	claudeCode?: AxiomClaudeCodeConfigInput;
	cursor?: AxiomCursorConfigInput;
	customWebhook?: AxiomCustomNotifierConfigInput;
	discord?: AxiomDiscordConfigInput;
	discordWebhook?: AxiomDiscordWebhookConfigInput;
	email?: AxiomEmailConfigInput;
	jiraServiceManagement?: AxiomJiraServiceManagementConfigInput;
	microsoftTeams?: AxiomMicrosoftTeamsConfigInput;
	opsgenie?: AxiomOpsGenieConfigInput;
	pagerduty?: AxiomPagerDutyConfigInput;
	slack?: AxiomSlackConfigInput;
	webhook?: AxiomWebhookConfigInput;
};

/** Configuration for OpsGenie integration */
export type AxiomOpsGenieConfigInput = {
	/** OpsGenie API key for authentication */
	apiKey?: string;
	/** Whether to use EU region endpoints */
	isEU?: boolean;
};

/** User ID of the dashboard owner. Use `X-AXIOM-EVERYONE` to make the dashboard accessible to all users in the organization. */
export type AxiomOwnerInput = string;

/** Configuration for PagerDuty integration */
export type AxiomPagerDutyConfigInput = {
	/** PagerDuty integration key for routing alerts */
	routingKey?: string;
	/** PagerDuty API token for additional functionality */
	token?: string;
};

export type AxiomPieChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Pie';
	name?: string;
	query: AxiomSimpleChartQueryInput;
};

export type AxiomQueryOptionsInput = {
	disableCache?: boolean;
	disableStats?: boolean;
	disableTrace?: boolean;
	maxDataPoints?: number;
	maxSeries?: number;
	noAggregation?: boolean;
	noFill?: boolean;
	noInterpolation?: boolean;
	priority?: 'low' | 'medium' | 'high';
	resolution?: string;
	/** Controls how empty intervals are rendered in time series charts. `auto` infers from the query, `null` leaves gaps, `span` connects adjacent points, `zero` fills with zero. */
	displayNull?: 'auto' | 'null' | 'span' | 'zero' | '';
	/** When enabled, charts are overlaid on a single chart instead of stacked separately. */
	overlayCharts?: AxiomBooleanStringInput;
	shownColumns?: string;
	timeSeriesVariant?: 'area' | 'bars' | 'line' | 'lines' | '';
	timeSeriesView?: 'charts' | 'resultsTable' | 'charts|resultsTable' | '';
};

export type AxiomScatterChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Scatter';
	name?: string;
	query: AxiomSimpleChartQueryInput;
};

export type AxiomScatterVisualizationInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'scatter';
	bindings: AxiomScatterVisualizationBindingsInput;
	settings: AxiomScatterVisualizationSettingsInput;
};

export type AxiomScatterVisualizationBindingsInput = {
	x: AxiomVisualizeAxisColumnRefInput;
	y: AxiomVisualizeNumericColumnRefInput;
	series?: AxiomVisualizeCategoricalColumnRefInput;
};

export type AxiomScatterVisualizationSettingsInput = {
	colors?: AxiomVisualizeColorSettingsInput;
	xAxis?: AxiomVisualizeAxisSettingsInput;
	yAxis?: AxiomVisualizeAxisSettingsInput;
	legend?: AxiomVisualizeLegendSettingsInput;
};

export type AxiomSchemaVersionInput = 2;

export type AxiomSectionInput = {
	id: AxiomSectionIdInput;
	title: string;
	defaultCollapsed?: boolean;
};

export type AxiomSectionIdInput = string;

export type AxiomSimpleChartQueryInput =
	| AxiomSimpleNonMetricsAplQueryInput
	| AxiomSimpleNativeMplQueryInput;

export type AxiomSimpleNativeMplQueryInput = {
	mpl: AxiomMplStringInput;
};

export type AxiomSimpleNonMetricsAplQueryInput = {
	apl: AxiomAplStringInput;
};

/** Configuration for Slack notifications using incoming webhooks */
export type AxiomSlackConfigInput = {
	messageTemplate?: AxiomMessageTemplateInput;
	/** Slack incoming webhook URL */
	slackUrl?: string;
};

export type AxiomSmartFilterActiveInput = boolean;

export type AxiomSmartFilterAplQueryInput = {
	/** APL query that returns the list of options for the filter dropdown. The result must contain a `key` column and a `value` column — Axiom interprets each row as a `{ key, value }` pair for an option. Use `distinct` to collapse the source field to unique values, then `project` to expose the `key`… */
	apl: string;
};

export type AxiomSmartFilterChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'SmartFilter';
	name?: string;
	filters: Array<AxiomSmartFilterConfigInput>;
	logo?: AxiomLogoUrlInput;
	logoDark?: AxiomLogoUrlInput;
};

export type AxiomSmartFilterConfigInput =
	| AxiomSmartFilterSearchInput
	| AxiomSmartFilterSelectInput;

export type AxiomSmartFilterIdInput = string;

export type AxiomSmartFilterNameInput = string;

export type AxiomSmartFilterNativeMplQueryInput = {
	/** MPL query that returns the list of options for the filter dropdown. The query must group by exactly one tag — Axiom uses each distinct value of that tag as both the key and the value of an option. Use `align using last` to simplify the query. Example: ``` dataset:metric | align using last |… */
	mpl: string;
};

export type AxiomSmartFilterOptionInput = {
	key: string;
	value: string;
	default?: boolean;
	unset?: boolean;
};

export type AxiomSmartFilterOptionsInput =
	| Array<AxiomSmartFilterOptionInput>
	| never
	| null
	| '';

export type AxiomSmartFilterQueryInput =
	| AxiomSmartFilterAplQueryInput
	| AxiomSmartFilterNativeMplQueryInput;

export type AxiomSmartFilterSearchInput = {
	id: AxiomSmartFilterIdInput;
	name: AxiomSmartFilterNameInput;
	active?: AxiomSmartFilterActiveInput;
	type: 'search';
};

export type AxiomSmartFilterSelectInput =
	| AxiomSmartFilterSelectListInput
	| AxiomSmartFilterSelectQueryInput;

export type AxiomSmartFilterSelectListInput = {
	id: AxiomSmartFilterIdInput;
	name: AxiomSmartFilterNameInput;
	active?: AxiomSmartFilterActiveInput;
	options?: AxiomSmartFilterOptionsInput;
	type: 'select';
	selectType: 'list';
};

export type AxiomSmartFilterSelectQueryInput = {
	id: AxiomSmartFilterIdInput;
	name: AxiomSmartFilterNameInput;
	active?: AxiomSmartFilterActiveInput;
	/** Pre-defined options merged with the dynamic options returned by `query` at runtime. Typically used to seed a default option (for example an "All" entry with `unset: true`) so the filter has a sensible initial selection before — or independent of — query results. */
	options?: Array<AxiomSmartFilterOptionInput> | never | null | '';
	type: 'select';
	selectType: 'query';
	query?: AxiomSmartFilterQueryInput;
};

export type AxiomSpacerChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Spacer';
	name?: string;
	variant?: 'transparent' | 'dashed' | 'solid';
};

export type AxiomStatisticChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Statistic';
	name?: string;
	query: AxiomSimpleChartQueryInput;
	colorScheme?:
		| 'Blue'
		| 'Orange'
		| 'Red'
		| 'Purple'
		| 'Teal'
		| 'Yellow'
		| 'Green'
		| 'Pink'
		| 'Grey'
		| 'Brown';
	customUnits?: string;
	showChart?: boolean | string;
	hideValue?: boolean;
	chartHeight?: string | number;
	errorThreshold?:
		| 'Above'
		| 'AboveOrEqual'
		| 'Below'
		| 'BelowOrEqual'
		| 'AboveOrBelow';
	errorThresholdValue?: string;
	warningThreshold?:
		| 'Above'
		| 'AboveOrEqual'
		| 'Below'
		| 'BelowOrEqual'
		| 'AboveOrBelow';
	warningThresholdValue?: string;
	roundTo?: number;
	invertTheme?: boolean;
	background?: AxiomCssColorInput;
	textColor?: AxiomCssColorInput;
	labelColor?: AxiomCssColorInput;
	chartFillColor?: AxiomCssColorInput;
	okColorProps?: AxiomStatisticChartColorPropsInput;
	warningColorProps?: AxiomStatisticChartColorPropsInput;
	errorColorProps?: AxiomStatisticChartColorPropsInput;
};

export type AxiomStatisticChartColorPropsInput = {
	background?: AxiomCssColorInput;
	chartFillColor?: AxiomCssColorInput;
	labelColor?: AxiomCssColorInput;
	textColor?: AxiomCssColorInput;
};

export type AxiomTableChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Table';
	name?: string;
	query: AxiomSimpleChartQueryInput;
	tableSettings?: AxiomTableSettingsInput;
};

export type AxiomTableSettingsInput = {
	columns?: Array<AxiomColumnSettingInput>;
	settings?: AxiomDatasetStreamSettingsInput;
};

export type AxiomTimeSeriesChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'TimeSeries';
	name?: string;
	query: AxiomTimeSeriesChartQueryInput;
};

export type AxiomTimeSeriesChartQueryInput =
	| AxiomTimeSeriesNonMetricsAplQueryInput
	| AxiomTimeSeriesNativeMplQueryInput;

export type AxiomTimeSeriesNativeMplQueryInput = {
	mpl: AxiomMplStringInput;
	queryOptions?: AxiomTimeSeriesQueryOptionsInput;
};

export type AxiomTimeSeriesNonMetricsAplQueryInput = {
	apl: AxiomAplStringInput;
	queryOptions?: AxiomTimeSeriesQueryOptionsInput;
};

export type AxiomTimeSeriesQueryOptionsInput = {
	/** Controls how empty intervals are rendered in time series charts. `auto` infers from the query, `null` leaves gaps, `span` connects adjacent points, `zero` fills with zero. */
	displayNull?: 'auto' | 'null' | 'span' | 'zero' | '';
	/** When enabled, charts are overlaid on a single chart instead of stacked separately. */
	overlayCharts?: AxiomBooleanStringInput;
	shownColumns?: string;
	timeSeriesVariant?: 'area' | 'bars' | 'line' | 'lines' | '';
	timeSeriesView?: 'charts' | 'resultsTable' | 'charts|resultsTable' | '';
};

/** End of the dashboard time range. Use `qr-now` for a rolling window that tracks the current time (pair with a `qr-now-{duration}` start), or a Unix epoch millisecond timestamp as a string (e.g. `1704153600000`). */
export type AxiomTimeWindowEndInput = string;

/** Start of the dashboard time range. Use `qr-now-{duration}` for a quick range relative to now, where duration is a number followed by `s` (seconds), `m` (minutes), `h` (hours), `d` (days), or `w` (weeks). Examples: `qr-now-5m`, `qr-now-1h`, `qr-now-7d`. Alternatively, use a Unix epoch millisecond… */
export type AxiomTimeWindowStartInput = string;

export type AxiomTopKChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'TopK';
	name?: string;
	query: AxiomSimpleChartQueryInput;
};

export type AxiomVisualizeAxisColumnRefInput = {
	name: string;
	type: AxiomVisualizeAxisFieldTypeInput;
};

export type AxiomVisualizeAxisFieldTypeInput = 'datetime' | 'integer' | 'float';

export type AxiomVisualizeAxisSettingsInput = {
	scale: 'linear' | 'log';
	range: 'fit' | 'includeZero';
};

export type AxiomVisualizeBarSettingsInput =
	| AxiomVisualizeStandardAggregationSettingsInput
	| AxiomVisualizePercentileAggregationSettingsInput;

export type AxiomVisualizeBinCountInput = number;

export type AxiomVisualizeCategoricalColumnRefInput = {
	name: string;
	type: AxiomVisualizeCategoricalFieldTypeInput;
};

export type AxiomVisualizeCategoricalFieldTypeInput = 'string' | 'boolean';

export type AxiomVisualizeCategoryLimitInput = number;

export type AxiomVisualizeChartInput = {
	id: AxiomChartIdInput;
	sectionId?: AxiomSectionIdInput;
	type: 'Visualize';
	name?: string;
	query: AxiomSimpleChartQueryInput;
	visualization: AxiomVisualizeConfigurationInput;
};

export type AxiomVisualizeColorSettingsInput = {
	palette: 'axiom' | 'polychrome';
	assignment: 'series-name' | 'series-order';
};

export type AxiomVisualizeConfigurationInput =
	| AxiomScatterVisualizationInput
	| AxiomBarVisualizationInput
	| AxiomHorizontalBarVisualizationInput
	| AxiomHistogramVisualizationInput
	| AxiomFrequencyBarVisualizationInput
	| AxiomVisualizeHeatmapInput;

export type AxiomVisualizeConfigurationVersionInput = 1;

export type AxiomVisualizeHeatmapInput = {
	version: AxiomVisualizeConfigurationVersionInput;
	type: 'heatmap';
	bindings: AxiomVisualizeHeatmapBindingsInput;
	settings: AxiomVisualizeHeatmapSettingsInput;
};

export type AxiomVisualizeHeatmapBindingsInput = {
	x: AxiomVisualizeCategoricalColumnRefInput;
	y: AxiomVisualizeCategoricalColumnRefInput;
};

export type AxiomVisualizeHeatmapSettingsInput = {
	categoryLimit: AxiomVisualizeCategoryLimitInput;
};

export type AxiomVisualizeLegendSettingsInput = {
	position: 'none' | 'bottom' | 'right';
};

export type AxiomVisualizeNumericColumnRefInput = {
	name: string;
	type: AxiomVisualizeNumericFieldTypeInput;
};

export type AxiomVisualizeNumericFieldTypeInput = 'integer' | 'float';

export type AxiomVisualizePercentileInput = number;

export type AxiomVisualizePercentileAggregationSettingsInput = {
	aggregation: 'percentile';
	percentile: AxiomVisualizePercentileInput;
	categoryLimit: AxiomVisualizeCategoryLimitInput;
	colors?: AxiomVisualizeColorSettingsInput;
	yAxis?: AxiomVisualizeAxisSettingsInput;
	legend?: AxiomVisualizeLegendSettingsInput;
};

export type AxiomVisualizeStandardAggregationInput =
	| 'avg'
	| 'sum'
	| 'count'
	| 'min'
	| 'max';

export type AxiomVisualizeStandardAggregationSettingsInput = {
	aggregation: AxiomVisualizeStandardAggregationInput;
	categoryLimit: AxiomVisualizeCategoryLimitInput;
	colors?: AxiomVisualizeColorSettingsInput;
	yAxis?: AxiomVisualizeAxisSettingsInput;
	legend?: AxiomVisualizeLegendSettingsInput;
};

/** Configuration for simple webhook notifications */
export type AxiomWebhookConfigInput = {
	/** Webhook endpoint URL */
	url?: string;
};

export type AxiomDatasetCapabilitiesInput = {
	[key: string]: {
		/** Ingest capability */
		ingest?: Array<'create'>;
		/** Query capability */
		query?: Array<'read'>;
		/** Sharing dataset capability */
		share?: Array<'create' | 'read' | 'delete'>;
		/** Starred queries capability */
		starredQueries?: Array<'create' | 'read' | 'update' | 'delete'>;
		/** Data Trimming and Deletion capability */
		trim?: Array<'update'>;
		/** Field Vacuuming capability */
		vacuum?: Array<'update'>;
		/** Virtual fields capability */
		virtualFields?: Array<'create' | 'read' | 'update' | 'delete'>;
	};
};

export type AxiomOrgCapabilitiesInput = {
	/** Annotations capability */
	annotations?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** API tokens capability */
	apiTokens?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Audit Log capability */
	auditLog?: Array<'read'>;
	/** Billing capability */
	billing?: Array<'read' | 'update'>;
	/** Dashboards capability */
	dashboards?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Datasets capability */
	datasets?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Endpoints capability */
	endpoints?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Integrations capability */
	integrations?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Labels capability */
	labels?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Monitors capability */
	monitors?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Notifiers capability */
	notifiers?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Access control capability */
	rbac?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Shared access keys capability */
	sharedAccessKeys?: Array<'read' | 'update'>;
	/** Users capability */
	users?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Views capability */
	views?: Array<'create' | 'read' | 'update' | 'delete'>;
};

/** Defines the available permissions for dataset operations */
export type AxiomRoleDatasetCapabilitiesInput = {
	[key: string]: {
		/** Controls the ability to ingest data into datasets */
		ingest?: Array<'create'>;
		/** Controls the ability to query and read data from datasets */
		query?: Array<'read'>;
		/** Controls the ability to share datasets with other users */
		share?: Array<'create' | 'read' | 'delete'>;
		/** Controls the management of starred/saved queries */
		starredQueries?: Array<'create' | 'read' | 'update' | 'delete'>;
		/** Controls data trimming and deletion operations */
		trim?: Array<'update'>;
		/** Controls field vacuuming operations for storage optimization */
		vacuum?: Array<'update'>;
		/** Controls the management of virtual fields in datasets */
		virtualFields?: Array<'create' | 'read' | 'update' | 'delete'>;
	};
};

/** Defines organization-wide permissions and capabilities */
export type AxiomRoleOrgCapabilitiesInput = {
	/** Controls the management of annotations across the organization */
	annotations?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of API tokens for authentication */
	apiTokens?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls access to organization audit logs */
	auditLog?: Array<'read'>;
	/** Controls access to billing information and settings */
	billing?: Array<'read' | 'update'>;
	/** Controls the management of organization dashboards */
	dashboards?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of organization datasets */
	datasets?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of API endpoints */
	endpoints?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of third-party integrations */
	integrations?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of labels */
	labels?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of monitoring */
	monitors?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of notification settings */
	notifiers?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls access to role-based access control settings */
	rbac?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of shared access keys */
	sharedAccessKeys?: Array<'read' | 'update'>;
	/** Controls user management within the organization */
	users?: Array<'create' | 'read' | 'update' | 'delete'>;
	/** Controls the management of data views */
	views?: Array<'create' | 'read' | 'update' | 'delete'>;
};

/** Defines the available permissions for view operations */
export type AxiomRoleViewCapabilitiesInput = {
	[key: string]: {
		/** Controls the ability to query and read data from views */
		query?: Array<'read'>;
		/** Controls the ability to share views with other users */
		share?: Array<'create' | 'read' | 'delete'>;
	};
};

export type AxiomViewCapabilitiesInput = {
	[key: string]: {
		/** Query capability */
		query?: Array<'read'>;
		/** Sharing view capability */
		share?: Array<'create' | 'read' | 'delete'>;
	};
};

export type AxiomAPIToken = {
	/** When the token was last used on an API other than ingest */
	apiLastUsed?: string | null;
	/** Audit identity of the token */
	auditIdentity?: string | null;
	datasetCapabilities?: AxiomDatasetCapabilities | null;
	/** Description of the token */
	description?: string | null;
	/** Expiration date of the token (ISO 8601 format) */
	expiresAt?: string | null;
	/** ID of the token */
	id?: string | null;
	/** When the token was last used to ingest */
	ingestLastUsed?: string | null;
	/** Name of the token */
	name?: string | null;
	orgCapabilities?: AxiomOrgCapabilities | null;
	samlAuthenticated?: boolean | null;
	viewCapabilities?: AxiomViewCapabilities | null;
};

export type AxiomAPLRequestWithOptions = {
	apl?: string | null;
	cursor?: string | null;
	defaultLimit?: number | null;
	defaultOrder?: Array<AxiomAPLRequestWithOptionsDefaultOrder> | null;
	endTime?: string | null;
	includeCursor?: boolean | null;
	includeCursorField?: boolean | null;
	libraries?: Array<string> | null;
	queryOptions?: AxiomQueryOptions | null;
	startTime?: string | null;
	variables?: Record<string, AxiomJsonValue> | null;
};

export type AxiomAPLRequestWithOptionsDefaultOrder = {
	desc?: boolean | null;
	field?: string | null;
};

export type AxiomAdvancedColumnSetting = {
	name?: string | null;
	width?: number | null;
};

/** An item in the history of a monitor: a notification sent for it, or the result of one run. */
export type AxiomAlertHistory = {
	/** ID of the monitor */
	checkId?: string | null;
	/** `notification` for a notification sent for the monitor, `run` for the result of one run */
	kind?: string | null;
	/** For a notification, its title: `Triggered: ` or `Resolved: ` followed by the monitor name. For a run, the monitor name. */
	name?: string | null;
	run?: AxiomMonitorRun | null;
	/** For a notification, `open` if it reported that the monitor triggered and `closed` if it reported that the monitor resolved. For a run, the alert state after the run, or `error` if the run failed. */
	state?: string | null;
	/** For a notification, the time the delivery was recorded, after any retries. For a run, the time of the run. */
	timestamp?: string | null;
};

/** Amp Orb webhook. The receiving plugin must accept {"text": "<monitor summary>"}. */
export type AxiomAmpConfig = {
	/** Secret HTTPS URL from the Amp plugin createWebhook registration. Returned encrypted on reads; submit it unchanged to retain it on updates. */
	webhookUrl?: string | null;
};

export type AxiomAnnotation = {
	/** array<string> of dataset names for which the annotation appears on charts */
	datasets?: Array<string> | null;
	/** Explanation of the event the annotation marks on the charts */
	description?: string | null;
	/** End time of the annotation */
	endTime?: string | null;
	id?: AxiomAnnotationID | null;
	/** Time the annotation marks on the charts. If you don't include this field, Axiom assigns the time of the API request to the annotation. */
	time?: string | null;
	/** Summary of the annotation that appears on the charts */
	title?: string | null;
	/** Type of the event marked by the annotation. Use only alphanumeric characters or hyphens. For example, "production-deployment". */
	type?: string | null;
	/** URL relevant for the event marked by the annotation. For example, link to GitHub pull request. */
	url?: string | null;
};

export type AxiomAnnotationID = string;

export type AxiomAplString = string;

export type AxiomBarVisualization = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomBarVisualizationBindings | null;
	settings?: AxiomVisualizeBarSettings | null;
};

export type AxiomBarVisualizationBindings = {
	category?: AxiomVisualizeCategoricalColumnRef | null;
	value?: AxiomVisualizeNumericColumnRef | null;
	series?: AxiomVisualizeCategoricalColumnRef | null;
};

export type AxiomBooleanString = string;

export type AxiomChart =
	| AxiomTimeSeriesChart
	| AxiomHeatmapChart
	| AxiomLogStreamChart
	| AxiomPieChart
	| AxiomScatterChart
	| AxiomTableChart
	| AxiomTopKChart
	| AxiomStatisticChart
	| AxiomGaugeChart
	| AxiomNoteChart
	| AxiomMonitorListChart
	| AxiomSmartFilterChart
	| AxiomSpacerChart
	| AxiomVisualizeChart;

export type AxiomChartId = string;

/** Published ChatGPT Workspace Agent API channel. Axiom sends {"input": "<monitor summary>"}. */
export type AxiomChatGPTWorkspaceAgentConfig = {
	/** ChatGPT access token with the Workspace Agents scope */
	token?: string | null;
	/** API channel trigger ID beginning with agtch_ */
	triggerId?: string | null;
};

/** Claude Code routine. Axiom sends a fixed text body when the monitor fires. */
export type AxiomClaudeCodeConfig = {
	/** Routine ID from a Claude Code API trigger */
	routineId?: string | null;
	/** Bearer token for the routine */
	token?: string | null;
};

export type AxiomColumnSetting = string | AxiomAdvancedColumnSetting;

export type AxiomCreateAPITokenResponse = AxiomAPIToken & {
	token?: string | null;
};

export type AxiomCssColor = string;

/** Cursor automation webhook. Axiom sends a fixed context body when the monitor fires. */
export type AxiomCursorConfig = {
	/** Bearer token for the automation webhook */
	token?: string | null;
	/** Automation webhook URL from a Cursor automation */
	webhookUrl?: string | null;
};

/** Configuration for custom webhook notifications with flexible headers and body template. Supports variable substitution in the body template using {{.Variable}} syntax. */
export type AxiomCustomNotifierConfig = {
	/** Template for the webhook body, supports variable substitution */
	body?: string | null;
	/** HTTP headers to include in the request */
	headers?: { [key: string]: string } | null;
	/** Sensitive HTTP headers (tokens, keys) that should be masked in logs */
	secretHeaders?: { [key: string]: string } | null;
	/** Custom webhook endpoint URL */
	url?: string | null;
};

export type AxiomDashboard = {
	name?: string | null;
	owner?: AxiomOwner | null;
	description?: string | null;
	charts?: Array<AxiomChart> | null;
	layout?: Array<AxiomLayoutItem> | null;
	sections?: Array<AxiomSection> | null;
	refreshTime?: number | null;
	schemaVersion?: AxiomSchemaVersion | null;
	/** Relative time comparison offset. Compares the current time window against a previous period offset by this duration. Mutually exclusive with `againstTimestamp` — setting one clears the other. Use an empty string or omit to disable comparison. */
	against?: string | null;
	/** Absolute or relative timestamp to compare against. Mutually exclusive with `against` — setting one clears the other. Accepts ISO 8601, `now-{duration}` (e.g. `now-1h`), or epoch milliseconds as a string. */
	againstTimestamp?: AxiomDatetimeString | null;
	timeWindowStart?: AxiomTimeWindowStart | null;
	timeWindowEnd?: AxiomTimeWindowEnd | null;
	uid?: AxiomDashboardUID | null;
};

export type AxiomDashboardDocument = AxiomDashboard;

export type AxiomDashboardResource = {
	/** Creation time, present only for managed dashboards. */
	createdAt?: string | null;
	/** Creator, present only for managed dashboards. */
	createdBy?: string | null;
	dashboard?: AxiomDashboardDocument | null;
	id?: string | null;
	labelIds?: Array<AxiomLabelID> | null;
	/** Names of assigned labels, including with exclude=labels; [] when unassigned. */
	labelNames?: Array<string> | null;
	labels?: Array<AxiomLabel> | null;
	/** Managed dashboards are saved documents; integration dashboards are read-only and generated for matching datasets. */
	type?: string | null;
	/** Managed dashboard UID, or stable integration dashboard ID for read requests. */
	uid?: string | null;
	/** Last save time, present only for managed dashboards. */
	updatedAt?: string | null;
	/** Last editor, present only for managed dashboards. */
	updatedBy?: string | null;
	/** true when the last save came from the MCP server */
	updatedByAgent?: boolean | null;
	/** Save version, a 64-bit integer: a number when it fits a JavaScript number exactly, otherwise its digits as a string (Node 22 or later; an older runtime returns a rounded number). Pass it back as `version` to update. */
	version?: number | string | null;
};

/** Optional dashboard UID. Must contain only letters, numbers, underscores, or hyphens, with length 1-128 when provided. */
export type AxiomDashboardUID = string;

export type AxiomDashboardWriteResponse = {
	dashboard?: AxiomDashboardResource | null;
	overwritten?: boolean | null;
	status?: string | null;
};

export type AxiomDataset = {
	/** Whether this dataset has write access */
	canWrite?: boolean | null;
	/** The RFC3339-formatted time when the dataset was created. */
	created?: string | null;
	/** true when the MCP server created this dataset */
	createdByAgent?: boolean | null;
	/** Dataset description */
	description?: string | null;
	/** Edge deployment of the dataset */
	edgeDeployment?: string | null;
	/** URL of the edge deployment */
	edgeDeploymentUrl?: string | null;
	/** Dataset ID */
	id?: string | null;
	/** The kind of the dataset */
	kind?: string | null;
	/** IDs of labels assigned to this dataset. */
	labelIds?: Array<AxiomLabelID> | null;
	/** Names of assigned labels, including with exclude=labels; [] when unassigned. */
	labelNames?: Array<string> | null;
	/** Resolved labels assigned to this dataset. */
	labels?: Array<AxiomLabel> | null;
	mapFields?: Array<string> | null;
	/** Unique dataset name */
	name?: string | null;
	/** Number of unused fields a vacuum can reclaim, when the dataset is a vacuum candidate */
	reclaimableFields?: number | null;
	/** Number of days to retain data in the dataset */
	retentionDays?: number | null;
	/** ID of the org that shared this resource, if it's shared */
	sharedByOrg?: string | null;
	/** The RFC3339-formatted time when the dataset was last updated. */
	updatedAt?: string | null;
	/** Whether to use the retention period */
	useRetentionPeriod?: boolean | null;
	/** Whether the dataset has unused fields that a vacuum can reclaim */
	vacuumCandidate?: boolean | null;
	/** Name of the dataset creator */
	who?: string | null;
};

export type AxiomDatasetField = {
	/** Description of the field */
	description?: string | null;
	/** Whether the field is hidden */
	hidden?: boolean | null;
	/** Name of the field */
	name?: string | null;
	/** Type of the field */
	type?: string | null;
	/** Unit of the field */
	unit?: string | null;
};

export type AxiomDatasetStreamSettings = {
	fontSize?: string | null;
	highlightSeverity?: boolean | null;
	showRaw?: boolean | null;
	showEvent?: boolean | null;
	showTimestamp?: boolean | null;
	wrapLines?: boolean | null;
	hideNulls?: boolean | null;
	fitColumns?: boolean | null;
};

/** A datetime value. Accepts ISO 8601 (e.g. `2024-01-02T00:00:00.000Z`), relative time using `now-{duration}` where duration is a number followed by `s` (seconds), `m` (minutes), `h` (hours), `d` (days), or `w` (weeks) (e.g. `now-1h`, `now-7d`), a Unix epoch millisecond timestamp as a string (e.g.… */
export type AxiomDatetimeString = string;

export type AxiomDeleteDatasetFieldsResult = {
	fields?: Array<string> | null;
	jobId?: string | null;
};

/** Configuration for Discord notifications using bot token */
export type AxiomDiscordConfig = {
	/** Discord channel ID to send notifications */
	discordChannel?: string | null;
	/** Discord bot token for authentication */
	discordToken?: string | null;
	messageTemplate?: AxiomMessageTemplate | null;
};

/** Configuration for Discord notifications using webhooks */
export type AxiomDiscordWebhookConfig = {
	/** Discord webhook URL */
	discordWebhookUrl?: string | null;
	messageTemplate?: AxiomMessageTemplate | null;
};

/** APL query result (streaming binary data) */
export type AxiomEdgeAplResult = Record<string, AxiomJsonValue>;

/** Configuration for email notifications */
export type AxiomEmailConfig = {
	/** List of email addresses to receive notifications */
	emails?: Array<string> | null;
	messageTemplate?: AxiomMessageTemplate | null;
};

export type AxiomFrequencyBarVisualization = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomFrequencyBarVisualizationBindings | null;
	settings?: AxiomFrequencyBarVisualizationSettings | null;
};

export type AxiomFrequencyBarVisualizationBindings = {
	category?: AxiomVisualizeCategoricalColumnRef | null;
};

export type AxiomFrequencyBarVisualizationSettings = {
	categoryLimit?: AxiomVisualizeCategoryLimit | null;
	colors?: AxiomVisualizeColorSettings | null;
	yAxis?: AxiomVisualizeAxisSettings | null;
};

export type AxiomGaugeChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
	segments?: Array<AxiomGaugeChartSegment> | null;
	colorScale?: string | null;
	showRing?: boolean | null;
	labelMode?: string | null;
	showSparkline?: boolean | null;
	scaleToTimeRange?: boolean | null;
	scaleBaseDurationMs?: number | null;
	customUnits?: string | null;
};

export type AxiomGaugeChartSegment = {
	from?: number | null;
	to?: number | null;
};

/** Defines a group of users for organizational purposes */
export type AxiomGroup = {
	/** Detailed description of the group's purpose and scope */
	description?: string | null;
	/** Whether the group is synced from your identity provider. You can't delete a managed group or change its members. */
	isManaged?: boolean | null;
	/** List of user IDs that are assigned to this group */
	members?: Array<string> | null;
	/** Unique name identifier for the group */
	name?: string | null;
	/** IDs of the roles assigned to the group. Use a custom role ID or a built-in role ID: `axiom-owner`, `axiom-admin`, `axiom-user`, `axiom-read-only`, or `axiom-none`. */
	roles?: Array<string> | null;
};

/** Extends the base Group type to include a unique identifier */
export type AxiomGroupWithID = AxiomGroup & {
	/** Unique identifier for the group */
	id?: string | null;
};

export type AxiomHeatmapChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomHeatmapChartQuery | null;
	colorScheme?: string | null;
};

export type AxiomHeatmapChartQuery =
	| AxiomHeatmapNonMetricsAplQuery
	| AxiomHeatmapNativeMplQuery;

export type AxiomHeatmapNativeMplQuery = {
	mpl?: AxiomMplString | null;
	queryOptions?: AxiomHeatmapQueryOptions | null;
};

export type AxiomHeatmapNonMetricsAplQuery = {
	apl?: AxiomAplString | null;
	queryOptions?: AxiomHeatmapQueryOptions | null;
};

export type AxiomHeatmapQueryOptions = {
	timeSeriesView?: string | null;
};

export type AxiomHistogramVisualization = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomHistogramVisualizationBindings | null;
	settings?: AxiomHistogramVisualizationSettings | null;
};

export type AxiomHistogramVisualizationBindings = {
	value?: AxiomVisualizeNumericColumnRef | null;
};

export type AxiomHistogramVisualizationSettings = {
	binCount?: AxiomVisualizeBinCount | null;
	colors?: AxiomVisualizeColorSettings | null;
	yAxis?: AxiomVisualizeAxisSettings | null;
};

export type AxiomHorizontalBarVisualization = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomHorizontalBarVisualizationBindings | null;
	settings?: AxiomVisualizeBarSettings | null;
};

export type AxiomHorizontalBarVisualizationBindings = {
	category?: AxiomVisualizeCategoricalColumnRef | null;
	value?: AxiomVisualizeNumericColumnRef | null;
	series?: AxiomVisualizeCategoricalColumnRef | null;
};

export type AxiomIngestFailure = {
	error?: string | null;
	timestamp?: string | null;
};

export type AxiomIngestStatus = {
	blocksCreated?: number | null;
	failed?: number | null;
	failures?: Array<AxiomIngestFailure> | null;
	ingested?: number | null;
	processedBytes?: number | null;
	walLength?: number | null;
};

/** Configuration for Jira Service Management Ops alerts using an API integration */
export type AxiomJiraServiceManagementConfig = {
	/** API key of the Jira Service Management API integration */
	apiKey?: string | null;
};

export type AxiomJobCreateResponse = {
	jobID?: string | null;
};

export type AxiomLabel = {
	color?: AxiomLabelColor | null;
	description?: string | null;
	id?: AxiomLabelID | null;
	name?: string | null;
};

export type AxiomLabelAssignedResource = {
	/** Set only for frontend-generated integration dashboards. */
	dataset?: string | null;
	/** Uses the same public identifier as LabelAssignmentTarget.id. */
	id?: string | null;
	/** Set only for frontend-generated integration dashboards. */
	templateId?: string | null;
	type?: string | null;
};

export type AxiomLabelAssignmentResult = {
	labelIds?: Array<AxiomLabelID> | null;
	target?: AxiomLabelAssignmentTarget | null;
};

/** A resource that supports organization labels. Single-identifier targets use id; frontend-generated integration dashboards use templateId and dataset. */
export type AxiomLabelAssignmentTarget = {
	/** Required only for frontend-generated integration dashboards and rejected for other target types. Use the current dataset name. Assignments use the underlying dataset instance, so permanent deletion and recreation do not restore old labels. */
	dataset?: string | null;
	/** Public identifier for the resource. Use the dashboard UID for a dashboard, the dataset name for a dataset, and the ID returned by the monitor, notifier, or backend-provided integration dashboard APIs. */
	id?: string | null;
	/** Stable frontend-owned template key for a frontend-generated integration dashboard, such as k8s.stats. Requires dataset and rejects id. Whitespace and control characters are rejected. */
	templateId?: string | null;
	type?: string | null;
};

export type AxiomLabelColor = {
	name?: string | null;
	type?: string | null;
};

export type AxiomLabelDetails = {
	assigned_resources?: Array<AxiomLabelAssignedResource> | null;
	color?: AxiomLabelColor | null;
	description?: string | null;
	id?: AxiomLabelID | null;
	name?: string | null;
	resources_count?: AxiomLabelResourcesCount | null;
};

export type AxiomLabelID = string;

export type AxiomLabelResourcesCount = {
	dashboards?: number | null;
	datasets?: number | null;
	monitors?: number | null;
	notifiers?: number | null;
	total?: number | null;
};

export type AxiomLabelSummary = {
	color?: AxiomLabelColor | null;
	description?: string | null;
	id?: AxiomLabelID | null;
	name?: string | null;
	resources_count?: AxiomLabelResourcesCount | null;
};

export type AxiomLayoutItem = {
	i?: AxiomChartId | null;
	x?: number | null;
	y?: number | null;
	w?: number | null;
	h?: number | null;
	minW?: number | null;
	minH?: number | null;
	maxW?: number | null;
	maxH?: number | null;
	static?: boolean | null;
};

export type AxiomLicense = {
	apiRateLimitPerSecond?: number | null;
	billingPeriodEnd?: string | null;
	billingPeriodStart?: string | null;
	defaultEdgeDeployment?: string | null;
	edgeDeployments?: Array<string> | null;
	expiresAt?: string | null;
	features?: { [key: string]: boolean } | null;
	id?: string | null;
	issuedAt?: string | null;
	issuedTo?: string | null;
	issuer?: string | null;
	maxAuditWindowSeconds?: number | null;
	maxDatasets?: number | null;
	maxEndpoints?: number | null;
	maxFields?: number | null;
	maxMonitors?: number | null;
	maxQueryWindowSeconds?: number | null;
	maxUsers?: number | null;
	monthlyIngestGb?: number | null;
	monthlyQueryGbHours?: number | null;
	storageAllowanceGB?: number | null;
	tier?: string | null;
	validFrom?: string | null;
	withAuths?: Array<string> | null;
};

export type AxiomLogStreamChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
	tableSettings?: AxiomTableSettings | null;
};

export type AxiomLogoUrl = string;

/** A map field, described by a name */
export type AxiomMapField = {
	name?: string | null;
};

/** A list of map field names */
export type AxiomMapFields = Array<string>;

/** Go templates that replace the title and body of the notifier's default message. An empty field keeps the default. Variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}} and {{.MatchedEvent}}. If a template fails when a notification… */
export type AxiomMessageTemplate = {
	/** Template for the message body */
	body?: string | null;
	/** Template for the message title */
	title?: string | null;
};

/** Metrics query result (streaming binary data) */
export type AxiomMetricsResult = Record<string, AxiomJsonValue>;

/** Configuration for Microsoft Teams notifications */
export type AxiomMicrosoftTeamsConfig = {
	messageTemplate?: AxiomMessageTemplate | null;
	/** Microsoft Teams webhook URL */
	microsoftTeamsUrl?: string | null;
};

/** Configuration for a monitoring rule. Monitors can be configured to: - Check threshold values (e.g., CPU usage > 90%) - Match specific events in logs - Detect anomalies based on historical patterns Each monitor runs on a specified interval and can trigger notifications through configured notifiers. */
export type AxiomMonitor = {
	/** Whether to alert when no data is received */
	alertOnNoData?: boolean | null;
	/** APL (Axiom Processing Language) query string used for monitoring. This query defines what data to analyze and how to process it. At least one of aplQuery or mplQuery must be provided. */
	aplQuery?: string | null;
	/** NewValues monitors only. Before the first evaluation, the values the query returns over this many days are recorded as seen, so they do not alert. Must not exceed lookbackDays. 0 disables the backfill. */
	backfillDays?: number | null;
	/** Name of the column to monitor */
	columnName?: string | null;
	/** Number of days to compare for anomaly detection */
	compareDays?: number | null;
	/** Detailed description of the monitor's purpose */
	description?: string | null;
	/** Whether the monitor is currently disabled */
	disabled?: boolean | null;
	/** Timestamp until when the monitor should remain disabled */
	disabledUntil?: string | null;
	/** Whether to include a query chart in triggered notifications */
	includeChart?: boolean | null;
	/** How frequently the monitor should run, in minutes. Minimum value is 1 minute. */
	intervalMinutes?: number | null;
	/** NewValues monitors only. A value counts as new when it was not seen in this many days. */
	lookbackDays?: number | null;
	/** MPL (Metrics Processing Language) query string for metrics-based monitoring. Use this as an alternative to aplQuery for metrics datasets. At least one of aplQuery or mplQuery must be provided. */
	mplQuery?: string | null;
	/** Name of the monitor */
	name?: string | null;
	/** List of notifier IDs that will receive alerts. Notifiers can be email, Slack, webhook endpoints, etc. */
	notifierIds?: Array<string> | null;
	/** Whether to group notifications */
	notifyByGroup?: boolean | null;
	/** Whether to send notifications on every check */
	notifyEveryRun?: boolean | null;
	/** Comparison operator for threshold checks: - Below: Trigger when value < threshold - BelowOrEqual: Trigger when value <= threshold - Above: Trigger when value > threshold - AboveOrEqual: Trigger when value >= threshold - AboveOrBelow: Trigger when value is outside a range */
	operator?: string | null;
	/** Time window to evaluate in each check, in minutes. For example, "last 5 minutes of data" */
	rangeMinutes?: number | null;
	/** Whether the alert can be manually resolved */
	resolvable?: boolean | null;
	/** Number of seconds to move each run's query window into the past, so data that arrives late is included. For example, with a value of 300, a run at 10:05 queries up to 10:00. */
	secondDelay?: number | null;
	/** Whether to skip resolved alerts */
	skipResolved?: boolean | null;
	/** Threshold value for triggering the alert */
	threshold?: number | null;
	/** Tolerance percentage for anomaly detection */
	tolerance?: number | null;
	/** NewValues monitors only, and required for them. The column of the query result whose values are checked for new ones. */
	trackedValue?: string | null;
	/** Number of runs among the last `triggerFromNRuns` runs, including the current one, that must meet the trigger condition for the monitor to trigger. The current run must always meet it. For example, set both fields to 3 to trigger only after 3 consecutive runs meet the condition. If unset or 0,… */
	triggerAfterNPositiveResults?: number | null;
	/** Number of most recent runs, including the current one, that the monitor looks at when deciding whether to trigger. Has no effect unless `triggerAfterNPositiveResults` is also set. Applies to Threshold and AnomalyDetection monitors. */
	triggerFromNRuns?: number | null;
	/** Type of monitoring check to perform: - Threshold: Compares a numeric value against a threshold - MatchEvent: Looks for specific events or patterns - AnomalyDetection: Identifies unusual patterns based on historical data - NewValues: Alerts when the trackedValue column of the query result holds a… */
	type?: string | null;
};

export type AxiomMonitorListChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	selectedMonitors?: Array<string> | null;
	columns?: AxiomMonitorListColumns | null;
};

export type AxiomMonitorListColumns = {
	status?: boolean | null;
	history?: boolean | null;
	dataset?: boolean | null;
	type?: boolean | null;
	notifiers?: boolean | null;
};

/** Details of a run. Only returned for items of kind `run`. */
export type AxiomMonitorRun = {
	/** Error of the run, if it failed */
	error?: string | null;
	/** Values of the fields the monitor groups by, for the group of this item. Not returned for a monitor that doesn't group its results. */
	groupValues?: string | null;
	/** Value the run compared against the monitor's condition */
	matchingValue?: number | null;
	/** End of the time range the run queried, if the run recorded one */
	queryEndTime?: string | null;
	/** Start of the time range the run queried, if the run recorded one */
	queryStartTime?: string | null;
	/** ID of the run. A monitor that groups its results returns one item per group, and the items of one run share this ID. */
	runId?: string | null;
};

/** Monitor configuration with its unique identifier */
export type AxiomMonitorWithId = AxiomMonitor & {
	/** Timestamp when the monitor was created */
	createdAt?: string | null;
	/** ID of the user who created the monitor */
	createdBy?: string | null;
	/** true when the MCP server created this monitor */
	createdByAgent?: boolean | null;
	/** Dataset names referenced by the monitor query. */
	datasets?: Array<string> | null;
	/** Unique identifier for the monitor */
	id?: string | null;
	/** IDs of labels assigned to this monitor. */
	labelIds?: Array<AxiomLabelID> | null;
	/** Names of assigned labels, including with exclude=labels; [] when unassigned. */
	labelNames?: Array<string> | null;
	/** Resolved labels assigned to this monitor. */
	labels?: Array<AxiomLabel> | null;
	/** Most recent error encountered while evaluating the monitor. */
	lastError?: string | null;
	/** Timestamp when the monitor was last updated */
	updatedAt?: string | null;
};

export type AxiomMplString = string;

export type AxiomNoteChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	text?: string | null;
	variant?: string | null;
};

/** Configuration for a notification channel. Notifiers can be configured for various services like: - Slack - Email - PagerDuty - OpsGenie - Discord - Microsoft Teams - Custom Webhooks - Cursor - Claude Code - Jira Service Management */
export type AxiomNotifier = {
	/** Timestamp when the notifier was created */
	createdAt?: string | null;
	/** Email or ID of the user who created the notifier */
	createdBy?: string | null;
	/** true when the MCP server created this notifier */
	createdByAgent?: boolean | null;
	/** Whether repeated delivery failures disabled the notifier. False when a user snoozed it with disabledUntil. Ignored on requests */
	disabled?: boolean | null;
	/** ISO timestamp until which the notifier is disabled (null if enabled) */
	disabledUntil?: string | null;
	/** The delivery error that disabled the notifier. Empty for email notifiers and when disabled is false. Ignored on requests */
	lastError?: string | null;
	/** Human-readable name for the notifier */
	name?: string | null;
	properties?: AxiomNotifierProperties | null;
	/** Timestamp when the notifier was last updated */
	updatedAt?: string | null;
};

/** Configuration options for different notification channels. Only one channel should be configured per notifier. */
export type AxiomNotifierProperties = {
	amp?: AxiomAmpConfig | null;
	chatgptWorkspaceAgent?: AxiomChatGPTWorkspaceAgentConfig | null;
	claudeCode?: AxiomClaudeCodeConfig | null;
	cursor?: AxiomCursorConfig | null;
	customWebhook?: AxiomCustomNotifierConfig | null;
	discord?: AxiomDiscordConfig | null;
	discordWebhook?: AxiomDiscordWebhookConfig | null;
	email?: AxiomEmailConfig | null;
	jiraServiceManagement?: AxiomJiraServiceManagementConfig | null;
	microsoftTeams?: AxiomMicrosoftTeamsConfig | null;
	opsgenie?: AxiomOpsGenieConfig | null;
	pagerduty?: AxiomPagerDutyConfig | null;
	slack?: AxiomSlackConfig | null;
	webhook?: AxiomWebhookConfig | null;
};

/** Notifier configuration with its unique identifier */
export type AxiomNotifierWithId = AxiomNotifier & {
	/** Unique identifier for the notifier */
	id?: string | null;
	/** IDs of labels assigned to this notifier. */
	labelIds?: Array<AxiomLabelID> | null;
	/** Names of assigned labels, including with exclude=labels; [] when unassigned. */
	labelNames?: Array<string> | null;
	/** Resolved labels assigned to this notifier. */
	labels?: Array<AxiomLabel> | null;
};

/** Configuration for OpsGenie integration */
export type AxiomOpsGenieConfig = {
	/** OpsGenie API key for authentication */
	apiKey?: string | null;
	/** Whether to use EU region endpoints */
	isEU?: boolean | null;
};

export type AxiomOrg = {
	defaultEdgeDeployment?: string | null;
	firstFailedPayment?: string | null;
	id?: string | null;
	lastUsageSync?: string | null;
	license?: AxiomLicense | null;
	metaCreated?: string | null;
	metaModified?: string | null;
	metaVersion?: string | null;
	name?: string | null;
	paymentStatus?: string | null;
	plan?: string | null;
	planCreated?: string | null;
	primaryEmail?: string | null;
	role?: string | null;
};

/** User ID of the dashboard owner. Use `X-AXIOM-EVERYONE` to make the dashboard accessible to all users in the organization. */
export type AxiomOwner = string;

/** Configuration for PagerDuty integration */
export type AxiomPagerDutyConfig = {
	/** PagerDuty integration key for routing alerts */
	routingKey?: string | null;
	/** PagerDuty API token for additional functionality */
	token?: string | null;
};

export type AxiomPieChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
};

export type AxiomQueryOptions = {
	disableCache?: boolean | null;
	disableStats?: boolean | null;
	disableTrace?: boolean | null;
	maxDataPoints?: number | null;
	maxSeries?: number | null;
	noAggregation?: boolean | null;
	noFill?: boolean | null;
	noInterpolation?: boolean | null;
	priority?: string | null;
	resolution?: string | null;
	/** Controls how empty intervals are rendered in time series charts. `auto` infers from the query, `null` leaves gaps, `span` connects adjacent points, `zero` fills with zero. */
	displayNull?: string | null;
	/** When enabled, charts are overlaid on a single chart instead of stacked separately. */
	overlayCharts?: AxiomBooleanString | null;
	shownColumns?: string | null;
	timeSeriesVariant?: string | null;
	timeSeriesView?: string | null;
};

/** Defines a role and its associated permissions within the system */
export type AxiomRole = {
	datasetCapabilities?: AxiomRoleDatasetCapabilities | null;
	/** Detailed description of the role's purpose and scope */
	description?: string | null;
	/** IDs of users assigned this role directly. Returned in responses and ignored in requests. To assign a role to a user, use the Update user role endpoint. */
	members?: Array<string> | null;
	/** Unique name identifier for the role */
	name?: string | null;
	orgCapabilities?: AxiomRoleOrgCapabilities | null;
	viewCapabilities?: AxiomRoleViewCapabilities | null;
};

/** Extends the base Role type to include a unique identifier */
export type AxiomRoleWithID = AxiomRole & {
	/** Unique identifier for the role */
	id?: string | null;
};

export type AxiomScatterChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
};

export type AxiomScatterVisualization = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomScatterVisualizationBindings | null;
	settings?: AxiomScatterVisualizationSettings | null;
};

export type AxiomScatterVisualizationBindings = {
	x?: AxiomVisualizeAxisColumnRef | null;
	y?: AxiomVisualizeNumericColumnRef | null;
	series?: AxiomVisualizeCategoricalColumnRef | null;
};

export type AxiomScatterVisualizationSettings = {
	colors?: AxiomVisualizeColorSettings | null;
	xAxis?: AxiomVisualizeAxisSettings | null;
	yAxis?: AxiomVisualizeAxisSettings | null;
	legend?: AxiomVisualizeLegendSettings | null;
};

export type AxiomSchemaVersion = number;

export type AxiomSection = {
	id?: AxiomSectionId | null;
	title?: string | null;
	defaultCollapsed?: boolean | null;
};

export type AxiomSectionId = string;

export type AxiomSimpleChartQuery =
	| AxiomSimpleNonMetricsAplQuery
	| AxiomSimpleNativeMplQuery;

export type AxiomSimpleNativeMplQuery = {
	mpl?: AxiomMplString | null;
};

export type AxiomSimpleNonMetricsAplQuery = {
	apl?: AxiomAplString | null;
};

/** Configuration for Slack notifications using incoming webhooks */
export type AxiomSlackConfig = {
	messageTemplate?: AxiomMessageTemplate | null;
	/** Slack incoming webhook URL */
	slackUrl?: string | null;
};

export type AxiomSmartFilterActive = boolean;

export type AxiomSmartFilterAplQuery = {
	/** APL query that returns the list of options for the filter dropdown. The result must contain a `key` column and a `value` column — Axiom interprets each row as a `{ key, value }` pair for an option. Use `distinct` to collapse the source field to unique values, then `project` to expose the `key`… */
	apl?: string | null;
};

export type AxiomSmartFilterChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	filters?: Array<AxiomSmartFilterConfig> | null;
	logo?: AxiomLogoUrl | null;
	logoDark?: AxiomLogoUrl | null;
};

export type AxiomSmartFilterConfig =
	| AxiomSmartFilterSearch
	| AxiomSmartFilterSelect;

export type AxiomSmartFilterId = string;

export type AxiomSmartFilterName = string;

export type AxiomSmartFilterNativeMplQuery = {
	/** MPL query that returns the list of options for the filter dropdown. The query must group by exactly one tag — Axiom uses each distinct value of that tag as both the key and the value of an option. Use `align using last` to simplify the query. Example: ``` dataset:metric | align using last |… */
	mpl?: string | null;
};

export type AxiomSmartFilterOption = {
	key?: string | null;
	value?: string | null;
	default?: boolean | null;
	unset?: boolean | null;
};

export type AxiomSmartFilterOptions =
	| Array<AxiomSmartFilterOption>
	| string
	| null
	| string;

export type AxiomSmartFilterQuery =
	| AxiomSmartFilterAplQuery
	| AxiomSmartFilterNativeMplQuery;

export type AxiomSmartFilterSearch = {
	id?: AxiomSmartFilterId | null;
	name?: AxiomSmartFilterName | null;
	active?: AxiomSmartFilterActive | null;
	type?: string | null;
};

export type AxiomSmartFilterSelect =
	| AxiomSmartFilterSelectList
	| AxiomSmartFilterSelectQuery;

export type AxiomSmartFilterSelectList = {
	id?: AxiomSmartFilterId | null;
	name?: AxiomSmartFilterName | null;
	active?: AxiomSmartFilterActive | null;
	options?: AxiomSmartFilterOptions | null;
	type?: string | null;
	selectType?: string | null;
};

export type AxiomSmartFilterSelectQuery = {
	id?: AxiomSmartFilterId | null;
	name?: AxiomSmartFilterName | null;
	active?: AxiomSmartFilterActive | null;
	/** Pre-defined options merged with the dynamic options returned by `query` at runtime. Typically used to seed a default option (for example an "All" entry with `unset: true`) so the filter has a sensible initial selection before — or independent of — query results. */
	options?: (Array<AxiomSmartFilterOption> | string | null | string) | null;
	type?: string | null;
	selectType?: string | null;
	query?: AxiomSmartFilterQuery | null;
};

export type AxiomSpacerChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	variant?: string | null;
};

export type AxiomStarredQuery = {
	dataset?: string | null;
	kind?: string | null;
	metadata?: { [key: string]: string } | null;
	name?: string | null;
	query?: AxiomAPLRequestWithOptions | null;
	who?: string | null;
};

export type AxiomStarredQueryWithId = AxiomStarredQuery & {
	id?: string | null;
};

export type AxiomStatisticChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
	colorScheme?: string | null;
	customUnits?: string | null;
	showChart?: (boolean | string) | null;
	hideValue?: boolean | null;
	chartHeight?: (string | number) | null;
	errorThreshold?: string | null;
	errorThresholdValue?: string | null;
	warningThreshold?: string | null;
	warningThresholdValue?: string | null;
	roundTo?: number | null;
	invertTheme?: boolean | null;
	background?: AxiomCssColor | null;
	textColor?: AxiomCssColor | null;
	labelColor?: AxiomCssColor | null;
	chartFillColor?: AxiomCssColor | null;
	okColorProps?: AxiomStatisticChartColorProps | null;
	warningColorProps?: AxiomStatisticChartColorProps | null;
	errorColorProps?: AxiomStatisticChartColorProps | null;
};

export type AxiomStatisticChartColorProps = {
	background?: AxiomCssColor | null;
	chartFillColor?: AxiomCssColor | null;
	labelColor?: AxiomCssColor | null;
	textColor?: AxiomCssColor | null;
};

export type AxiomTableChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
	tableSettings?: AxiomTableSettings | null;
};

export type AxiomTableSettings = {
	columns?: Array<AxiomColumnSetting> | null;
	settings?: AxiomDatasetStreamSettings | null;
};

export type AxiomTimeSeriesChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomTimeSeriesChartQuery | null;
};

export type AxiomTimeSeriesChartQuery =
	| AxiomTimeSeriesNonMetricsAplQuery
	| AxiomTimeSeriesNativeMplQuery;

export type AxiomTimeSeriesNativeMplQuery = {
	mpl?: AxiomMplString | null;
	queryOptions?: AxiomTimeSeriesQueryOptions | null;
};

export type AxiomTimeSeriesNonMetricsAplQuery = {
	apl?: AxiomAplString | null;
	queryOptions?: AxiomTimeSeriesQueryOptions | null;
};

export type AxiomTimeSeriesQueryOptions = {
	/** Controls how empty intervals are rendered in time series charts. `auto` infers from the query, `null` leaves gaps, `span` connects adjacent points, `zero` fills with zero. */
	displayNull?: string | null;
	/** When enabled, charts are overlaid on a single chart instead of stacked separately. */
	overlayCharts?: AxiomBooleanString | null;
	shownColumns?: string | null;
	timeSeriesVariant?: string | null;
	timeSeriesView?: string | null;
};

/** End of the dashboard time range. Use `qr-now` for a rolling window that tracks the current time (pair with a `qr-now-{duration}` start), or a Unix epoch millisecond timestamp as a string (e.g. `1704153600000`). */
export type AxiomTimeWindowEnd = string;

/** Start of the dashboard time range. Use `qr-now-{duration}` for a quick range relative to now, where duration is a number followed by `s` (seconds), `m` (minutes), `h` (hours), `d` (days), or `w` (weeks). Examples: `qr-now-5m`, `qr-now-1h`, `qr-now-7d`. Alternatively, use a Unix epoch millisecond… */
export type AxiomTimeWindowStart = string;

export type AxiomTopKChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
};

/** Represents a user in the system */
export type AxiomUser = {
	/** User's email address */
	email?: string | null;
	/** Unique identifier for the user */
	id?: string | null;
	/** User's full name */
	name?: string | null;
	role?: AxiomUserDetailsRole | null;
};

/** Detailed information about a user's role */
export type AxiomUserDetailsRole = {
	/** Unique identifier for the role */
	id?: string | null;
	/** Human-readable name of the role */
	name?: string | null;
};

export type AxiomView = {
	/** APL query that defines the view */
	aplQuery?: string | null;
	/** Datasets the view queries. Axiom derives this from `aplQuery` and ignores it in requests. */
	datasets?: Array<string> | null;
	description?: string | null;
	/** Region of the source datasets; ignored in requests */
	edgeDeployment?: string | null;
	/** URL of the edge deployment; ignored in requests */
	edgeDeploymentUrl?: string | null;
	/** Name of the view. Use it as the view ID and to query the view like a dataset. */
	name?: string | null;
	/** ID of the org that shared this resource, if it's shared */
	sharedByOrg?: string | null;
	/** The name of the org that shared this resource, if it's shared */
	sharedByOrgName?: string | null;
};

export type AxiomVirtualField = {
	dataset?: string | null;
	description?: string | null;
	expression?: string | null;
	/** Name of the virtual field. Use letters, digits, underscores, and hyphens, starting and ending with a letter or digit. */
	name?: string | null;
	type?: string | null;
	unit?: string | null;
};

export type AxiomVirtualFieldWithId = AxiomVirtualField & {
	id?: string | null;
};

export type AxiomVisualizeAxisColumnRef = {
	name?: string | null;
	type?: AxiomVisualizeAxisFieldType | null;
};

export type AxiomVisualizeAxisFieldType = string;

export type AxiomVisualizeAxisSettings = {
	scale?: string | null;
	range?: string | null;
};

export type AxiomVisualizeBarSettings =
	| AxiomVisualizeStandardAggregationSettings
	| AxiomVisualizePercentileAggregationSettings;

export type AxiomVisualizeBinCount = number;

export type AxiomVisualizeCategoricalColumnRef = {
	name?: string | null;
	type?: AxiomVisualizeCategoricalFieldType | null;
};

export type AxiomVisualizeCategoricalFieldType = string;

export type AxiomVisualizeCategoryLimit = number;

export type AxiomVisualizeChart = {
	id?: AxiomChartId | null;
	sectionId?: AxiomSectionId | null;
	type?: string | null;
	name?: string | null;
	query?: AxiomSimpleChartQuery | null;
	visualization?: AxiomVisualizeConfiguration | null;
};

export type AxiomVisualizeColorSettings = {
	palette?: string | null;
	assignment?: string | null;
};

export type AxiomVisualizeConfiguration =
	| AxiomScatterVisualization
	| AxiomBarVisualization
	| AxiomHorizontalBarVisualization
	| AxiomHistogramVisualization
	| AxiomFrequencyBarVisualization
	| AxiomVisualizeHeatmap;

export type AxiomVisualizeConfigurationVersion = number;

export type AxiomVisualizeHeatmap = {
	version?: AxiomVisualizeConfigurationVersion | null;
	type?: string | null;
	bindings?: AxiomVisualizeHeatmapBindings | null;
	settings?: AxiomVisualizeHeatmapSettings | null;
};

export type AxiomVisualizeHeatmapBindings = {
	x?: AxiomVisualizeCategoricalColumnRef | null;
	y?: AxiomVisualizeCategoricalColumnRef | null;
};

export type AxiomVisualizeHeatmapSettings = {
	categoryLimit?: AxiomVisualizeCategoryLimit | null;
};

export type AxiomVisualizeLegendSettings = {
	position?: string | null;
};

export type AxiomVisualizeNumericColumnRef = {
	name?: string | null;
	type?: AxiomVisualizeNumericFieldType | null;
};

export type AxiomVisualizeNumericFieldType = string;

export type AxiomVisualizePercentile = number;

export type AxiomVisualizePercentileAggregationSettings = {
	aggregation?: string | null;
	percentile?: AxiomVisualizePercentile | null;
	categoryLimit?: AxiomVisualizeCategoryLimit | null;
	colors?: AxiomVisualizeColorSettings | null;
	yAxis?: AxiomVisualizeAxisSettings | null;
	legend?: AxiomVisualizeLegendSettings | null;
};

export type AxiomVisualizeStandardAggregation = string;

export type AxiomVisualizeStandardAggregationSettings = {
	aggregation?: AxiomVisualizeStandardAggregation | null;
	categoryLimit?: AxiomVisualizeCategoryLimit | null;
	colors?: AxiomVisualizeColorSettings | null;
	yAxis?: AxiomVisualizeAxisSettings | null;
	legend?: AxiomVisualizeLegendSettings | null;
};

/** Configuration for simple webhook notifications */
export type AxiomWebhookConfig = {
	/** Webhook endpoint URL */
	url?: string | null;
};

export type AxiomDatasetCapabilities = {
	[key: string]: {
		/** Ingest capability */
		ingest?: Array<string> | null;
		/** Query capability */
		query?: Array<string> | null;
		/** Sharing dataset capability */
		share?: Array<string> | null;
		/** Starred queries capability */
		starredQueries?: Array<string> | null;
		/** Data Trimming and Deletion capability */
		trim?: Array<string> | null;
		/** Field Vacuuming capability */
		vacuum?: Array<string> | null;
		/** Virtual fields capability */
		virtualFields?: Array<string> | null;
	};
};

export type AxiomOrgCapabilities = {
	/** Annotations capability */
	annotations?: Array<string> | null;
	/** API tokens capability */
	apiTokens?: Array<string> | null;
	/** Audit Log capability */
	auditLog?: Array<string> | null;
	/** Billing capability */
	billing?: Array<string> | null;
	/** Dashboards capability */
	dashboards?: Array<string> | null;
	/** Datasets capability */
	datasets?: Array<string> | null;
	/** Endpoints capability */
	endpoints?: Array<string> | null;
	/** Integrations capability */
	integrations?: Array<string> | null;
	/** Labels capability */
	labels?: Array<string> | null;
	/** Monitors capability */
	monitors?: Array<string> | null;
	/** Notifiers capability */
	notifiers?: Array<string> | null;
	/** Access control capability */
	rbac?: Array<string> | null;
	/** Shared access keys capability */
	sharedAccessKeys?: Array<string> | null;
	/** Users capability */
	users?: Array<string> | null;
	/** Views capability */
	views?: Array<string> | null;
};

/** Defines the available permissions for dataset operations */
export type AxiomRoleDatasetCapabilities = {
	[key: string]: {
		/** Controls the ability to ingest data into datasets */
		ingest?: Array<string> | null;
		/** Controls the ability to query and read data from datasets */
		query?: Array<string> | null;
		/** Controls the ability to share datasets with other users */
		share?: Array<string> | null;
		/** Controls the management of starred/saved queries */
		starredQueries?: Array<string> | null;
		/** Controls data trimming and deletion operations */
		trim?: Array<string> | null;
		/** Controls field vacuuming operations for storage optimization */
		vacuum?: Array<string> | null;
		/** Controls the management of virtual fields in datasets */
		virtualFields?: Array<string> | null;
	};
};

/** Defines organization-wide permissions and capabilities */
export type AxiomRoleOrgCapabilities = {
	/** Controls the management of annotations across the organization */
	annotations?: Array<string> | null;
	/** Controls the management of API tokens for authentication */
	apiTokens?: Array<string> | null;
	/** Controls access to organization audit logs */
	auditLog?: Array<string> | null;
	/** Controls access to billing information and settings */
	billing?: Array<string> | null;
	/** Controls the management of organization dashboards */
	dashboards?: Array<string> | null;
	/** Controls the management of organization datasets */
	datasets?: Array<string> | null;
	/** Controls the management of API endpoints */
	endpoints?: Array<string> | null;
	/** Controls the management of third-party integrations */
	integrations?: Array<string> | null;
	/** Controls the management of labels */
	labels?: Array<string> | null;
	/** Controls the management of monitoring */
	monitors?: Array<string> | null;
	/** Controls the management of notification settings */
	notifiers?: Array<string> | null;
	/** Controls access to role-based access control settings */
	rbac?: Array<string> | null;
	/** Controls the management of shared access keys */
	sharedAccessKeys?: Array<string> | null;
	/** Controls user management within the organization */
	users?: Array<string> | null;
	/** Controls the management of data views */
	views?: Array<string> | null;
};

/** Defines the available permissions for view operations */
export type AxiomRoleViewCapabilities = {
	[key: string]: {
		/** Controls the ability to query and read data from views */
		query?: Array<string> | null;
		/** Controls the ability to share views with other users */
		share?: Array<string> | null;
	};
};

export type AxiomViewCapabilities = {
	[key: string]: {
		/** Query capability */
		query?: Array<string> | null;
		/** Sharing view capability */
		share?: Array<string> | null;
	};
};

export type AxiomOperationInputs = {
	'annotations.create': {
		/** array<string> of dataset names for which the annotation appears on charts */
		datasets: Array<string>;
		/** Explanation of the event the annotation marks on the charts */
		description?: string;
		/** End time of the annotation */
		endTime?: string;
		/** Time the annotation marks on the charts. If you don't include this field, Axiom assigns the time of the API request to the annotation. */
		time?: string;
		/** Summary of the annotation that appears on the charts */
		title?: string;
		/** Type of the event marked by the annotation. Use only alphanumeric characters or hyphens. For example, "production-deployment". */
		type: string;
		/** URL relevant for the event marked by the annotation. For example, link to GitHub pull request. */
		url?: string;
	};
	'annotations.delete': {
		/** Unique ID of the annotation */
		id: string;
	};
	'annotations.get': {
		/** Unique ID of the annotation */
		id: string;
	};
	'annotations.list': {
		/** Optional: Filter for dataset names. */
		datasets?: Array<string>;
		/** Optional: Filter for annotation types. Omit or leave empty to include all types. */
		types?: Array<string>;
		/** Optional: Filter for events after this date. Use RFC3339 time format. */
		start?: string;
		/** Optional: Filter for events before this date. Use RFC3339 time format. */
		end?: string;
	};
	'annotations.update': {
		/** Unique ID of the annotation */
		id: string;
		/** array<string> of dataset names for which the annotation appears on charts */
		datasets?: Array<string>;
		/** Explanation of the event the annotation marks on the charts */
		description?: string;
		/** End time of the annotation */
		endTime?: string;
		/** Time the annotation marks on the charts. If you don't include this field, Axiom assigns the time of the API request to the annotation. */
		time?: string;
		/** Summary of the annotation that appears on the charts */
		title?: string;
		/** Type of the event marked by the annotation. Use only alphanumeric characters or hyphens. For example, "production-deployment". */
		type?: string;
		/** URL relevant for the event marked by the annotation. For example, link to GitHub pull request. */
		url?: string;
	};
	'dashboards.charts.update': {
		uid: string;
		chartId: string;
		/** JSON merge patch applied to the existing chart. If id is present, it must match the chartId path parameter. */
		chart: AxiomDashboardChartPatchDocumentInput;
		message?: string;
		overwrite?: boolean;
		/** Exact save version, required when overwrite is false: pass the `version` a dashboard read returned. Axiom's versions are 64-bit integers. On Node 22 or later, one above 2^53 comes back as a string of digits and goes out as the same JSON number; an older runtime reads it rounded and refuses to send it, so pass overwrite: true there. */
		version?: number | string;
	};
	'dashboards.create': {
		dashboard: AxiomDashboardDocumentInput;
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
		message?: string;
		overwrite?: boolean;
		/** Stable external dashboard identifier (org-scoped unique). */
		uid?: string;
		/** Exact save version, required when overwrite is false: pass the `version` a dashboard read returned. Axiom's versions are 64-bit integers. On Node 22 or later, one above 2^53 comes back as a string of digits and goes out as the same JSON number; an older runtime reads it rounded and refuses to send it, so pass overwrite: true there. */
		version?: number | string;
	};
	'dashboards.delete': {
		uid: string;
	};
	'dashboards.get': {
		uid: string;
		/** Exclude resolved label objects from the dashboard response. The labelIds field is still returned. */
		exclude?: 'labels';
	};
	'dashboards.list': {
		limit?: number;
		offset?: number;
		/** Exclude resolved label objects from each dashboard response. The labelIds field is still returned. */
		exclude?: 'labels';
		/** Return dashboards assigned every specified label ID. */
		labelIds?: Array<string>;
	};
	'dashboards.update': {
		uid: string;
		dashboard: AxiomDashboardDocumentInput;
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
		message?: string;
		overwrite?: boolean;
		/** Exact save version, required when overwrite is false: pass the `version` a dashboard read returned. Axiom's versions are 64-bit integers. On Node 22 or later, one above 2^53 comes back as a string of digits and goes out as the same JSON number; an older runtime reads it rounded and refuses to send it, so pass overwrite: true there. */
		version?: number | string;
	};
	'datasets.create': {
		/** Referrer slug */
		referrer?: string;
		/** Dataset description */
		description?: string;
		/** Edge deployment of the dataset */
		edgeDeployment?: string;
		/** The kind of the dataset */
		kind?:
			| 'otel:metrics:v1'
			| 'otel:traces:v1'
			| 'otel:logs:v1'
			| 'axiom:events:v1';
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
		/** Dataset unique name */
		name: string;
		/** Number of days to retain data in the dataset */
		retentionDays?: number;
		/** Ignored. Axiom derives this value from `retentionDays`. */
		useRetentionPeriod?: boolean;
	};
	'datasets.delete': {
		dataset_id: string;
	};
	'datasets.fields.delete': {
		dataset_id: string;
		field_id: string;
	};
	'datasets.fields.deleteMany': {
		dataset_id: string;
		fields: Array<string>;
	};
	'datasets.fields.get': {
		dataset_id: string;
		field_id: string;
	};
	'datasets.fields.list': {
		dataset_id: string;
	};
	'datasets.fields.update': {
		dataset_id: string;
		field_id: string;
		/** Description of the field */
		description?: string;
		/** Whether the field is hidden */
		hidden?: boolean;
		/** Name of the field */
		name: string;
		/** Type of the field */
		type: string;
		/** Unit of the field */
		unit?: string;
	};
	'datasets.get': {
		dataset_id: string;
		/** Exclude resolved label objects from the dataset response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
	};
	'datasets.ingest': {
		/** Name of the dataset to ingest into. */
		dataset_id: string;
		/** The name of the field to use as the timestamp. If not specified, the timestamp will be the time the event was received by Axiom. */
		timestampField?: string;
		/** The date-time format of the timestamp field. The reference time is `Mon Jan 2 15:04:05 -0700 MST 2006`, as specified in https://pkg.go.dev/time/?tab=doc#Parse */
		timestampFormat?: string;
		/** An optional JSON encoded object with additional labels to add to all events in the request */
		eventLabels?: string;
		/** Events to ingest, one JSON object per event. A `_time` field sets the event time. */
		events: Array<Record<string, AxiomJsonValue>>;
	};
	'datasets.list': {
		/** Exclude resolved label objects from each dataset response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
		/** Filter by label names in your organization. Repeat the parameter for multiple names, for example ?label=prod&label=team-a. Names match case-insensitively after whitespace normalization; duplicates count once. Commas are part of a name, not separators. Reading resources never creates missing labels. */
		label?: Array<string>;
		/** How to combine label names: any (the default) requires at least one requested label on a resource; all requires every requested label on that same resource. For example, ?label=prod&label=team-a matches either label, while ?label=prod&label=team-a&labelMatch=all requires both. Unknown names have… */
		labelMatch?: 'any' | 'all';
		/** Return datasets assigned every specified label ID. When combined with label names, both filters must match; labelMatch applies only to names. */
		labelIds?: Array<string>;
	};
	'datasets.mapFields.create': {
		dataset_id: string;
		name: string;
	};
	'datasets.mapFields.delete': {
		dataset_id: string;
		map_field_name: string;
	};
	'datasets.mapFields.list': {
		dataset_id: string;
	};
	'datasets.mapFields.replace': {
		dataset_id: string;
		body: AxiomMapFieldsInput;
	};
	'datasets.trim': {
		/** Unique name of the dataset. */
		dataset_name: string;
		maxDuration: string;
	};
	'datasets.update': {
		dataset_id: string;
		description?: string;
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
		/** Number of days to retain data in the dataset */
		retentionDays?: number;
		/** Ignored. Axiom derives this value from `retentionDays`. */
		useRetentionPeriod?: boolean;
	};
	'datasets.vacuum': {
		dataset_id: string;
	};
	'groups.create': {
		/** Detailed description of the group's purpose and scope */
		description?: string;
		/** List of user IDs that are assigned to this group */
		members?: Array<string>;
		/** Unique name identifier for the group */
		name: string;
		/** IDs of the roles assigned to the group. Use a custom role ID or a built-in role ID: `axiom-owner`, `axiom-admin`, `axiom-user`, `axiom-read-only`, or `axiom-none`. */
		roles?: Array<string>;
	};
	'groups.delete': {
		/** Unique identifier of the group to delete */
		id: string;
	};
	'groups.get': {
		/** Unique identifier of the group to retrieve */
		id: string;
	};
	'groups.list': Record<string, never>;
	'groups.update': {
		/** Unique identifier of the group to update */
		id: string;
		/** Detailed description of the group's purpose and scope */
		description?: string;
		/** List of user IDs that are assigned to this group */
		members?: Array<string>;
		/** Unique name identifier for the group */
		name: string;
		/** IDs of the roles assigned to the group. Use a custom role ID or a built-in role ID: `axiom-owner`, `axiom-admin`, `axiom-user`, `axiom-read-only`, or `axiom-none`. */
		roles?: Array<string>;
	};
	'labels.assignments.list': {
		targets: Array<AxiomLabelAssignmentTargetInput>;
	};
	'labels.assignments.replace': {
		labelIds: Array<AxiomLabelIDInput>;
		target: AxiomLabelAssignmentTargetInput;
	};
	'labels.create': {
		color?: AxiomLabelColorInput;
		description?: string | null;
		name: string;
	};
	'labels.delete': {
		id: string;
	};
	'labels.get': {
		id: string;
	};
	'labels.list': {
		/** Filter labels by name. */
		name?: string;
	};
	'labels.update': {
		id: string;
		color?: AxiomLabelColorInput;
		description?: string | null;
		name: string;
	};
	'metrics.list': {
		/** The dataset to retrieve metrics from */
		dataset: string;
		/** Start time for timeframe to return (RFC3339 format) */
		start: string;
		/** End time for timeframe to return (RFC3339 format) */
		end: string;
	};
	'metrics.search': {
		/** The dataset to search for metrics in */
		dataset: string;
		/** Start time for timeframe to search (RFC3339 format) */
		start: string;
		/** End time for timeframe to search (RFC3339 format) */
		end: string;
		/** Also search metrics that have been ingested but not yet flushed to durable storage */
		searchIngest?: boolean;
		/** The tag value to search for matching metrics. Accepts any non-null JSON scalar: string, number, or boolean. */
		value: string | number | boolean;
	};
	'metrics.tags.list': {
		/** The dataset to retrieve tags from */
		dataset: string;
		/** Start time for timeframe to return (RFC3339 format) */
		start: string;
		/** End time for timeframe to return (RFC3339 format) */
		end: string;
	};
	'metrics.tags.listForMetric': {
		/** The dataset to retrieve metric tags from */
		dataset: string;
		/** The metric name to retrieve tags for */
		metric: string;
		/** Start time for timeframe to return (RFC3339 format) */
		start: string;
		/** End time for timeframe to return (RFC3339 format) */
		end: string;
	};
	'metrics.tags.listValues': {
		/** The dataset to retrieve tag values from */
		dataset: string;
		/** The tag name to retrieve values for */
		tag: string;
		/** Start time for timeframe to return (RFC3339 format) */
		start: string;
		/** End time for timeframe to return (RFC3339 format) */
		end: string;
	};
	'metrics.tags.listValuesForMetric': {
		/** The dataset to retrieve metric tag values from */
		dataset: string;
		/** The metric name to retrieve tag values for */
		metric: string;
		/** The tag name to retrieve values for */
		tag: string;
		/** Start time for timeframe to return (RFC3339 format) */
		start: string;
		/** End time for timeframe to return (RFC3339 format) */
		end: string;
	};
	'monitors.create': {
		/** Whether to alert when no data is received */
		alertOnNoData?: boolean;
		/** APL (Axiom Processing Language) query string used for monitoring. This query defines what data to analyze and how to process it. At least one of aplQuery or mplQuery must be provided. */
		aplQuery?: string;
		/** NewValues monitors only. Before the first evaluation, the values the query returns over this many days are recorded as seen, so they do not alert. Must not exceed lookbackDays. 0 disables the backfill. */
		backfillDays?: number;
		/** Name of the column to monitor */
		columnName?: string;
		/** Number of days to compare for anomaly detection */
		compareDays?: number;
		/** Detailed description of the monitor's purpose */
		description?: string;
		/** Whether the monitor is currently disabled */
		disabled?: boolean;
		/** Timestamp until when the monitor should remain disabled */
		disabledUntil?: string | null;
		/** Whether to include a query chart in triggered notifications */
		includeChart?: boolean;
		/** How frequently the monitor should run, in minutes. Minimum value is 1 minute. */
		intervalMinutes?: number;
		/** NewValues monitors only. A value counts as new when it was not seen in this many days. */
		lookbackDays?: number;
		/** MPL (Metrics Processing Language) query string for metrics-based monitoring. Use this as an alternative to aplQuery for metrics datasets. At least one of aplQuery or mplQuery must be provided. */
		mplQuery?: string;
		/** Name of the monitor */
		name: string;
		/** List of notifier IDs that will receive alerts. Notifiers can be email, Slack, webhook endpoints, etc. */
		notifierIds?: Array<string>;
		/** Whether to group notifications */
		notifyByGroup?: boolean;
		/** Whether to send notifications on every check */
		notifyEveryRun?: boolean;
		/** Comparison operator for threshold checks: - Below: Trigger when value < threshold - BelowOrEqual: Trigger when value <= threshold - Above: Trigger when value > threshold - AboveOrEqual: Trigger when value >= threshold - AboveOrBelow: Trigger when value is outside a range */
		operator?:
			| 'Below'
			| 'BelowOrEqual'
			| 'Above'
			| 'AboveOrEqual'
			| 'AboveOrBelow';
		/** Time window to evaluate in each check, in minutes. For example, "last 5 minutes of data" */
		rangeMinutes?: number;
		/** Whether the alert can be manually resolved */
		resolvable?: boolean;
		/** Number of seconds to move each run's query window into the past, so data that arrives late is included. For example, with a value of 300, a run at 10:05 queries up to 10:00. */
		secondDelay?: number;
		/** Whether to skip resolved alerts */
		skipResolved?: boolean;
		/** Threshold value for triggering the alert */
		threshold?: number;
		/** Tolerance percentage for anomaly detection */
		tolerance?: number;
		/** NewValues monitors only, and required for them. The column of the query result whose values are checked for new ones. */
		trackedValue?: string;
		/** Number of runs among the last `triggerFromNRuns` runs, including the current one, that must meet the trigger condition for the monitor to trigger. The current run must always meet it. For example, set both fields to 3 to trigger only after 3 consecutive runs meet the condition. If unset or 0,… */
		triggerAfterNPositiveResults?: number;
		/** Number of most recent runs, including the current one, that the monitor looks at when deciding whether to trigger. Has no effect unless `triggerAfterNPositiveResults` is also set. Applies to Threshold and AnomalyDetection monitors. */
		triggerFromNRuns?: number;
		/** Type of monitoring check to perform: - Threshold: Compares a numeric value against a threshold - MatchEvent: Looks for specific events or patterns - AnomalyDetection: Identifies unusual patterns based on historical data - NewValues: Alerts when the trackedValue column of the query result holds a… */
		type: 'Threshold' | 'MatchEvent' | 'AnomalyDetection' | 'NewValues';
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
	};
	'monitors.delete': {
		/** Monitor ID. */
		id: string;
	};
	'monitors.get': {
		/** Monitor ID. */
		id: string;
		/** Exclude resolved label objects from the monitor response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
	};
	'monitors.history.list': {
		/** Monitor ID. */
		id: string;
		/** Start of the time range (RFC 3339). */
		startTime: string;
		/** End of the time range (RFC 3339). Must not be before `startTime`. */
		endTime: string;
		/** Kinds of item to list. `notification` lists the notifications sent. `run` lists the runs of the monitor, whether or not they sent a notification: one item per run, or one item per group for a monitor that groups its results, limited to the newest 1,000 in the time range. If you pass both, the… */
		kind?: Array<'notification' | 'run'>;
	};
	'monitors.list': {
		/** Exclude resolved label objects from each monitor response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
		/** Filter by label names in your organization. Repeat the parameter for multiple names, for example ?label=prod&label=team-a. Names match case-insensitively after whitespace normalization; duplicates count once. Commas are part of a name, not separators. Reading resources never creates missing labels. */
		label?: Array<string>;
		/** How to combine label names: any (the default) requires at least one requested label on a resource; all requires every requested label on that same resource. For example, ?label=prod&label=team-a matches either label, while ?label=prod&label=team-a&labelMatch=all requires both. Unknown names have… */
		labelMatch?: 'any' | 'all';
		/** Return monitors assigned every specified label ID. When combined with label names, both filters must match; labelMatch applies only to names. */
		labelIds?: Array<string>;
	};
	'monitors.update': {
		/** Monitor ID. */
		id: string;
		/** Whether to alert when no data is received */
		alertOnNoData?: boolean;
		/** APL (Axiom Processing Language) query string used for monitoring. This query defines what data to analyze and how to process it. At least one of aplQuery or mplQuery must be provided. */
		aplQuery?: string;
		/** NewValues monitors only. Before the first evaluation, the values the query returns over this many days are recorded as seen, so they do not alert. Must not exceed lookbackDays. 0 disables the backfill. */
		backfillDays?: number;
		/** Name of the column to monitor */
		columnName?: string;
		/** Number of days to compare for anomaly detection */
		compareDays?: number;
		/** Detailed description of the monitor's purpose */
		description?: string;
		/** Whether the monitor is currently disabled */
		disabled?: boolean;
		/** Timestamp until when the monitor should remain disabled */
		disabledUntil?: string | null;
		/** Whether to include a query chart in triggered notifications */
		includeChart?: boolean;
		/** How frequently the monitor should run, in minutes. Minimum value is 1 minute. */
		intervalMinutes?: number;
		/** NewValues monitors only. A value counts as new when it was not seen in this many days. */
		lookbackDays?: number;
		/** MPL (Metrics Processing Language) query string for metrics-based monitoring. Use this as an alternative to aplQuery for metrics datasets. At least one of aplQuery or mplQuery must be provided. */
		mplQuery?: string;
		/** Name of the monitor */
		name: string;
		/** List of notifier IDs that will receive alerts. Notifiers can be email, Slack, webhook endpoints, etc. */
		notifierIds?: Array<string>;
		/** Whether to group notifications */
		notifyByGroup?: boolean;
		/** Whether to send notifications on every check */
		notifyEveryRun?: boolean;
		/** Comparison operator for threshold checks: - Below: Trigger when value < threshold - BelowOrEqual: Trigger when value <= threshold - Above: Trigger when value > threshold - AboveOrEqual: Trigger when value >= threshold - AboveOrBelow: Trigger when value is outside a range */
		operator?:
			| 'Below'
			| 'BelowOrEqual'
			| 'Above'
			| 'AboveOrEqual'
			| 'AboveOrBelow';
		/** Time window to evaluate in each check, in minutes. For example, "last 5 minutes of data" */
		rangeMinutes?: number;
		/** Whether the alert can be manually resolved */
		resolvable?: boolean;
		/** Number of seconds to move each run's query window into the past, so data that arrives late is included. For example, with a value of 300, a run at 10:05 queries up to 10:00. */
		secondDelay?: number;
		/** Whether to skip resolved alerts */
		skipResolved?: boolean;
		/** Threshold value for triggering the alert */
		threshold?: number;
		/** Tolerance percentage for anomaly detection */
		tolerance?: number;
		/** NewValues monitors only, and required for them. The column of the query result whose values are checked for new ones. */
		trackedValue?: string;
		/** Number of runs among the last `triggerFromNRuns` runs, including the current one, that must meet the trigger condition for the monitor to trigger. The current run must always meet it. For example, set both fields to 3 to trigger only after 3 consecutive runs meet the condition. If unset or 0,… */
		triggerAfterNPositiveResults?: number;
		/** Number of most recent runs, including the current one, that the monitor looks at when deciding whether to trigger. Has no effect unless `triggerAfterNPositiveResults` is also set. Applies to Threshold and AnomalyDetection monitors. */
		triggerFromNRuns?: number;
		/** Type of monitoring check to perform: - Threshold: Compares a numeric value against a threshold - MatchEvent: Looks for specific events or patterns - AnomalyDetection: Identifies unusual patterns based on historical data - NewValues: Alerts when the trackedValue column of the query result holds a… */
		type: 'Threshold' | 'MatchEvent' | 'AnomalyDetection' | 'NewValues';
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
	};
	'notifiers.create': {
		/** true when the MCP server created this notifier */
		createdByAgent?: boolean;
		/** Whether repeated delivery failures disabled the notifier. False when a user snoozed it with disabledUntil. Ignored on requests */
		disabled?: boolean;
		/** ISO timestamp until which the notifier is disabled (null if enabled) */
		disabledUntil?: string;
		/** The delivery error that disabled the notifier. Empty for email notifiers and when disabled is false. Ignored on requests */
		lastError?: string;
		/** Human-readable name for the notifier */
		name: string;
		properties: AxiomNotifierPropertiesInput;
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
	};
	'notifiers.delete': {
		/** Notifier ID. */
		id: string;
	};
	'notifiers.get': {
		/** Notifier ID. */
		id: string;
		/** Exclude resolved label objects from the notifier response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
	};
	'notifiers.list': {
		/** Exclude resolved label objects from each notifier response. The labelIds and labelNames fields are still returned. */
		exclude?: 'labels';
		/** Filter by label names in your organization. Repeat the parameter for multiple names, for example ?label=prod&label=team-a. Names match case-insensitively after whitespace normalization; duplicates count once. Commas are part of a name, not separators. Reading resources never creates missing labels. */
		label?: Array<string>;
		/** How to combine label names: any (the default) requires at least one requested label on a resource; all requires every requested label on that same resource. For example, ?label=prod&label=team-a matches either label, while ?label=prod&label=team-a&labelMatch=all requires both. Unknown names have… */
		labelMatch?: 'any' | 'all';
	};
	'notifiers.update': {
		/** Notifier ID. */
		id: string;
		/** true when the MCP server created this notifier */
		createdByAgent?: boolean;
		/** Whether repeated delivery failures disabled the notifier. False when a user snoozed it with disabledUntil. Ignored on requests */
		disabled?: boolean;
		/** ISO timestamp until which the notifier is disabled (null if enabled) */
		disabledUntil?: string;
		/** The delivery error that disabled the notifier. Empty for email notifiers and when disabled is false. Ignored on requests */
		lastError?: string;
		/** Human-readable name for the notifier */
		name: string;
		properties: AxiomNotifierPropertiesInput;
		/** Existing label IDs; replaces assignments when supplied, clears with [], and preserves them when omitted or null. */
		labelIds?: Array<AxiomLabelIDInput>;
	};
	'orgs.create': {
		/** The default edge deployment of the organization. */
		edgeDeployment?: string;
		name: string;
	};
	'orgs.get': {
		id: string;
	};
	'orgs.list': Record<string, never>;
	'orgs.update': {
		id: string;
		name: string;
	};
	'query.runApl': {
		nocache?: boolean;
		/** Include a totals table (only supported in MetricsDB) */
		totals?: boolean;
		/** APL query string */
		apl: string;
		/** Pagination cursor */
		cursor?: string;
		/** The default limit to use when no limit is specified in the query. */
		defaultLimit?: number;
		/** The default order to use when no order is specified in the query. */
		defaultOrder?: Array<{
			desc?: boolean;
			field?: string;
		}>;
		/** End time for the query range */
		endTime?: string;
		/** Include cursor in response */
		includeCursor?: boolean;
		/** Defines if the _cursor field should be projected in the result */
		includeCursorField?: boolean;
		libraries?: Array<string>;
		/** Maximum number of groups to automatically bin into */
		maxBinAutoGroups?: number;
		queryOptions?: AxiomEdgeQueryOptionsInput;
		/** start and end time for the query, these must be specified as RFC3339 strings or using relative time expressions (e.g. now-1h, now-1d, now-1w, etc) */
		startTime?: string;
		/** Variables is an optional set of additional variables that are inserted into the APL */
		variables?: { [key: string]: Record<string, AxiomJsonValue> };
	};
	'query.runMpl': {
		/** Response format. If omitted, the Accept header is used for content negotiation. Defaults to metrics-v2 when neither is specified. */
		format?: 'metrics-v1' | 'metrics-v2' | 'metrics-v3' | 'metrics-v4';
		/** End time for the query range */
		endTime: string;
		/** The MPL query. */
		mpl: string;
		/** start and end time for the query, these must be specified as RFC3339 strings or using relative time expressions (e.g. now-1h, now-1d, now-1w, etc) */
		startTime: string;
	};
	'roles.create': {
		datasetCapabilities?: AxiomRoleDatasetCapabilitiesInput;
		/** Detailed description of the role's purpose and scope */
		description?: string;
		/** IDs of users assigned this role directly. Returned in responses and ignored in requests. To assign a role to a user, use the Update user role endpoint. */
		members?: Array<string>;
		/** Unique name identifier for the role */
		name: string;
		orgCapabilities?: AxiomRoleOrgCapabilitiesInput;
		viewCapabilities?: AxiomRoleViewCapabilitiesInput;
	};
	'roles.delete': {
		/** Unique identifier of the role to delete */
		id: string;
	};
	'roles.get': {
		/** Unique identifier of the role to retrieve */
		id: string;
	};
	'roles.list': Record<string, never>;
	'roles.update': {
		/** Unique identifier of the role to update */
		id: string;
		datasetCapabilities?: AxiomRoleDatasetCapabilitiesInput;
		/** Detailed description of the role's purpose and scope */
		description?: string;
		/** IDs of users assigned this role directly. Returned in responses and ignored in requests. To assign a role to a user, use the Update user role endpoint. */
		members?: Array<string>;
		/** Unique name identifier for the role */
		name: string;
		orgCapabilities?: AxiomRoleOrgCapabilitiesInput;
		viewCapabilities?: AxiomRoleViewCapabilitiesInput;
	};
	'starredQueries.create': {
		dataset?: string;
		kind: 'apl';
		metadata: { [key: string]: string };
		name: string;
		query: AxiomAPLRequestWithOptionsInput;
		who: string;
	};
	'starredQueries.delete': {
		id: string;
	};
	'starredQueries.get': {
		id: string;
	};
	'starredQueries.list': {
		limit?: number;
		offset?: number;
		/** Return only queries saved on this dataset. */
		dataset?: string;
		/** - If the value of `who` is your own user ID, the request returns queries saved by the authenticated user. - If the value of `who` is `team`, the request returns queries saved by other users in the organization. For example, `&who=team`. - If the value of `who` is `all`, the request returns… */
		who?: string;
		/** Return only queries whose name contains this string. Case-insensitive. */
		qs?: string;
	};
	'starredQueries.update': {
		id: string;
		dataset?: string;
		kind: 'apl';
		metadata: { [key: string]: string };
		name: string;
		query: AxiomAPLRequestWithOptionsInput;
		who: string;
	};
	'tokens.create': {
		datasetCapabilities?: AxiomDatasetCapabilitiesInput;
		/** Description of the token */
		description?: string;
		/** Expiration date of the token (ISO 8601 format) */
		expiresAt?: string | null;
		/** Name of the token */
		name: string;
		orgCapabilities?: AxiomOrgCapabilitiesInput;
		viewCapabilities?: AxiomViewCapabilitiesInput;
	};
	'tokens.delete': {
		id: string;
	};
	'tokens.get': {
		id: string;
	};
	'tokens.list': Record<string, never>;
	'tokens.regenerate': {
		id: string;
		/** Expiration date of the existing token (ISO 8601 format) */
		existingTokenExpiresAt: string;
		newToken?: AxiomCreateAPITokenInput;
		/** Expiration date of the new token (ISO 8601 format) */
		newTokenExpiresAt?: string | null;
	};
	'users.create': {
		/** Email address of the new user */
		email: string;
		/** Full name of the new user */
		name: string;
		/** Role to assign to the new user */
		role: string;
	};
	'users.delete': {
		id: string;
	};
	'users.get': {
		id: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': Record<string, never>;
	'users.updateCurrent': {
		/** New name for the user */
		name: string;
	};
	'users.updateRole': {
		id: string;
		/** Role identifier to assign to the user */
		role: string;
	};
	'views.create': {
		/** APL query that defines the view */
		aplQuery: string;
		/** Datasets the view queries. Axiom derives this from `aplQuery` and ignores it in requests. */
		datasets?: Array<string>;
		description?: string;
		/** Region of the source datasets; ignored in requests */
		edgeDeployment?: string;
		/** URL of the edge deployment; ignored in requests */
		edgeDeploymentUrl?: string;
		/** Name of the view. Use it as the view ID and to query the view like a dataset. */
		name: string;
		/** ID of the org that shared this resource, if it's shared */
		sharedByOrg?: string;
		/** The name of the org that shared this resource, if it's shared */
		sharedByOrgName?: string;
	};
	'views.delete': {
		/** Name of the view */
		id: string;
	};
	'views.get': {
		/** Name of the view */
		id: string;
	};
	'views.list': Record<string, never>;
	'views.update': {
		/** Name of the view */
		id: string;
		/** APL query that defines the view */
		aplQuery: string;
		/** Datasets the view queries. Axiom derives this from `aplQuery` and ignores it in requests. */
		datasets?: Array<string>;
		description?: string;
		/** Region of the source datasets; ignored in requests */
		edgeDeployment?: string;
		/** URL of the edge deployment; ignored in requests */
		edgeDeploymentUrl?: string;
		/** Name of the view. Use it as the view ID and to query the view like a dataset. */
		name: string;
		/** ID of the org that shared this resource, if it's shared */
		sharedByOrg?: string;
		/** The name of the org that shared this resource, if it's shared */
		sharedByOrgName?: string;
	};
	'virtualFields.create': {
		dataset: string;
		description?: string;
		expression: string;
		/** Name of the virtual field. Use letters, digits, underscores, and hyphens, starting and ending with a letter or digit. */
		name: string;
		type?: string;
		unit?: string;
	};
	'virtualFields.delete': {
		/** ID of the virtual field in the form `<dataset>.<name>` */
		id: string;
	};
	'virtualFields.get': {
		/** ID of the virtual field in the form `<dataset>.<name>` */
		id: string;
	};
	'virtualFields.list': {
		/** Name of the dataset */
		dataset: string;
	};
	'virtualFields.update': {
		/** ID of the virtual field in the form `<dataset>.<name>` */
		id: string;
		dataset: string;
		description?: string;
		expression: string;
		/** Name of the virtual field. Use letters, digits, underscores, and hyphens, starting and ending with a letter or digit. */
		name: string;
		type?: string;
		unit?: string;
	};
};

export type AxiomOperationOutputs = {
	'annotations.create': AxiomAnnotation;
	'annotations.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'annotations.get': AxiomAnnotation;
	'annotations.list': Array<AxiomAnnotation>;
	'annotations.update': AxiomAnnotation;
	'dashboards.charts.update': AxiomDashboardWriteResponse;
	'dashboards.create': AxiomDashboardWriteResponse;
	'dashboards.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.get': AxiomDashboardResource;
	'dashboards.list': Array<AxiomDashboardResource>;
	'dashboards.update': AxiomDashboardWriteResponse;
	'datasets.create': AxiomDataset;
	'datasets.delete': AxiomJobCreateResponse;
	'datasets.fields.delete': AxiomDeleteDatasetFieldsResult;
	'datasets.fields.deleteMany': AxiomDeleteDatasetFieldsResult;
	'datasets.fields.get': AxiomDatasetField;
	'datasets.fields.list': Array<AxiomDatasetField>;
	'datasets.fields.update': AxiomDatasetField;
	'datasets.get': AxiomDataset;
	'datasets.ingest': AxiomIngestStatus;
	'datasets.list': Array<AxiomDataset>;
	'datasets.mapFields.create': AxiomMapField;
	'datasets.mapFields.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'datasets.mapFields.list': AxiomMapFields;
	'datasets.mapFields.replace': AxiomMapFields;
	'datasets.trim': {
		/** ID of the trim job */
		jobID?: string | null;
	};
	'datasets.update': AxiomDataset;
	'datasets.vacuum': AxiomJobCreateResponse;
	'groups.create': AxiomGroupWithID;
	'groups.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': AxiomGroupWithID;
	'groups.list': Array<AxiomGroupWithID>;
	'groups.update': AxiomGroupWithID;
	'labels.assignments.list': Array<AxiomLabelAssignmentResult>;
	'labels.assignments.replace': AxiomLabelAssignmentResult;
	'labels.create': AxiomLabelSummary;
	'labels.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'labels.get': AxiomLabelDetails;
	'labels.list': Array<AxiomLabelSummary>;
	'labels.update': AxiomLabelSummary;
	'metrics.list': Array<string>;
	'metrics.search': { [key: string]: Array<string> };
	'metrics.tags.list': Array<string>;
	'metrics.tags.listForMetric': Array<string>;
	'metrics.tags.listValues': Array<AxiomJsonValue>;
	'metrics.tags.listValuesForMetric': Array<AxiomJsonValue>;
	'monitors.create': AxiomMonitorWithId;
	'monitors.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'monitors.get': AxiomMonitorWithId;
	'monitors.history.list': Array<AxiomAlertHistory>;
	'monitors.list': Array<AxiomMonitorWithId>;
	'monitors.update': AxiomMonitorWithId;
	'notifiers.create': AxiomNotifierWithId;
	'notifiers.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'notifiers.get': AxiomNotifierWithId;
	'notifiers.list': Array<AxiomNotifierWithId>;
	'notifiers.update': AxiomNotifierWithId;
	'orgs.create': AxiomOrg;
	'orgs.get': AxiomOrg;
	'orgs.list': Array<AxiomOrg>;
	'orgs.update': AxiomOrg;
	'query.runApl': AxiomEdgeAplResult;
	'query.runMpl': AxiomMetricsResult;
	'roles.create': AxiomRoleWithID;
	'roles.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'roles.get': AxiomRoleWithID;
	'roles.list': Array<AxiomRoleWithID>;
	'roles.update': AxiomRoleWithID;
	'starredQueries.create': AxiomStarredQueryWithId;
	'starredQueries.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'starredQueries.get': AxiomStarredQueryWithId;
	'starredQueries.list': Array<AxiomStarredQueryWithId>;
	'starredQueries.update': AxiomStarredQueryWithId;
	'tokens.create': AxiomCreateAPITokenResponse;
	'tokens.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'tokens.get': AxiomAPIToken;
	'tokens.list': Array<AxiomAPIToken>;
	'tokens.regenerate': AxiomCreateAPITokenResponse;
	'users.create': AxiomUser;
	'users.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': AxiomUser;
	'users.getCurrent': AxiomUser;
	'users.list': Array<AxiomUser>;
	'users.updateCurrent': AxiomUser;
	'users.updateRole': AxiomUser;
	'views.create': AxiomView;
	'views.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'views.get': AxiomView;
	'views.list': Array<AxiomView>;
	'views.update': AxiomView;
	'virtualFields.create': AxiomVirtualFieldWithId;
	'virtualFields.delete': {
		/** Axiom accepted the call; it answered with no body. */
		success: true;
	};
	'virtualFields.get': AxiomVirtualFieldWithId;
	'virtualFields.list': Array<AxiomVirtualFieldWithId>;
	'virtualFields.update': AxiomVirtualFieldWithId;
};
