// Generated from Tableau's OpenAPI spec (https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html,
// fetched 2026-12-08); tableau-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type TableauJsonValue =
	| null
	| boolean
	| number
	| string
	| TableauJsonValue[]
	| { [key: string]: TableauJsonValue | undefined };

export const TABLEAU_OPERATION_IDS = [
	'collections.create',
	'collections.delete',
	'collections.deleteMany',
	'collections.get',
	'collections.items.addMany',
	'collections.items.list',
	'collections.items.removeMany',
	'collections.items.reorder',
	'collections.list',
	'collections.updateMany',
	'content.search',
	'content.suggest',
	'customDomains.createSettings',
	'customDomains.deleteSettings',
	'customDomains.get',
	'customDomains.getSettings',
	'customDomains.updateSettings',
	'customViews.delete',
	'customViews.get',
	'customViews.list',
	'customViews.update',
	'dataSources.connections.list',
	'dataSources.delete',
	'dataSources.download',
	'dataSources.get',
	'dataSources.list',
	'dataSources.publish',
	'dataSources.refresh',
	'dataSources.revisions.delete',
	'dataSources.revisions.list',
	'dataSources.update',
	'extensions.blockList.create',
	'extensions.blockList.delete',
	'extensions.blockList.get',
	'extensions.blockList.list',
	'extensions.connections.create',
	'extensions.connections.delete',
	'extensions.connections.get',
	'extensions.connections.list',
	'extensions.connections.update',
	'extensions.safeList.create',
	'extensions.safeList.delete',
	'extensions.safeList.get',
	'extensions.safeList.list',
	'extensions.safeList.update',
	'extensions.serverAnalytics.get',
	'extensions.serverAnalytics.update',
	'extensions.serverDashboard.get',
	'extensions.serverDashboard.update',
	'extensions.siteAnalytics.get',
	'extensions.siteAnalytics.update',
	'extensions.siteDashboard.get',
	'extensions.siteDashboard.update',
	'extensions.workbookConnections.get',
	'extensions.workbookConnections.list',
	'extensions.workbookConnections.remove',
	'extensions.workbookConnections.set',
	'extractTasks.get',
	'extractTasks.list',
	'extractTasks.run',
	'flows.delete',
	'flows.download',
	'flows.get',
	'flows.list',
	'flows.publish',
	'flows.run',
	'flows.runs.get',
	'flows.runs.list',
	'flows.tasks.get',
	'flows.tasks.list',
	'flows.tasks.run',
	'flows.update',
	'groups.create',
	'groups.delete',
	'groups.list',
	'groups.members.add',
	'groups.members.list',
	'groups.members.remove',
	'groups.update',
	'identityPools.authentication.create',
	'identityPools.authentication.delete',
	'identityPools.authentication.list',
	'identityPools.authentication.update',
	'identityPools.create',
	'identityPools.delete',
	'identityPools.get',
	'identityPools.list',
	'identityPools.update',
	'identityStores.create',
	'identityStores.delete',
	'identityStores.list',
	'jobs.cancel',
	'jobs.get',
	'jobs.list',
	'knowledge.edges.search',
	'knowledge.graphs.list',
	'knowledge.nodes.get',
	'knowledge.nodes.getImpact',
	'knowledge.nodes.getLineage',
	'knowledge.nodes.search',
	'knowledge.preferences.create',
	'knowledge.preferences.delete',
	'knowledge.preferences.search',
	'knowledge.preferences.searchForNode',
	'knowledge.preferences.update',
	'knowledge.sources.search',
	'knowledge.suggestions.search',
	'projects.create',
	'projects.delete',
	'projects.list',
	'projects.update',
	'pulse.alerts.list',
	'pulse.definitions.create',
	'pulse.definitions.delete',
	'pulse.definitions.get',
	'pulse.definitions.getMany',
	'pulse.definitions.list',
	'pulse.definitions.listMetrics',
	'pulse.definitions.listTags',
	'pulse.definitions.update',
	'pulse.entitlements.get',
	'pulse.images.generate',
	'pulse.insights.explore',
	'pulse.insights.getBan',
	'pulse.insights.getBasic',
	'pulse.insights.getBreakdown',
	'pulse.insights.getBrief',
	'pulse.insights.getDetail',
	'pulse.insights.getPeriods',
	'pulse.insights.getSpringboard',
	'pulse.metrics.create',
	'pulse.metrics.createTag',
	'pulse.metrics.delete',
	'pulse.metrics.deleteTag',
	'pulse.metrics.get',
	'pulse.metrics.getMany',
	'pulse.metrics.getOrCreate',
	'pulse.metrics.listFollowed',
	'pulse.metrics.listRecommended',
	'pulse.metrics.update',
	'pulse.preferences.get',
	'pulse.preferences.update',
	'pulse.subscriptions.countFollowers',
	'pulse.subscriptions.create',
	'pulse.subscriptions.createMany',
	'pulse.subscriptions.delete',
	'pulse.subscriptions.get',
	'pulse.subscriptions.getMany',
	'pulse.subscriptions.list',
	'schedules.delete',
	'schedules.get',
	'schedules.list',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.update',
	'usage.get',
	'usage.getMany',
	'users.create',
	'users.delete',
	'users.get',
	'users.groups.list',
	'users.list',
	'users.update',
	'views.delete',
	'views.downloadCrosstab',
	'views.downloadCsv',
	'views.downloadImage',
	'views.downloadPdf',
	'views.get',
	'views.list',
	'views.listForWorkbook',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.test',
	'webhooks.update',
	'workbooks.connections.list',
	'workbooks.delete',
	'workbooks.download',
	'workbooks.downloadPdf',
	'workbooks.downloadPowerPoint',
	'workbooks.get',
	'workbooks.list',
	'workbooks.listForUser',
	'workbooks.publish',
	'workbooks.refresh',
	'workbooks.revisions.list',
	'workbooks.update',
] as const;

export type TableauOperationId = (typeof TABLEAU_OPERATION_IDS)[number];

export type TableauTableauAnalyticsextensionsV1ConnectionBriefInput = {
	/** Required. The title of the connection. */
	connection_name?: string;
	/** Required. The kind of service responding to analytics extension requests. The value can be: TABPY, for a [Tableau TabPy](https://github.com/tableau/TabPy) server; GENERIC_API for your custom service that complies with the [Analytics Extensions API… */
	connection_type?:
		| 'UNDEFINED'
		| 'TABPY'
		| 'RSERVE'
		| 'EINSTEIN_DISCOVERY'
		| 'GENERIC_API'
		| 'RSERVE_HTTP';
};

export type TableauTableauAuthnV1OidcConfigInput = {
	/** Required. Token endpoint authentication method. */
	client_authentication?: string;
	/** Required. Provider client ID that the IdP has assigned to Tableau Server. */
	client_id?: string;
	/** Required. Provider client secret. This is a token that is used by Tableau Server to verify the authenticity of the response from the IdP. This value should be kept securely. */
	client_secret?: string;
	/** Required. Provider configuration URL. Specifies the location of the provider configuration discovery document that contains the OpenID provider metadata. */
	config_url?: string;
	/** Wait time (in seconds) for connecting to the IdP. */
	connection_timeout?: number;
	/** Custom scope user-related value to query the IdP. */
	custom_scope?: string;
	/** Set value to `true` if you want to enable single logout (SLO). Added in API 3.27. */
	enable_slo?: boolean;
	/** List of essential Authentication Context Reference Class values used for authentication. */
	essential_acr_values?: string;
	/** Required. Claim for retrieving user ID from the OIDC token. */
	id_claim?: string;
	/** Set value to `true` only if the following are true: - You are using email addresses as usernames in Tableau Server - You have provisioned users in the IdP with multiple domains - And you want to ignore the domain name portion of the email claim from the IdP. */
	ignore_domain?: boolean;
	/** Set value to `true` if the IdP does not support JWK validation. */
	ignore_jwk?: boolean;
	/** Prompts the user for re-authentication and consent. */
	prompt?: string;
	/** Wait time (in seconds) for data from the IdP. */
	read_timeout?: number;
	/** Required. Claim for retrieving username from the OIDC token. */
	username_claim?: string;
	/** List of voluntary Authentication Context Reference Class values used for authentication. */
	voluntary_acr_values?: string;
};

export type TableauTableauCollectionsserviceBatchUpdateCollectionModelInput = {
	/** (Optional) New description for the collection. */
	description?: string;
	/** The LUID of the collection to be modifed. */
	luid: string;
	/** (Optional) New name for the collection. */
	name?: string;
	/** (Optional) The LUID of the new owner for the collection. */
	ownerLuid?: string;
};

/** A list of the items to add to or remove from a collection. */
export type TableauTableauCollectionsserviceCollectionAddItemModelInput = {
	/** The LUID of the item to add or remove. */
	contentLuid?: string;
	/** The name of the item to add or remove. */
	contentName?: string;
	/** The content type of the item to add or remove. */
	contentType?: string;
};

/** A list of item orderings to reorder collection items */
export type TableauTableauCollectionsserviceCollectionOrderItemModelInput = {
	/** The id (luid) of the item to reorder */
	itemId?: string;
	/** The id (luid) of the item to move after for reordering */
	itemIdToMoveAfter?: string;
	/** The content type of the item to reorder */
	itemType?: string;
	/** The content type of the item to move after for reordering */
	itemTypeToMoveAfter?: string;
};

/** A dashboard extension that is blocked from running on a server. */
export type TableauTableauExtensionsDashboardV1BlockListItemInput = {
	block_list_item_luid?: string;
	/** Location of the dashboard extension to be blocked from a site. */
	url?: string;
};

/** A dashboard extension that is allowed to run on a site. */
export type TableauTableauExtensionsDashboardV1SafeListItemInput = {
	/** When true, the extension has access to underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
	allow_full_data?: boolean;
	/** When true, the user will be prompted to grant an extension access to the underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
	prompt_needed?: boolean;
	safe_list_item_luid?: string;
	/** Location (URL) of the dashboard extension to be allowed on a site. */
	url?: string;
};

export type TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInput =
	{
		/** Metadata describing the metric definition, period, and filters used for rendering. */
		metricMetadata: TableauTableauImageserviceV1MetricMetadataInput;
		/** Vega-Lite JSON specification for rendering the metric sparkline, generated by the springboard bundle. */
		viz: TableauJsonValue;
		/** Insight content used in the generated metric card image. */
		insights: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightsInput;
		/** Alerts associated with the metric card. */
		alerts?: Array<TableauTableauImageserviceV1GenerateMetricCardImageRequestInputAlertInput>;
		/** Data source labels associated with the metric card. */
		dataSourceLabels?: Array<TableauTableauImageserviceV1GenerateMetricCardImageRequestInputDataSourceLabelInput>;
		nestedAlert?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputAlertInput;
		nestedDataSourceLabel?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputDataSourceLabelInput;
		nestedInsight?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput;
		nestedInsights?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightsInput;
	};

export type TableauTableauImageserviceV1GenerateMetricCardImageRequestInputAlertInput =
	{
		/** Alert type. */
		type?: string;
	};

export type TableauTableauImageserviceV1GenerateMetricCardImageRequestInputDataSourceLabelInput =
	{
		/** Indicates whether the label is severe. */
		isSevere?: boolean;
	};

export type TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput =
	{
		/** Insight markup text. */
		markup?: string;
		/** Insight facts data. */
		facts?: TableauJsonValue;
	};

export type TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightsInput =
	{
		/** POPC insight. */
		popc: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput;
		/** Top insight. */
		top: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput;
		/** Goal progress insight. */
		goalProgress?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput;
		/** Pace-to-goal insight. */
		paceToGoal?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInsightInput;
	};

/** Customization options for metric card image generation. */
export type TableauTableauImageserviceV1GenerateMetricCardImageRequestSettingsInput =
	{
		/** Scaling type for the generated image (`METRIC_CARD_IMAGE_SCALE_CSS` for CSS scale mode, `METRIC_CARD_IMAGE_SCALE_DEVICE` for device scale mode). */
		scale?: 'METRIC_CARD_IMAGE_SCALE_CSS' | 'METRIC_CARD_IMAGE_SCALE_DEVICE';
		/** Language code for localized message strings. */
		language?: string;
		/** Locale code for localized message strings. */
		locale?: string;
		/** Theme for the generated image (`THEME_LIGHT` for light theme, `THEME_DARK` for dark theme, `THEME_UNSPECIFIED` to use default behavior). */
		theme?: 'THEME_UNSPECIFIED' | 'THEME_LIGHT' | 'THEME_DARK';
		/** Width of the generated image, in pixels. */
		width?: number;
		/** Height of the generated image, in pixels. */
		height?: number;
	};

export type TableauTableauImageserviceV1LastXPeriodInput = {
	period?: number;
	period_type?: string;
	include_current_period?: boolean;
};

export type TableauTableauImageserviceV1MetricMetadataInput = {
	/** Name of the metric definition. */
	definitionName?: string;
	/** Measurement period configuration for the metric. */
	measurementPeriod?: TableauTableauImageserviceV1MetricMetadataMeasurementPeriodInput;
	/** Filters applied to the metric. */
	filters?: Array<TableauTableauImageserviceV1MetricMetadataFilterInput>;
	is_certified?: boolean;
	nestedMeasurementPeriod?: TableauTableauImageserviceV1MetricMetadataMeasurementPeriodInput;
	nestedCategoricalValue?: TableauTableauImageserviceV1MetricMetadataCategoricalValueInput;
	nestedFilter?: TableauTableauImageserviceV1MetricMetadataFilterInput;
};

export type TableauTableauImageserviceV1MetricMetadataCategoricalValueInput = {
	/** String filter value. */
	string_value?: string;
	/** Boolean filter value. */
	bool_value?: boolean;
	/** Null filter value indicator. */
	null_value?: 'NULL_VALUE';
};

export type TableauTableauImageserviceV1MetricMetadataFilterInput = {
	/** Field name to filter on. */
	field?: string;
	/** Filter operator. */
	operator?: string;
	/** Categorical values for the filter. */
	categorical_values?: Array<TableauTableauImageserviceV1MetricMetadataCategoricalValueInput>;
	values?: Array<string>;
	include_null?: boolean;
};

export type TableauTableauImageserviceV1MetricMetadataMeasurementPeriodInput = {
	/** Measurement granularity (for example, `GRANULARITY_BY_MONTH`). */
	granularity?: string;
	/** Measurement range (for example, `RANGE_LAST_COMPLETE`). */
	range?: string;
	last_x_period?: TableauTableauImageserviceV1LastXPeriodInput;
	specific_period?: TableauTableauImageserviceV1SpecificPeriodInput;
};

export type TableauTableauImageserviceV1SpecificPeriodInput = {
	date?: string;
	end_date?: string;
};

export type TableauTableauKnowledgeserviceDirectionInput =
	| 'outgoing'
	| 'incoming';

export type TableauTableauKnowledgeserviceSeverityInput =
	| 'high'
	| 'medium'
	| 'low';

export type TableauTableauKnowledgeserviceStatementInputInput = {
	/** The statement text. Length must be between 5 and 1000 characters, enforced at runtime by the server as a 400 (not a schema-level 422). The schema intentionally leaves this unconstrained so generated models mirror the server's models. */
	statement: string;
	/** Existing statement id. Omit when creating a new statement; supply on update to target a specific stored statement. */
	id?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1AbstractQuerySpecificationInput =
	{
		abstract_query_string?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1BasicSpecificationInput = {
	/** The filters applied to the metric. */
	filters?: Array<TableauTableauMetricqueryserviceTypesV1FilterInput>;
	measure?: TableauTableauMetricqueryserviceTypesV1MeasureInput;
	time_dimension?: TableauTableauMetricqueryserviceTypesV1TimeDimensionInput;
};

export type TableauTableauMetricqueryserviceTypesV1BenchmarkBreakdownOptionsInput =
	{
		limit?: number;
	};

export type TableauTableauMetricqueryserviceTypesV1CalculatedFilterFieldInput =
	{
		/** A Tableau calculation expression that defines the field to filter on. */
		calculation?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1CategoricalValueInput = {
	/** The boolean value of the categorical value. */
	bool_value?: boolean;
	/** The null value of the categorical value. */
	null_value?: 'NULL_VALUE';
	/** The string value of the categorical value. */
	string_value?: string;
};

export type TableauTableauMetricqueryserviceTypesV1CertificationInput = {
	is_certified?: boolean;
	modified_at?: string;
	modified_by?: string;
};

export type TableauTableauMetricqueryserviceTypesV1CompareConfigInput = {
	/** The configuration of the period of metric values being compared. */
	comparison?:
		| 'TIME_COMPARISON_UNSPECIFIED'
		| 'TIME_COMPARISON_NONE'
		| 'TIME_COMPARISON_PREVIOUS_PERIOD'
		| 'TIME_COMPARISON_YEAR_AGO_PERIOD'
		| 'TIME_COMPARISON_FISCAL_YEAR_AGO_PERIOD'
		| 'TIME_COMPARISON_BY_CONFIG';
	comparison_period_override?: Array<TableauTableauMetricqueryserviceTypesV1ComparisonPeriodOverrideInput>;
	/** A specific, fixed comparison period defined by explicit start and end dates. */
	specific_comparison?: TableauTableauMetricqueryserviceTypesV1SpecificComparisonInput;
};

export type TableauTableauMetricqueryserviceTypesV1ComparisonPeriodOverrideInput =
	{
		comparison_time?: TableauTableauMetricqueryserviceTypesV1TimeDimensionInput;
		/** The granularity of the period of metric values being compared. */
		granularity?:
			| 'GRANULARITY_UNSPECIFIED'
			| 'GRANULARITY_BY_YEAR'
			| 'GRANULARITY_BY_QUARTER'
			| 'GRANULARITY_BY_MONTH'
			| 'GRANULARITY_BY_WEEK'
			| 'GRANULARITY_BY_DAY'
			| 'GRANULARITY_BY_FISCAL_YEAR'
			| 'GRANULARITY_BY_FISCAL_QUARTER';
		reference_time?: TableauTableauMetricqueryserviceTypesV1TimeDimensionInput;
	};

export type TableauTableauMetricqueryserviceTypesV1ComparisonsInput = {
	comparisons?: Array<TableauTableauMetricqueryserviceTypesV1ComparisonsComparisonInput>;
	nestedComparison?: TableauTableauMetricqueryserviceTypesV1ComparisonsComparisonInput;
};

export type TableauTableauMetricqueryserviceTypesV1ComparisonsComparisonInput =
	{
		compare_config?: TableauTableauMetricqueryserviceTypesV1CompareConfigInput;
		/** The pointer to the primary form of time comparison returned for the metric. The outcome of the primary comparison is shown in the detail view for the metric. Default is 0. */
		index?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1ConditionFilterInput = {
	/** The field the condition filter operates on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean;
	/** The condition that determines which of the field's values pass the filter. */
	condition?: TableauTableauMetricqueryserviceTypesV1ConditionalFilterConditionInput;
	/** An alternate Tableau calculation expression to filter upon, used instead of the condition field. Supply either `condition` or `calculation`, not both. */
	calculation?: string;
};

export type TableauTableauMetricqueryserviceTypesV1ConditionalFilterConditionInput =
	{
		/** The display name (caption) of the field the condition evaluates. */
		field_caption?: string;
		/** The function to apply to the condition field. Includes aggregations (SUM, AVG, COUNT, and so on), date-part extractions (YEAR, MONTH, DAY, and so on), and date truncations (TRUNC_YEAR, TRUNC_MONTH, and so on). FUNCTION_AGG uses the field's default aggregation; FUNCTION_NONE uses the raw field value. */
		function?:
			| 'FUNCTION_UNSPECIFIED'
			| 'FUNCTION_SUM'
			| 'FUNCTION_AVG'
			| 'FUNCTION_MEDIAN'
			| 'FUNCTION_COUNT'
			| 'FUNCTION_COUNTD'
			| 'FUNCTION_MIN'
			| 'FUNCTION_MAX'
			| 'FUNCTION_STDEV'
			| 'FUNCTION_VAR'
			| 'FUNCTION_COLLECT'
			| 'FUNCTION_YEAR'
			| 'FUNCTION_QUARTER'
			| 'FUNCTION_MONTH'
			| 'FUNCTION_WEEK'
			| 'FUNCTION_DAY'
			| 'FUNCTION_TRUNC_YEAR'
			| 'FUNCTION_TRUNC_QUARTER'
			| 'FUNCTION_TRUNC_MONTH'
			| 'FUNCTION_TRUNC_WEEK'
			| 'FUNCTION_TRUNC_DAY'
			| 'FUNCTION_AGG'
			| 'FUNCTION_NONE';
		/** The comparison operator, expressed as a literal symbol. Valid values: `=`, `<>`, `>`, `<`, `>=`, `<=`. */
		comparison?: string;
		/** The value the aggregated field is compared against. */
		value?: TableauTableauMetricqueryserviceTypesV1DataValueInput;
	};

export type TableauTableauMetricqueryserviceTypesV1ContributorsOptionsInput = {
	limit?: number;
};

/** Specifies the data source columns containing the name of the month and the number of the day, week, month, quarter, and year that are associated with a given (Gregorian) calendar date of a custom calendar day. */
export type TableauTableauMetricqueryserviceTypesV1CustomCalendarConfigurationInput =
	{
		/** The name of the day of the year column. */
		day_of_year_field?: string;
		/** The name of column that contains the month name. */
		month_name_field?: string;
		/** The name of the day of the month of the year column. */
		month_of_year_field?: string;
		/** The name of the quarter column. */
		quarter_field?: string;
		/** The name of the column that contains the (Gregorian) calendar date. */
		reference_date_field?: string;
		/** The name of the week of the year column. */
		week_of_year_field?: string;
		/** The name of the year column. */
		year_field?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1DataValueInput = {
	/** A floating-point (decimal) value. */
	real?: number;
	/** An integer value. */
	integer?: number;
	/** A date or date-time value. */
	date?: string;
	/** A boolean (`true`/`false`) value. */
	boolean?: boolean;
	/** A string value. */
	string?: string;
	/** Represents an explicit null value. */
	null?: 'NULL_VALUE';
};

export type TableauTableauMetricqueryserviceTypesV1DatasourceInput = {
	/** The LUID for the datasource for a definition. */
	id?: string;
	id_type?:
		| 'DATASOURCE_ID_TYPE_UNSPECIFIED'
		| 'DATASOURCE_ID_TYPE_LUID'
		| 'DATASOURCE_ID_TYPE_WORKBOOK_DATASOURCE';
	vizql_session_id?: string;
};

export type TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecificationInput =
	{
		basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecificationInput;
		benchmark_sentiment_type?:
			| 'BENCHMARK_SENTIMENT_TYPE_UNSPECIFIED'
			| 'BENCHMARK_SENTIMENT_TYPE_NONE'
			| 'BENCHMARK_SENTIMENT_TYPE_ABOVE_THRESHOLD_IS_UNFAVORABLE'
			| 'BENCHMARK_SENTIMENT_TYPE_BELOW_THRESHOLD_IS_UNFAVORABLE';
		/** The granularity of the period of metric values being compared. */
		minimum_granularity?:
			| 'GRANULARITY_UNSPECIFIED'
			| 'GRANULARITY_BY_YEAR'
			| 'GRANULARITY_BY_QUARTER'
			| 'GRANULARITY_BY_MONTH'
			| 'GRANULARITY_BY_WEEK'
			| 'GRANULARITY_BY_DAY'
			| 'GRANULARITY_BY_FISCAL_YEAR'
			| 'GRANULARITY_BY_FISCAL_QUARTER';
		/** Optional custom name for the datasource benchmark. */
		name?: string;
		threshold_basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecificationInput;
		threshold_viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecificationInput;
		viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecificationInput;
	};

export type TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput =
	{
		abstract_query_specification?: TableauTableauMetricqueryserviceTypesV1AbstractQuerySpecificationInput;
		basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecificationInput;
		datasource?: TableauTableauMetricqueryserviceTypesV1DatasourceInput;
		/** If true, metrics related to a definition have a running total. If false, then totals are only for the defined time period of the measure. Defaults to false. Must be `false` when `temporality` is set to `TEMPORALITY_LATEST_POINT_IN_TIME`. */
		is_running_total?: boolean;
		viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecificationInput;
		/** Optional. Indicates whether the metric represents a cumulative aggregation over a time period or a latest point-in-time snapshot value. Omitting this field or sending `TEMPORALITY_UNSPECIFIED` is equivalent to `TEMPORALITY_OVER_TIME`. **Enum values:** - `TEMPORALITY_UNSPECIFIED` — Default value,… */
		temporality?:
			| 'TEMPORALITY_UNSPECIFIED'
			| 'TEMPORALITY_OVER_TIME'
			| 'TEMPORALITY_LATEST_POINT_IN_TIME';
	};

export type TableauTableauMetricqueryserviceTypesV1DimensionFilterFieldInput = {
	/** The display name (caption) of the dimension field to filter on. */
	field_caption?: string;
};

export type TableauTableauMetricqueryserviceTypesV1DimensionLinkInput = {
	/** The primary dimension field ID this link is associated with. Must reference a field in extension_options.allowed_dimensions. */
	field_id?: string;
	/** Display name for the link (e.g., 'View Regional Dashboard') */
	name?: string;
	urls?: Array<TableauTableauMetricqueryserviceTypesV1UrlValueInput>;
};

export type TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput = {
	/** _(Required)_ Specifies which data source dimensions can be used as filters by metrics created using the definition. Values included are a comma separated list of data source column names. */
	allowed_dimensions?: Array<string>;
	/** _(Required)_ Specifies the span of time time that can be used to calculate metrics created using the definition. */
	allowed_granularities?: Array<
		| 'GRANULARITY_UNSPECIFIED'
		| 'GRANULARITY_BY_YEAR'
		| 'GRANULARITY_BY_QUARTER'
		| 'GRANULARITY_BY_MONTH'
		| 'GRANULARITY_BY_WEEK'
		| 'GRANULARITY_BY_DAY'
		| 'GRANULARITY_BY_FISCAL_YEAR'
		| 'GRANULARITY_BY_FISCAL_QUARTER'
	>;
	/** A list of the candidate definition IDs of metrics that are considered for correlation. */
	correlation_candidate_definition_ids?: Array<string>;
	custom_calendar?: TableauTableauMetricqueryserviceTypesV1CustomCalendarConfigurationInput;
	/** The granularity of the period of metric values being compared. */
	items?:
		| 'GRANULARITY_UNSPECIFIED'
		| 'GRANULARITY_BY_YEAR'
		| 'GRANULARITY_BY_QUARTER'
		| 'GRANULARITY_BY_MONTH'
		| 'GRANULARITY_BY_WEEK'
		| 'GRANULARITY_BY_DAY'
		| 'GRANULARITY_BY_FISCAL_YEAR'
		| 'GRANULARITY_BY_FISCAL_QUARTER';
	/** The offset from today in days. Default is 0. */
	offset_from_today?: number;
	/** If true, calculates the offset from today and off_set_from_today is ignored. Default is false. */
	use_dynamic_offset?: boolean;
	/** Links that associate a definition's dimensions with external URLs. */
	dimension_links?: Array<TableauTableauMetricqueryserviceTypesV1DimensionLinkInput>;
};

/** When `operator` is OPERATOR_ADVANCED_CONFIG, set exactly one advanced filter variant (for example, `quantitative_date_filter`, `set_filter`, or `condition_filter`). For OPERATOR_EQUAL or OPERATOR_NOT_EQUAL, use `field` and `categorical_values` instead. */
export type TableauTableauMetricqueryserviceTypesV1FilterInput = {
	/** _(Required)_ An array listing the values of the field to be operated on when the filter is applied to the metric data. The type of each member can be one of string, boolean, or null. */
	categorical_values?: Array<TableauTableauMetricqueryserviceTypesV1CategoricalValueInput>;
	/** _(Required)_ The data source field that contains the values of metric filter options. */
	field?: string;
	/** If `true`, results will include null values. If `false`, null values will be excluded. */
	include_null?: boolean;
	/** _(Required)_ The operator of the filter. Determines if the filter includes or excludes the specified categorical values. */
	operator?:
		| 'OPERATOR_UNSPECIFIED'
		| 'OPERATOR_EQUAL'
		| 'OPERATOR_NOT_EQUAL'
		| 'OPERATOR_ADVANCED_CONFIG';
	/** A list of filter names used to specified the metric data to be returned. Available filter names are specified in the metric definition configuration. */
	values?: Array<string>;
	/** Filter by a condition or calculation expression. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	condition_filter?: TableauTableauMetricqueryserviceTypesV1ConditionFilterInput;
	/** String match filter (contains, starts with, ends with). Requires operator = OPERATOR_ADVANCED_CONFIG. */
	match_filter?: TableauTableauMetricqueryserviceTypesV1MatchFilterInput;
	/** Filter on a date range or bound. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	quantitative_date_filter?: TableauTableauMetricqueryserviceTypesV1QuantitativeDateFilterInput;
	/** Filter on a numeric range or bound. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	quantitative_numerical_filter?: TableauTableauMetricqueryserviceTypesV1QuantitativeNumericalFilterInput;
	/** Filter on a relative date range (last N months, current quarter, etc.). Requires operator = OPERATOR_ADVANCED_CONFIG. */
	relative_date_filter?: TableauTableauMetricqueryserviceTypesV1RelativeDateFilterInput;
	/** Filter on a set of values, with measure or calculated field support. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	set_filter?: TableauTableauMetricqueryserviceTypesV1SetFilterInput;
	/** Filter to the top or bottom N values of a measure. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	top_n_filter?: TableauTableauMetricqueryserviceTypesV1TopNFilterInput;
};

/** Identifies the field a filter applies to. Set exactly one of `dimension_filter_field`, `measure_filter_field`, or `calculated_filter_field`. */
export type TableauTableauMetricqueryserviceTypesV1FilterFieldInput = {
	/** A filter field defined on a dimension. */
	dimension_filter_field?: TableauTableauMetricqueryserviceTypesV1DimensionFilterFieldInput;
	/** A filter field defined on an aggregated measure. */
	measure_filter_field?: TableauTableauMetricqueryserviceTypesV1MeasureFilterFieldInput;
	/** A filter field defined by a Tableau calculation. */
	calculated_filter_field?: TableauTableauMetricqueryserviceTypesV1CalculatedFilterFieldInput;
};

export type TableauTableauMetricqueryserviceTypesV1InsightsOptionsInput = {
	nestedInsightSetting?: TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSettingInput;
	settings?: Array<TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSettingInput>;
};

export type TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSettingInput =
	{
		benchmark_breakdown_options?: TableauTableauMetricqueryserviceTypesV1BenchmarkBreakdownOptionsInput;
		contributors_options?: TableauTableauMetricqueryserviceTypesV1ContributorsOptionsInput;
		/** Determines whether or not the insight setting is disabled. Defaults to false. to false. */
		disabled?: boolean;
		/** The type of the insight setting. > Note: `INSIGHT_TYPE_GOAL_BREAKDOWN` is deprecated and replaced with `INSIGHT_TYPE_BENCHMARK_BREAKDOWN`. `INSIGHT_TYPE_GOAL_BREAKDOWN` is no longer supported and may be removed in a future version of the API. */
		type?:
			| 'INSIGHT_TYPE_UNSPECIFIED'
			| 'INSIGHT_TYPE_RISKY_MONOPOLY'
			| 'INSIGHT_TYPE_TOP_DRIVERS'
			| 'INSIGHT_TYPE_RECORD_LEVEL_OUTLIERS'
			| 'INSIGHT_TYPE_CURRENT_TREND'
			| 'INSIGHT_TYPE_NEW_TREND'
			| 'INSIGHT_TYPE_TOP_DIMENSION_MEMBER_MOVERS'
			| 'INSIGHT_TYPE_METRIC_FORECAST'
			| 'INSIGHT_TYPE_BOTTOM_CONTRIBUTORS'
			| 'INSIGHT_TYPE_TOP_DETRACTORS'
			| 'INSIGHT_TYPE_UNUSUAL_CHANGE'
			| 'INSIGHT_TYPE_BENCHMARK_BREAKDOWN'
			| 'INSIGHT_TYPE_CORRELATED_METRIC'
			| 'INSIGHT_TYPE_TOP_CONTRIBUTORS'
			| 'INSIGHT_TYPE_PACE_TO_GOAL';
	};

export type TableauTableauMetricqueryserviceTypesV1LastXPeriodInput = {
	include_current_period?: boolean;
	period?: number;
	period_type?:
		| 'GRANULARITY_UNSPECIFIED'
		| 'GRANULARITY_BY_YEAR'
		| 'GRANULARITY_BY_QUARTER'
		| 'GRANULARITY_BY_MONTH'
		| 'GRANULARITY_BY_WEEK'
		| 'GRANULARITY_BY_DAY'
		| 'GRANULARITY_BY_FISCAL_YEAR'
		| 'GRANULARITY_BY_FISCAL_QUARTER';
};

export type TableauTableauMetricqueryserviceTypesV1LinkInput = {
	link_name?: string;
	link_url?: string;
};

export type TableauTableauMetricqueryserviceTypesV1MatchFilterInput = {
	/** The field to match string values against. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean;
	/** Matches values that contain this substring. */
	contains?: string;
	/** Matches values that start with this substring. */
	starts_with?: string;
	/** Matches values that end with this substring. */
	ends_with?: string;
	/** If `true`, excludes the matching values instead of including them. */
	exclude?: boolean;
};

export type TableauTableauMetricqueryserviceTypesV1MeasureInput = {
	/** The method used to aggregate the values of the measured data source field. */
	aggregation?:
		| 'AGGREGATION_UNSPECIFIED'
		| 'AGGREGATION_SUM'
		| 'AGGREGATION_AVERAGE'
		| 'AGGREGATION_MEDIAN'
		| 'AGGREGATION_MAX'
		| 'AGGREGATION_MIN'
		| 'AGGREGATION_COUNT'
		| 'AGGREGATION_COUNT_DISTINCT'
		| 'AGGREGATION_USER';
	/** The data source field of the measure of the metric. */
	field?: string;
};

export type TableauTableauMetricqueryserviceTypesV1MeasureFilterFieldInput = {
	/** The display name (caption) of the measure field to filter on. */
	field_caption?: string;
	/** The aggregation function applied to the measure. */
	function?:
		| 'FUNCTION_UNSPECIFIED'
		| 'FUNCTION_SUM'
		| 'FUNCTION_AVG'
		| 'FUNCTION_MEDIAN'
		| 'FUNCTION_COUNT'
		| 'FUNCTION_COUNTD'
		| 'FUNCTION_MIN'
		| 'FUNCTION_MAX'
		| 'FUNCTION_STDEV'
		| 'FUNCTION_VAR'
		| 'FUNCTION_COLLECT'
		| 'FUNCTION_YEAR'
		| 'FUNCTION_QUARTER'
		| 'FUNCTION_MONTH'
		| 'FUNCTION_WEEK'
		| 'FUNCTION_DAY'
		| 'FUNCTION_TRUNC_YEAR'
		| 'FUNCTION_TRUNC_QUARTER'
		| 'FUNCTION_TRUNC_MONTH'
		| 'FUNCTION_TRUNC_WEEK'
		| 'FUNCTION_TRUNC_DAY'
		| 'FUNCTION_AGG'
		| 'FUNCTION_NONE';
};

export type TableauTableauMetricqueryserviceTypesV1MeasurementPeriodInput = {
	/** _(Required)_ The time period used to aggregate the metric. */
	granularity?:
		| 'GRANULARITY_UNSPECIFIED'
		| 'GRANULARITY_BY_YEAR'
		| 'GRANULARITY_BY_QUARTER'
		| 'GRANULARITY_BY_MONTH'
		| 'GRANULARITY_BY_WEEK'
		| 'GRANULARITY_BY_DAY'
		| 'GRANULARITY_BY_FISCAL_YEAR'
		| 'GRANULARITY_BY_FISCAL_QUARTER';
	last_x_period?: TableauTableauMetricqueryserviceTypesV1LastXPeriodInput;
	/** \- Options for how to define the period that measures are aggregated in. - `RANGE_CURRENT_PARTIAL` - use an aggregation of the measures in the current period up till now. - `RANGE_LAST_COMPLETE` - use an aggregation of the measures up till the end of the last complete period. -… */
	range?:
		| 'RANGE_UNSPECIFIED'
		| 'RANGE_CURRENT_PARTIAL'
		| 'RANGE_LAST_COMPLETE'
		| 'RANGE_BY_CONFIG'
		| 'RANGE_CURRENT_COMPLETE';
	specific_period?: TableauTableauMetricqueryserviceTypesV1SpecificPeriodInput;
};

export type TableauTableauMetricqueryserviceTypesV1MetricGoalsInput = {
	target?: TableauTableauMetricqueryserviceTypesV1TargetValueGoalInput;
	threshold?: TableauTableauMetricqueryserviceTypesV1ThresholdInput;
};

export type TableauTableauMetricqueryserviceTypesV1MetricSpecificationInput = {
	comparison?: TableauTableauMetricqueryserviceTypesV1CompareConfigInput;
	filters?: Array<TableauTableauMetricqueryserviceTypesV1FilterInput>;
	measurement_period?: TableauTableauMetricqueryserviceTypesV1MeasurementPeriodInput;
};

export type TableauTableauMetricqueryserviceTypesV1QuantitativeDateFilterInput =
	{
		/** An RFC 3339 date indicating the earliest date to filter on. Required when `quantitative_filter_type` is RANGE or MIN; empty otherwise. */
		min_date?: string;
		/** An RFC 3339 date indicating the latest date to filter on. Required when `quantitative_filter_type` is RANGE or MAX; empty otherwise. */
		max_date?: string;
		/** The date field to filter on. */
		field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
		/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
		context?: boolean;
		/** Determines how the min_date and max_date bounds are applied. RANGE: dates between min_date and max_date, inclusive. MIN: dates on or after min_date only (max_date ignored). MAX: dates on or before max_date only (min_date ignored). ONLY_NULL: null values only. ONLY_NON_NULL: non-null values only. */
		quantitative_filter_type?:
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_UNSPECIFIED'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_RANGE'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_MIN'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_MAX'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_ONLY_NULL'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_ONLY_NON_NULL';
		/** Whether to include null values. Defaults to false. Only applies when `quantitative_filter_type` is RANGE, MIN, or MAX. */
		include_nulls?: boolean;
	};

export type TableauTableauMetricqueryserviceTypesV1QuantitativeNumericalFilterInput =
	{
		/** A numerical value indicating the minimum value to filter on. Required when `quantitative_filter_type` is RANGE or MIN; ignored otherwise. */
		min?: number;
		/** A numerical value indicating the maximum value to filter on. Required when `quantitative_filter_type` is RANGE or MAX; ignored otherwise. */
		max?: number;
		/** The numeric field to filter on. */
		field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
		/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
		context?: boolean;
		/** Determines how the min and max bounds are applied. RANGE: values between min and max, inclusive. MIN: values greater than or equal to min only (max ignored). MAX: values less than or equal to max only (min ignored). ONLY_NULL: null values only. ONLY_NON_NULL: non-null values only. */
		quantitative_filter_type?:
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_UNSPECIFIED'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_RANGE'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_MIN'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_MAX'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_ONLY_NULL'
			| 'QUANTITATIVE_FILTER_TYPE_ENUM_ONLY_NON_NULL';
		/** Whether to include null values. Defaults to false. Only applies when `quantitative_filter_type` is RANGE, MIN, or MAX. */
		include_nulls?: boolean;
	};

export type TableauTableauMetricqueryserviceTypesV1RelativeDateFilterInput = {
	/** The date field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean;
	/** The time unit for the relative date range (days, weeks, months, and so on). */
	period_type?:
		| 'PERIOD_TYPE_UNSPECIFIED'
		| 'PERIOD_TYPE_MINUTES'
		| 'PERIOD_TYPE_HOURS'
		| 'PERIOD_TYPE_DAYS'
		| 'PERIOD_TYPE_WEEKS'
		| 'PERIOD_TYPE_MONTHS'
		| 'PERIOD_TYPE_QUARTERS'
		| 'PERIOD_TYPE_YEARS';
	/** The direction of the relative date range. CURRENT: the current period. LAST/NEXT: the previous/next single period. LASTN/NEXTN: the previous/next N periods (requires range_n). TODATE: from the start of the current period through the anchor date. */
	date_range_type?:
		| 'DATE_RANGE_TYPE_ENUM_UNSPECIFIED'
		| 'DATE_RANGE_TYPE_ENUM_CURRENT'
		| 'DATE_RANGE_TYPE_ENUM_LAST'
		| 'DATE_RANGE_TYPE_ENUM_LASTN'
		| 'DATE_RANGE_TYPE_ENUM_NEXT'
		| 'DATE_RANGE_TYPE_ENUM_NEXTN'
		| 'DATE_RANGE_TYPE_ENUM_TODATE';
	/** The number of periods for LASTN or NEXTN. Required and must be greater than 0 for those types; ignored otherwise. */
	range_n?: number;
	/** RFC 3339 anchor date for the relative range. Defaults to today when omitted. */
	anchor_date?: string;
	/** If `true`, includes null date values in the results. */
	include_nulls?: boolean;
};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsInput =
	{
		/** (Optional) The [ISO 4217 code](https://en.wikipedia.org/wiki/ISO_4217) for the currency represented in the definition. `USD` is the default currency code if none is supplied in the request. */
		currency_code?:
			| 'CURRENCY_CODE_UNSPECIFIED'
			| 'CURRENCY_CODE_AED'
			| 'CURRENCY_CODE_AFN'
			| 'CURRENCY_CODE_ALL'
			| 'CURRENCY_CODE_AMD'
			| 'CURRENCY_CODE_ARS'
			| 'CURRENCY_CODE_AUD'
			| 'CURRENCY_CODE_AZN'
			| 'CURRENCY_CODE_BAM'
			| 'CURRENCY_CODE_BDT'
			| 'CURRENCY_CODE_BGN'
			| 'CURRENCY_CODE_BHD'
			| 'CURRENCY_CODE_BND'
			| 'CURRENCY_CODE_BOB'
			| 'CURRENCY_CODE_BRL'
			| 'CURRENCY_CODE_BTN'
			| 'CURRENCY_CODE_BWP'
			| 'CURRENCY_CODE_BYN'
			| 'CURRENCY_CODE_BZD'
			| 'CURRENCY_CODE_CAD'
			| 'CURRENCY_CODE_CDF'
			| 'CURRENCY_CODE_CHF'
			| 'CURRENCY_CODE_CLP'
			| 'CURRENCY_CODE_CNY'
			| 'CURRENCY_CODE_COP'
			| 'CURRENCY_CODE_CRC'
			| 'CURRENCY_CODE_CUP'
			| 'CURRENCY_CODE_CZK'
			| 'CURRENCY_CODE_DKK'
			| 'CURRENCY_CODE_DOP'
			| 'CURRENCY_CODE_DZD'
			| 'CURRENCY_CODE_EGP'
			| 'CURRENCY_CODE_ERN'
			| 'CURRENCY_CODE_ETB'
			| 'CURRENCY_CODE_EUR'
			| 'CURRENCY_CODE_GBP'
			| 'CURRENCY_CODE_GEL'
			| 'CURRENCY_CODE_GTQ'
			| 'CURRENCY_CODE_HKD'
			| 'CURRENCY_CODE_HNL'
			| 'CURRENCY_CODE_HTG'
			| 'CURRENCY_CODE_HUF'
			| 'CURRENCY_CODE_IDR'
			| 'CURRENCY_CODE_ILS'
			| 'CURRENCY_CODE_INR'
			| 'CURRENCY_CODE_IQD'
			| 'CURRENCY_CODE_IRR'
			| 'CURRENCY_CODE_ISK'
			| 'CURRENCY_CODE_JMD'
			| 'CURRENCY_CODE_JOD'
			| 'CURRENCY_CODE_JPY'
			| 'CURRENCY_CODE_KES'
			| 'CURRENCY_CODE_KGS'
			| 'CURRENCY_CODE_KHR'
			| 'CURRENCY_CODE_KRW'
			| 'CURRENCY_CODE_KWD'
			| 'CURRENCY_CODE_KZT'
			| 'CURRENCY_CODE_LAK'
			| 'CURRENCY_CODE_LBP'
			| 'CURRENCY_CODE_LKR'
			| 'CURRENCY_CODE_LYD'
			| 'CURRENCY_CODE_MAD'
			| 'CURRENCY_CODE_MDL'
			| 'CURRENCY_CODE_MKD'
			| 'CURRENCY_CODE_MMK'
			| 'CURRENCY_CODE_MNT'
			| 'CURRENCY_CODE_MVR'
			| 'CURRENCY_CODE_MXN'
			| 'CURRENCY_CODE_MYR'
			| 'CURRENCY_CODE_NAD'
			| 'CURRENCY_CODE_NGN'
			| 'CURRENCY_CODE_NIO'
			| 'CURRENCY_CODE_NOK'
			| 'CURRENCY_CODE_NPR'
			| 'CURRENCY_CODE_NZD'
			| 'CURRENCY_CODE_OMR'
			| 'CURRENCY_CODE_PAB'
			| 'CURRENCY_CODE_PEN'
			| 'CURRENCY_CODE_PHP'
			| 'CURRENCY_CODE_PKR'
			| 'CURRENCY_CODE_PLN'
			| 'CURRENCY_CODE_PYG'
			| 'CURRENCY_CODE_QAR'
			| 'CURRENCY_CODE_RON'
			| 'CURRENCY_CODE_RSD'
			| 'CURRENCY_CODE_RUB'
			| 'CURRENCY_CODE_RWF'
			| 'CURRENCY_CODE_SAR'
			| 'CURRENCY_CODE_SEK'
			| 'CURRENCY_CODE_SGD'
			| 'CURRENCY_CODE_SOS'
			| 'CURRENCY_CODE_SYP'
			| 'CURRENCY_CODE_THB'
			| 'CURRENCY_CODE_TMT'
			| 'CURRENCY_CODE_TND'
			| 'CURRENCY_CODE_TRY'
			| 'CURRENCY_CODE_TTD'
			| 'CURRENCY_CODE_UAH'
			| 'CURRENCY_CODE_USD'
			| 'CURRENCY_CODE_UYU'
			| 'CURRENCY_CODE_UZS'
			| 'CURRENCY_CODE_VED'
			| 'CURRENCY_CODE_VND'
			| 'CURRENCY_CODE_XAF'
			| 'CURRENCY_CODE_XOF'
			| 'CURRENCY_CODE_YER'
			| 'CURRENCY_CODE_ZAR'
			| 'CURRENCY_CODE_ANG'
			| 'CURRENCY_CODE_AOA'
			| 'CURRENCY_CODE_AWG'
			| 'CURRENCY_CODE_BBD'
			| 'CURRENCY_CODE_BIF'
			| 'CURRENCY_CODE_BMD'
			| 'CURRENCY_CODE_BOV'
			| 'CURRENCY_CODE_BSD'
			| 'CURRENCY_CODE_CHE'
			| 'CURRENCY_CODE_CHW'
			| 'CURRENCY_CODE_CLF'
			| 'CURRENCY_CODE_COU'
			| 'CURRENCY_CODE_CUC'
			| 'CURRENCY_CODE_CVE'
			| 'CURRENCY_CODE_DJF'
			| 'CURRENCY_CODE_FJD'
			| 'CURRENCY_CODE_FKP'
			| 'CURRENCY_CODE_GHS'
			| 'CURRENCY_CODE_GIP'
			| 'CURRENCY_CODE_GMD'
			| 'CURRENCY_CODE_GNF'
			| 'CURRENCY_CODE_GYD'
			| 'CURRENCY_CODE_KMF'
			| 'CURRENCY_CODE_KPW'
			| 'CURRENCY_CODE_KYD'
			| 'CURRENCY_CODE_LRD'
			| 'CURRENCY_CODE_LSL'
			| 'CURRENCY_CODE_MGA'
			| 'CURRENCY_CODE_MOP'
			| 'CURRENCY_CODE_MRU'
			| 'CURRENCY_CODE_MUR'
			| 'CURRENCY_CODE_MWK'
			| 'CURRENCY_CODE_MXV'
			| 'CURRENCY_CODE_MZN'
			| 'CURRENCY_CODE_PGK'
			| 'CURRENCY_CODE_SBD'
			| 'CURRENCY_CODE_SCR'
			| 'CURRENCY_CODE_SDG'
			| 'CURRENCY_CODE_SHP'
			| 'CURRENCY_CODE_SLE'
			| 'CURRENCY_CODE_SRD'
			| 'CURRENCY_CODE_SSP'
			| 'CURRENCY_CODE_STN'
			| 'CURRENCY_CODE_SVC'
			| 'CURRENCY_CODE_SZL'
			| 'CURRENCY_CODE_TJS'
			| 'CURRENCY_CODE_TOP'
			| 'CURRENCY_CODE_TWD'
			| 'CURRENCY_CODE_TZS'
			| 'CURRENCY_CODE_UGX'
			| 'CURRENCY_CODE_USN'
			| 'CURRENCY_CODE_UYI'
			| 'CURRENCY_CODE_UYW'
			| 'CURRENCY_CODE_VES'
			| 'CURRENCY_CODE_VUV'
			| 'CURRENCY_CODE_WST'
			| 'CURRENCY_CODE_XCD'
			| 'CURRENCY_CODE_XPF'
			| 'CURRENCY_CODE_ZMW'
			| 'CURRENCY_CODE_ZWL';
		/** The number of decimal places to use for values of the metric. */
		decimal_places?: number;
		nestedNumberUnits?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnitsInput;
		nestedRowLevelEntityNames?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNamesInput;
		nestedRowLevelIDField?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDFieldInput;
		nestedRowLevelNameField?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameFieldInput;
		number_units?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnitsInput;
		positive_only?: boolean;
		row_level_entity_names?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNamesInput;
		row_level_id_field?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDFieldInput;
		row_level_name_field?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameFieldInput;
		/** Whether the favorable direction of the metric to increase or decrease, or is neutral. */
		sentiment_type?:
			| 'SENTIMENT_TYPE_UNSPECIFIED'
			| 'SENTIMENT_TYPE_NONE'
			| 'SENTIMENT_TYPE_UP_IS_GOOD'
			| 'SENTIMENT_TYPE_DOWN_IS_GOOD';
		/** The number format type of the definition. */
		type?:
			| 'NUMBER_FORMAT_TYPE_UNSPECIFIED'
			| 'NUMBER_FORMAT_TYPE_NUMBER'
			| 'NUMBER_FORMAT_TYPE_PERCENT'
			| 'NUMBER_FORMAT_TYPE_CURRENCY';
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnitsInput =
	{
		/** The plural noun to use for the number unit. */
		plural_noun?: string;
		/** The singular noun to use for the number unit. */
		singular_noun?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNamesInput =
	{
		/** The plural form of the expression describing the row level dimension of a data source. */
		entity_name_plural?: string;
		/** The singular form of the expression describing the row level dimension of a data source. The singular form of the expression describing the row level dimension of a data source. */
		entity_name_singular?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDFieldInput =
	{
		/** The data source column that contains the `identifier_label` of a row whose values will be aggregated for the metric. */
		identifier_col?: string;
		/** The value in `identifier_col` column that causes the row containing the label to be aggregated as part of the metric. */
		identifier_label?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameFieldInput =
	{
		/** The data source column that contains the name of a row whose values will be aggregated for the metric. */
		name_col?: string;
	};

export type TableauTableauMetricqueryserviceTypesV1SetFilterInput = {
	/** The set of values to filter on. */
	values?: Array<TableauTableauMetricqueryserviceTypesV1DataValueInput>;
	/** If `true`, excludes the specified values instead of including them. */
	exclude?: boolean;
	/** The field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean;
};

export type TableauTableauMetricqueryserviceTypesV1SpecificComparisonInput = {
	/** The start date of the specific comparison period. */
	date?: string;
	/** The end date of the specific comparison period. */
	end_date?: string;
};

export type TableauTableauMetricqueryserviceTypesV1SpecificPeriodInput = {
	date?: string;
	end_date?: string;
};

export type TableauTableauMetricqueryserviceTypesV1TagInput = {
	/** Specifies whether the tag is user defined or system defined. */
	category?:
		| 'CATEGORY_UNSPECIFIED'
		| 'CATEGORY_USER_DEFINED'
		| 'CATEGORY_SYSTEM_DEFINED';
	/** The timestamp of the tag in the form of: `2024-06-05T08:15:09Z`. */
	created_at?: string;
	/** The LUID of the user who created the tag. */
	created_by?: string;
	/** The LUID of the tag. */
	id?: string;
	/** The name of the tag. */
	value?: string;
};

/** The value set as the target for of the metric. */
export type TableauTableauMetricqueryserviceTypesV1TargetValueGoalInput = {
	/** Optional custom name for the target value goal. */
	name?: string;
	value?: number;
};

export type TableauTableauMetricqueryserviceTypesV1ThresholdInput = {
	/** Optional custom name for the threshold. */
	name?: string;
	/** The sentiment type of the threshold. */
	threshold_sentiment_type?:
		| 'BENCHMARK_SENTIMENT_TYPE_UNSPECIFIED'
		| 'BENCHMARK_SENTIMENT_TYPE_NONE'
		| 'BENCHMARK_SENTIMENT_TYPE_ABOVE_THRESHOLD_IS_UNFAVORABLE'
		| 'BENCHMARK_SENTIMENT_TYPE_BELOW_THRESHOLD_IS_UNFAVORABLE';
	/** The value of the threshold. */
	value?: number;
};

export type TableauTableauMetricqueryserviceTypesV1TimeDimensionInput = {
	/** The data source field used for the time dimension of the metric. */
	field?: string;
};

export type TableauTableauMetricqueryserviceTypesV1TopNFilterInput = {
	/** The field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean;
	/** Whether to return the top-ranked or bottom-ranked results. */
	direction?:
		| 'DIRECTION_ENUM_UNSPECIFIED'
		| 'DIRECTION_ENUM_TOP'
		| 'DIRECTION_ENUM_BOTTOM';
	/** The number of results to return (the N in top-N). */
	how_many?: number;
	/** The field whose aggregated values are used to rank the results. */
	field_to_measure?: TableauTableauMetricqueryserviceTypesV1FilterFieldInput;
};

export type TableauTableauMetricqueryserviceTypesV1UrlValueInput = {
	/** A literal string value (e.g., 'https://example.com?region=') */
	literal_value?: string;
	/** The field ID of the dimension whose value should be inserted. Must reference a valid field in the datasource. */
	field_id?: string;
};

export type TableauTableauMetricqueryserviceTypesV1VizStateSpecificationInput =
	{
		/** A Base64 encoded string, typically generated via the advanced option in the Tableau user interface. */
		viz_state_string?: string;
	};

export type TableauTableauMetricqueryserviceV1DefinitionTagInput = {
	/** The value of the definition tag. */
	value?: string;
};

export type TableauTableauPulseEmbeddingsserviceV1MessageInput = {
	/** The action type of the message. */
	action_type?:
		| 'ACTION_TYPE_UNDEFINED'
		| 'ACTION_TYPE_ANSWER'
		| 'ACTION_TYPE_SUMMARIZE'
		| 'ACTION_TYPE_ADVISE';
	content?: string;
	/** The metrics and related objects and metadata used to set the context for the insight brief. All metrics must originate from the same data source. */
	metric_group_context?: Array<TableauTableauPulseInsightsserviceV1InsightBundleInputInput>;
	metric_group_context_resolved?: boolean;
	/** The role of the initiator of the brief request. */
	role?: 'ROLE_UNDEFINED' | 'ROLE_USER' | 'ROLE_ASSISTANT';
};

export type TableauTableauPulseInsightsserviceV1CorrelationCandidateDefinitionInput =
	{
		extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput;
		/** The LUID of of a metric being considered as a correlation candidate. */
		id?: string;
		/** The name of the correlation candidate. */
		name?: string;
		representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsInput;
		specification?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput =
	{
		input?: TableauTableauPulseInsightsserviceV1InsightBundleInputInput;
		options?: TableauTableauPulseInsightsserviceV1InsightBundleOptionsInput;
		/** The version of the insight bundle request. */
		version?: number;
	};

export type TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsInputInput =
	{
		definition?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput;
		extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput;
	};

export type TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsOptionsInput =
	{
		language?:
			| 'LANGUAGE_UNSPECIFIED'
			| 'LANGUAGE_DE_DE'
			| 'LANGUAGE_EN_US'
			| 'LANGUAGE_EN_GB'
			| 'LANGUAGE_ES_ES'
			| 'LANGUAGE_FR_FR'
			| 'LANGUAGE_FR_CA'
			| 'LANGUAGE_GA_IE'
			| 'LANGUAGE_IT_IT'
			| 'LANGUAGE_JA_JP'
			| 'LANGUAGE_KO_KR'
			| 'LANGUAGE_NL_NL'
			| 'LANGUAGE_PT_BR'
			| 'LANGUAGE_SV_SE'
			| 'LANGUAGE_TH_TH'
			| 'LANGUAGE_ZH_CN'
			| 'LANGUAGE_ZH_TW';
		locale?:
			| 'LOCALE_UNSPECIFIED'
			| 'LOCALE_AR_AE'
			| 'LOCALE_AR_BH'
			| 'LOCALE_AR_DZ'
			| 'LOCALE_AR_EG'
			| 'LOCALE_AR_IQ'
			| 'LOCALE_AR_JO'
			| 'LOCALE_AR_KW'
			| 'LOCALE_AR_LB'
			| 'LOCALE_AR_LY'
			| 'LOCALE_AR_MA'
			| 'LOCALE_AR_OM'
			| 'LOCALE_AR_QA'
			| 'LOCALE_AR_SA'
			| 'LOCALE_AR_SD'
			| 'LOCALE_AR_SY'
			| 'LOCALE_AR_TN'
			| 'LOCALE_AR_YE'
			| 'LOCALE_BE_BY'
			| 'LOCALE_BG_BG'
			| 'LOCALE_CA_ES'
			| 'LOCALE_CS_CZ'
			| 'LOCALE_DA_DK'
			| 'LOCALE_DE_AT'
			| 'LOCALE_DE_CH'
			| 'LOCALE_DE_DE'
			| 'LOCALE_DE_LU'
			| 'LOCALE_EL_CY'
			| 'LOCALE_EL_GR'
			| 'LOCALE_EN_AU'
			| 'LOCALE_EN_CA'
			| 'LOCALE_EN_GB'
			| 'LOCALE_EN_IE'
			| 'LOCALE_EN_IN'
			| 'LOCALE_EN_MT'
			| 'LOCALE_EN_NZ'
			| 'LOCALE_EN_PH'
			| 'LOCALE_EN_SG'
			| 'LOCALE_EN_US'
			| 'LOCALE_EN_ZA'
			| 'LOCALE_ES_AR'
			| 'LOCALE_ES_BO'
			| 'LOCALE_ES_CL'
			| 'LOCALE_ES_CO'
			| 'LOCALE_ES_CR'
			| 'LOCALE_ES_DO'
			| 'LOCALE_ES_EC'
			| 'LOCALE_ES_ES'
			| 'LOCALE_ES_GT'
			| 'LOCALE_ES_HN'
			| 'LOCALE_ES_MX'
			| 'LOCALE_ES_NI'
			| 'LOCALE_ES_PA'
			| 'LOCALE_ES_PE'
			| 'LOCALE_ES_PR'
			| 'LOCALE_ES_PY'
			| 'LOCALE_ES_SV'
			| 'LOCALE_ES_US'
			| 'LOCALE_ES_UY'
			| 'LOCALE_ES_VE'
			| 'LOCALE_ET_EE'
			| 'LOCALE_FI_FI'
			| 'LOCALE_FR_BE'
			| 'LOCALE_FR_CA'
			| 'LOCALE_FR_CH'
			| 'LOCALE_FR_FR'
			| 'LOCALE_FR_LU'
			| 'LOCALE_GA_IE'
			| 'LOCALE_HE_IL'
			| 'LOCALE_HI_IN'
			| 'LOCALE_HR_HR'
			| 'LOCALE_HU_HU'
			| 'LOCALE_ID_ID'
			| 'LOCALE_IN_ID'
			| 'LOCALE_IS_IS'
			| 'LOCALE_IT_CH'
			| 'LOCALE_IT_IT'
			| 'LOCALE_IW_IL'
			| 'LOCALE_JA_JP'
			| 'LOCALE_KO_KR'
			| 'LOCALE_LT_LT'
			| 'LOCALE_LV_LV'
			| 'LOCALE_MK_MK'
			| 'LOCALE_MS_MY'
			| 'LOCALE_MT_MT'
			| 'LOCALE_NL_BE'
			| 'LOCALE_NL_NL'
			| 'LOCALE_NB_NO'
			| 'LOCALE_NO_NO'
			| 'LOCALE_PL_PL'
			| 'LOCALE_PT_BR'
			| 'LOCALE_PT_PT'
			| 'LOCALE_RO_RO'
			| 'LOCALE_RU_RU'
			| 'LOCALE_SK_SK'
			| 'LOCALE_SL_SI'
			| 'LOCALE_SQ_AL'
			| 'LOCALE_SR_BA'
			| 'LOCALE_SR_ME'
			| 'LOCALE_SR_RS'
			| 'LOCALE_SV_SE'
			| 'LOCALE_TH_TH'
			| 'LOCALE_TR_TR'
			| 'LOCALE_UK_UA'
			| 'LOCALE_VI_VN'
			| 'LOCALE_ZH_CN'
			| 'LOCALE_ZH_HK'
			| 'LOCALE_ZH_SG'
			| 'LOCALE_ZH_TW';
		/** If specified, the date/time to use as current for insight analysis. If empty the current date/time is used. The format should be `YYYY-MM-DD HH:MM:SS` or `YYYY-MM-DD` or empty. If no time is specified, then midnight (`00:00:00`) is used. */
		now?: string;
		/** The time zone to use for insight analysis. If empty, UTC is used. For more information on valid values see the [List of tz database time zones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) */
		time_zone?: string;
	};

export type TableauTableauPulseInsightsserviceV1GoalsInput = {
	datasource_goals?: Array<TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecificationInput>;
	metric_goals?: TableauTableauMetricqueryserviceTypesV1MetricGoalsInput;
	target?: TableauTableauMetricqueryserviceTypesV1TargetValueGoalInput;
};

export type TableauTableauPulseInsightsserviceV1InputMetricInput = {
	/** A list of the correlation candidates of the metric. */
	candidates?: Array<TableauTableauPulseInsightsserviceV1CorrelationCandidateDefinitionInput>;
	definition?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput;
	extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput;
	goals?: TableauTableauPulseInsightsserviceV1GoalsInput;
	insights_options?: TableauTableauMetricqueryserviceTypesV1InsightsOptionsInput;
	metric_specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecificationInput;
	representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsInput;
};

export type TableauTableauPulseInsightsserviceV1InsightBundleInputInput = {
	metadata?: TableauTableauPulseInsightsserviceV1MetricMetadataInput;
	metric?: TableauTableauPulseInsightsserviceV1InputMetricInput;
};

export type TableauTableauPulseInsightsserviceV1InsightBundleOptionsInput = {
	language?:
		| 'LANGUAGE_UNSPECIFIED'
		| 'LANGUAGE_DE_DE'
		| 'LANGUAGE_EN_US'
		| 'LANGUAGE_EN_GB'
		| 'LANGUAGE_ES_ES'
		| 'LANGUAGE_FR_FR'
		| 'LANGUAGE_FR_CA'
		| 'LANGUAGE_GA_IE'
		| 'LANGUAGE_IT_IT'
		| 'LANGUAGE_JA_JP'
		| 'LANGUAGE_KO_KR'
		| 'LANGUAGE_NL_NL'
		| 'LANGUAGE_PT_BR'
		| 'LANGUAGE_SV_SE'
		| 'LANGUAGE_TH_TH'
		| 'LANGUAGE_ZH_CN'
		| 'LANGUAGE_ZH_TW';
	locale?:
		| 'LOCALE_UNSPECIFIED'
		| 'LOCALE_AR_AE'
		| 'LOCALE_AR_BH'
		| 'LOCALE_AR_DZ'
		| 'LOCALE_AR_EG'
		| 'LOCALE_AR_IQ'
		| 'LOCALE_AR_JO'
		| 'LOCALE_AR_KW'
		| 'LOCALE_AR_LB'
		| 'LOCALE_AR_LY'
		| 'LOCALE_AR_MA'
		| 'LOCALE_AR_OM'
		| 'LOCALE_AR_QA'
		| 'LOCALE_AR_SA'
		| 'LOCALE_AR_SD'
		| 'LOCALE_AR_SY'
		| 'LOCALE_AR_TN'
		| 'LOCALE_AR_YE'
		| 'LOCALE_BE_BY'
		| 'LOCALE_BG_BG'
		| 'LOCALE_CA_ES'
		| 'LOCALE_CS_CZ'
		| 'LOCALE_DA_DK'
		| 'LOCALE_DE_AT'
		| 'LOCALE_DE_CH'
		| 'LOCALE_DE_DE'
		| 'LOCALE_DE_LU'
		| 'LOCALE_EL_CY'
		| 'LOCALE_EL_GR'
		| 'LOCALE_EN_AU'
		| 'LOCALE_EN_CA'
		| 'LOCALE_EN_GB'
		| 'LOCALE_EN_IE'
		| 'LOCALE_EN_IN'
		| 'LOCALE_EN_MT'
		| 'LOCALE_EN_NZ'
		| 'LOCALE_EN_PH'
		| 'LOCALE_EN_SG'
		| 'LOCALE_EN_US'
		| 'LOCALE_EN_ZA'
		| 'LOCALE_ES_AR'
		| 'LOCALE_ES_BO'
		| 'LOCALE_ES_CL'
		| 'LOCALE_ES_CO'
		| 'LOCALE_ES_CR'
		| 'LOCALE_ES_DO'
		| 'LOCALE_ES_EC'
		| 'LOCALE_ES_ES'
		| 'LOCALE_ES_GT'
		| 'LOCALE_ES_HN'
		| 'LOCALE_ES_MX'
		| 'LOCALE_ES_NI'
		| 'LOCALE_ES_PA'
		| 'LOCALE_ES_PE'
		| 'LOCALE_ES_PR'
		| 'LOCALE_ES_PY'
		| 'LOCALE_ES_SV'
		| 'LOCALE_ES_US'
		| 'LOCALE_ES_UY'
		| 'LOCALE_ES_VE'
		| 'LOCALE_ET_EE'
		| 'LOCALE_FI_FI'
		| 'LOCALE_FR_BE'
		| 'LOCALE_FR_CA'
		| 'LOCALE_FR_CH'
		| 'LOCALE_FR_FR'
		| 'LOCALE_FR_LU'
		| 'LOCALE_GA_IE'
		| 'LOCALE_HE_IL'
		| 'LOCALE_HI_IN'
		| 'LOCALE_HR_HR'
		| 'LOCALE_HU_HU'
		| 'LOCALE_ID_ID'
		| 'LOCALE_IN_ID'
		| 'LOCALE_IS_IS'
		| 'LOCALE_IT_CH'
		| 'LOCALE_IT_IT'
		| 'LOCALE_IW_IL'
		| 'LOCALE_JA_JP'
		| 'LOCALE_KO_KR'
		| 'LOCALE_LT_LT'
		| 'LOCALE_LV_LV'
		| 'LOCALE_MK_MK'
		| 'LOCALE_MS_MY'
		| 'LOCALE_MT_MT'
		| 'LOCALE_NL_BE'
		| 'LOCALE_NL_NL'
		| 'LOCALE_NB_NO'
		| 'LOCALE_NO_NO'
		| 'LOCALE_PL_PL'
		| 'LOCALE_PT_BR'
		| 'LOCALE_PT_PT'
		| 'LOCALE_RO_RO'
		| 'LOCALE_RU_RU'
		| 'LOCALE_SK_SK'
		| 'LOCALE_SL_SI'
		| 'LOCALE_SQ_AL'
		| 'LOCALE_SR_BA'
		| 'LOCALE_SR_ME'
		| 'LOCALE_SR_RS'
		| 'LOCALE_SV_SE'
		| 'LOCALE_TH_TH'
		| 'LOCALE_TR_TR'
		| 'LOCALE_UK_UA'
		| 'LOCALE_VI_VN'
		| 'LOCALE_ZH_CN'
		| 'LOCALE_ZH_HK'
		| 'LOCALE_ZH_SG'
		| 'LOCALE_ZH_TW';
	/** If specified, the date/time to use as current for insight analysis. If empty the current date/time is used. The format should be `YYYY-MM-DD HH:MM:SS` or `YYYY-MM-DD` or empty. If no time is specified, then midnight (`00:00:00`) is used. */
	now?: string;
	/** Determines the type of markup to return for the insight text (text or HTML). */
	output_format?:
		| 'OUTPUT_FORMAT_UNSPECIFIED'
		| 'OUTPUT_FORMAT_HTML'
		| 'OUTPUT_FORMAT_TEXT';
	score_weights?: TableauTableauPulseInsightsserviceV1ScoreWeightsInput;
	/** The time zone to use for insight analysis. If empty, UTC is used. For more information on valid values see the [List of tz database time zones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) */
	time_zone?: string;
};

export type TableauTableauPulseInsightsserviceV1MetricMetadataInput = {
	/** _(Required)_ The LUID of the metric definition. */
	definition_id?: string;
	/** _(Required)_ The LUID of the metric. */
	metric_id?: string;
	/** _(Required)_ The name of the metric. */
	name?: string;
	/** A list of the tags applied to an insight bundle. */
	tags?: Array<TableauTableauMetricqueryserviceTypesV1TagInput>;
};

export type TableauTableauPulseInsightsserviceV1ScoreWeightsInput = {
	/** The score for the certainty of the insight. */
	certainty_score?: number;
	/** The score for the impact of the insight. */
	impact_score?: number;
	/** The score for the relevance of the insight. */
	relevance_score?: number;
};

export type TableauTableauPulseSubscriptionserviceTypesV1ChannelPreferencesRequestInput =
	{
		channel?:
			| 'DELIVERY_CHANNEL_UNSPECIFIED'
			| 'DELIVERY_CHANNEL_EMAIL'
			| 'DELIVERY_CHANNEL_SLACK'
			| 'DELIVERY_CHANNEL_MOBILE_PUSH'
			| 'DELIVERY_CHANNEL_MS_TEAMS';
		status?:
			| 'CHANNEL_STATUS_UNSPECIFIED'
			| 'CHANNEL_STATUS_DISABLED'
			| 'CHANNEL_STATUS_ENABLED';
	};

export type TableauTableauPulseSubscriptionserviceTypesV1FollowerInput = {
	/** The LUID of a group being subscribed to a metric. */
	group_id?: string;
	/** The LUID of a user being subscribed to a metric. */
	user_id?: string;
};

export type TableauTableauPulseSubscriptionserviceTypesV1MetricGroupingPreferencesInput =
	{
		group_by?:
			| 'GROUP_BY_UNSPECIFIED'
			| 'GROUP_BY_RECENTLY_FOLLOWED'
			| 'GROUP_BY_DEFINITION_NAME'
			| 'GROUP_BY_DATASOURCE_LABEL'
			| 'GROUP_BY_TIME_RANGE'
			| 'GROUP_BY_DEFINITION_TAGS';
		sort_order?:
			| 'SORT_ORDER_UNSPECIFIED'
			| 'SORT_ORDER_ASCENDING'
			| 'SORT_ORDER_DESCENDING';
	};

export type TableauTableauUsagestatsV1ContentItemIdInput = {
	luid?: string;
	/** The content type of the specified item, for instance: workbook, flow, and datasource. Note the content type of a member of the `content_items` array refers to a single instance of a resource. */
	type?: string;
};

export type TableauGoogleProtobufStruct = {
	fields?: Record<string, TableauJsonValue> | null;
};

export type TableauTableauAlertserviceV1Alert = {
	alert_info?: TableauTableauAlertserviceV1AlertInfo | null;
	/** The time the alert was created. */
	create_time?: string | null;
	/** The time the alert was delivered. */
	delivery_time?: string | null;
	/** The unique identifier of the alert. */
	id?: string | null;
	/** The unique identifier of the metric the alert is being raised for. */
	metric_id?: string | null;
};

export type TableauTableauAlertserviceV1AlertInfo = {
	/** The type of alert being raised. */
	alert_type?: string | null;
	/** The name of the metric the alert is being raised for. */
	metric_name?: string | null;
};

export type TableauTableauAlertserviceV1ListAlertsResponse = {
	/** The list of alerts. */
	alerts?: Array<TableauTableauAlertserviceV1Alert> | null;
	/** The token to get the next page of alerts. */
	next_page_token?: string | null;
	/** The offset of the returned page of alerts in the count of. */
	offset?: number | null;
	/** If available, specifies the total number of items in a requested list */
	total_available?: number | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionBrief = {
	/** Required. The title of the connection. */
	connection_name?: string | null;
	/** Required. The kind of service responding to analytics extension requests. The value can be: TABPY, for a [Tableau TabPy](https://github.com/tableau/TabPy) server; GENERIC_API for your custom service that complies with the [Analytics Extensions API… */
	connection_type?: string | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionItem = {
	connection_brief?: TableauTableauAnalyticsextensionsV1ConnectionBrief | null;
	connection_luid?: string | null;
	/** Required. The location of an external service (TabPy, Rserve, EINSTEIN_DISCOVERY, Generic API, or other) that responds to your analytics extension requests. The case sensitive value must be a URI, IPv4 or IPv6 address that is a maximum of 255 Unicode characters. Starting in Tableau Server 2022.1… */
	host?: string | null;
	/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
	is_auth_enabled?: boolean | null;
	/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
	is_ssl_enabled?: boolean | null;
	/** For Tableau Cloud: A password is always required. */
	password?: string | null;
	/** Required. Integer between 1 and 65535. */
	port?: number | null;
	/** For Tableau Cloud: A username is always required. */
	username?: string | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionList = {
	connectionList?: Array<TableauTableauAnalyticsextensionsV1ConnectionItem> | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionMapping = {
	connection_luid?: string | null;
	workbook_luid?: string | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionMetadata = {
	connection_brief?: TableauTableauAnalyticsextensionsV1ConnectionBrief | null;
	connection_luid?: string | null;
};

export type TableauTableauAnalyticsextensionsV1ConnectionMetadataList = {
	connectionMetadataList?: Array<TableauTableauAnalyticsextensionsV1ConnectionMetadata> | null;
};

export type TableauTableauAnalyticsextensionsV1ServerSettings = {
	enabled?: boolean | null;
};

export type TableauTableauAnalyticsextensionsV1SiteSettings = {
	enabled?: boolean | null;
};

export type TableauTableauAuthnV1AuthConfiguration = {
	auth_type?: string | null;
	/** Date and time stamp of when the authentication instance was configured. */
	created_at?: string | null;
	/** Authentication instance ID. */
	id?: number | null;
	/** Allows the identity provider (IdP) to authenticate inside of an iFrame. The IdP must disable clickjack protection to allow iFrame presentation. */
	iframed_idp_enabled?: boolean | null;
	oidc?: TableauTableauAuthnV1OidcConfig | null;
	/** Date and time stamp of when the authentication instance was updated. */
	updated_at?: string | null;
};

export type TableauTableauAuthnV1FindIdentityPoolByUuidResponse = {
	pool?: TableauTableauAuthnV1IdentityPool | null;
};

export type TableauTableauAuthnV1IdentityPool = {
	/** Authentication type configured with this identity pool. */
	auth_type?: string | null;
	/** ID of the authentication instance configured with this identity pool. */
	auth_type_instance_id?: number | null;
	/** Date and time stamp of when the identity pool was configured. */
	created_at?: string | null;
	/** Identity pool description displayed to users when they sign in. */
	description?: string | null;
	/** Identity pool ID. */
	identity_pool_id?: TableauTableauAuthnV1UUID | null;
	/** Identity pool name. Must be unique. This name is visible on the Tableau Server landing page when users sign in. */
	identity_pool_name?: string | null;
	/** ID of the identity store instance configured with this identity pool. */
	identity_store_instance_id?: number | null;
	/** Identity store type used to provision users. */
	identity_store_type?: string | null;
	/** The identity pool is enabled by default. */
	is_enabled?: boolean | null;
	/** Date and time stamp of when the identity pool was updated. */
	updated_at?: string | null;
};

export type TableauTableauAuthnV1IdentityStoreInstance = {
	/** Date and time stamp of when the identity store instance was created. */
	created_at?: string | null;
	/** Identity store display name. */
	display_name?: string | null;
	/** Identity store ID. */
	id?: number | null;
	/** Identity store name. Must be unique. */
	name?: string | null;
	/** Identity store type used to provision users. */
	type?: string | null;
	/** Date and time stamp of when the identity store instance was updated. */
	updated_at?: string | null;
};

export type TableauTableauAuthnV1ListAuthConfigurationsResponse = {
	instances?: Array<TableauTableauAuthnV1AuthConfiguration> | null;
};

export type TableauTableauAuthnV1ListIdentityPoolsResponse = {
	pools?: Array<TableauTableauAuthnV1IdentityPool> | null;
};

export type TableauTableauAuthnV1ListIdentityStoresResponse = {
	instances?: Array<TableauTableauAuthnV1IdentityStoreInstance> | null;
};

export type TableauTableauAuthnV1OidcConfig = {
	/** Required. Token endpoint authentication method. */
	client_authentication?: string | null;
	/** Required. Provider client ID that the IdP has assigned to Tableau Server. */
	client_id?: string | null;
	/** Required. Provider client secret. This is a token that is used by Tableau Server to verify the authenticity of the response from the IdP. This value should be kept securely. */
	client_secret?: string | null;
	/** Required. Provider configuration URL. Specifies the location of the provider configuration discovery document that contains the OpenID provider metadata. */
	config_url?: string | null;
	/** Wait time (in seconds) for connecting to the IdP. */
	connection_timeout?: number | null;
	/** Custom scope user-related value to query the IdP. */
	custom_scope?: string | null;
	/** Set value to `true` if you want to enable single logout (SLO). Added in API 3.27. */
	enable_slo?: boolean | null;
	/** List of essential Authentication Context Reference Class values used for authentication. */
	essential_acr_values?: string | null;
	/** Required. Claim for retrieving user ID from the OIDC token. */
	id_claim?: string | null;
	/** Set value to `true` only if the following are true: - You are using email addresses as usernames in Tableau Server - You have provisioned users in the IdP with multiple domains - And you want to ignore the domain name portion of the email claim from the IdP. */
	ignore_domain?: boolean | null;
	/** Set value to `true` if the IdP does not support JWK validation. */
	ignore_jwk?: boolean | null;
	/** Prompts the user for re-authentication and consent. */
	prompt?: string | null;
	/** Wait time (in seconds) for data from the IdP. */
	read_timeout?: number | null;
	/** Required. Claim for retrieving username from the OIDC token. */
	username_claim?: string | null;
	/** List of voluntary Authentication Context Reference Class values used for authentication. */
	voluntary_acr_values?: string | null;
};

export type TableauTableauAuthnV1RegisterAuthConfigurationResponse = {
	auth_configuration?: TableauTableauAuthnV1AuthConfiguration | null;
};

export type TableauTableauAuthnV1RegisterIdentityPoolResponse = {
	pool?: TableauTableauAuthnV1IdentityPool | null;
};

export type TableauTableauAuthnV1RegisterIdentityStoreResponse = {
	store_instance?: TableauTableauAuthnV1IdentityStoreInstance | null;
};

export type TableauTableauAuthnV1UUID = {
	/** Identity pool ID. */
	value?: string | null;
};

export type TableauTableauAuthnV1UpdateAuthConfigurationResponse = {
	auth_configuration?: TableauTableauAuthnV1AuthConfiguration | null;
};

export type TableauTableauAuthnV1UpdateIdentityPoolResponse = {
	pool?: TableauTableauAuthnV1IdentityPool | null;
};

export type TableauTableauCollectionsserviceAddCollectionItemsResponse = {
	/** The errors returned from the request to modify a collection. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
	/** The number of items or collections impacted by the request. */
	response?: number | null;
	typeToMatchJSON?: string | null;
};

export type TableauTableauCollectionsserviceCollectionDeleteResponseModel = {
	/** Errors while deleting collections. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
	/** A list of the LUIDs of the successfully deleted collections. */
	response?: Array<string> | null;
};

/** The errors returned from the request to modify a collection. */
export type TableauTableauCollectionsserviceCollectionError = {
	/** The error code. */
	errorCode?: number | null;
	/** The error message. */
	errorMessage?: string | null;
	erroredItem?: TableauTableauCollectionsserviceErroredItemModel | null;
	/** The LUID of collection that had an error. */
	luid?: string | null;
};

/** Collections in the page. */
export type TableauTableauCollectionsserviceCollectionItemModel = {
	/** The timestamp of when the item was added to the collection. */
	addedDate?: string | null;
	/** The LUID of the collection. */
	collectionLuid?: string | null;
	content?: TableauTableauCollectionsserviceISearchableContent | null;
	/** More metadata for the item in the collection. */
	extraData?: { [key: string]: number } | null;
	/** The position of the item in the collection. */
	position?: number | null;
};

export type TableauTableauCollectionsserviceCollectionModel = {
	/** The creation date time of the collection. */
	createdTime?: string | null;
	/** The description of the collection. */
	description?: string | null;
	/** 'true' if a collection is favorited by the user. */
	favorite?: boolean | null;
	/** The ID value of the collection. */
	id?: number | null;
	/** The LUID of the collection. */
	luid?: string | null;
	/** The name of the collection. */
	name?: string | null;
	/** The alias of the owner of the collection. */
	ownerAlias?: string | null;
	/** The Active Directory domain of the owner of the collection. If none, the value is `local` */
	ownerDomain?: string | null;
	/** The name of the owner of the collection. */
	ownerName?: string | null;
	/** The total number of items in the collection that the user has access to. */
	permissionedItemCount?: number | null;
	/** The LUID of the site containing the collection. */
	siteId?: string | null;
	/** The total number of items in the collection, regardless of whether the user has access to the items. */
	totalItemCount?: number | null;
	/** The date time When the collection was last updated. */
	updatedTime?: string | null;
	/** The LUID of the owner of the collection. */
	userId?: string | null;
	/** The visibility of the collection. */
	visibility?: string | null;
};

/** The details of the collection that had an error. */
export type TableauTableauCollectionsserviceErroredItemModel = {
	/** The LUID of the item that had an error. */
	contentLuid?: string | null;
	/** The type of the item that had an error. */
	contentType?: string | null;
};

export type TableauTableauCollectionsserviceGetCollectionResultModel = {
	collection?: TableauTableauCollectionsserviceCollectionModel | null;
	/** The errors. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
};

/** The metadata of the item in the collection. */
export type TableauTableauCollectionsserviceISearchableContent = {
	contentType?: string | null;
	id?: number | null;
	siteId?: number | null;
	syncToken?: string | null;
	title?: string | null;
};

export type TableauTableauCollectionsservicePageOfCollectionItemsCollectionItemModel =
	{
		/** Errors. */
		errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
		/** Collections in the page. */
		items?: Array<TableauTableauCollectionsserviceCollectionItemModel> | null;
		/** Whether there are more items past this page. */
		moreItems?: boolean | null;
		pagination?: TableauTableauCollectionsservicePagination | null;
		/** The total count of items across all pages. */
		totalCount?: number | null;
	};

export type TableauTableauCollectionsservicePageOfCollectionsCollectionModel = {
	/** Errors. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
	/** Collections in the page. */
	items?: Array<TableauTableauCollectionsserviceCollectionModel> | null;
	/** Whether there are more items past this page. */
	moreItems?: boolean | null;
	pagination?: TableauTableauCollectionsservicePagination | null;
	/** The total count of items across all pages. */
	totalCount?: number | null;
};

/** Pagination attributes. */
export type TableauTableauCollectionsservicePagination = {
	pageNumber?: number | null;
	pageSize?: number | null;
	totalAvailable?: number | null;
};

export type TableauTableauCollectionsserviceRemoveCollectionItemsResponse = {
	/** The errors returned from the request to modify a collection. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
	/** The number of items or collections impacted by the request. */
	response?: number | null;
	typeToMatchJSON?: string | null;
};

export type TableauTableauCollectionsserviceUpdateCollectionResponseModel = {
	/** The errors returned from the request to modify a collection. */
	errors?: Array<TableauTableauCollectionsserviceCollectionError> | null;
	/** The number of items or collections impacted by the request. */
	response?: Array<string> | null;
	typeToMatchJSON?: string | null;
};

export type TableauTableauCustomdomainsV1DeleteSiteCustomDomainSettingsResponse =
	{
		/** The LUID of the Tableau site associated with the custom domain. */
		site_luid?: string | null;
	};

export type TableauTableauCustomdomainsV1GetSiteCustomDomainResponse = {
	/** The custom domain associated with the Tableau site. */
	custom_domain?: string | null;
	/** The LUID of the Tableau site associated with the custom domain. */
	site_luid?: string | null;
};

export type TableauTableauCustomdomainsV1SiteCustomDomainSettingsResponse = {
	/** Indicates whether or not a certificate update is in progress. */
	certificate_update_in_progress?: boolean | null;
	/** The custom domain associated with the Tableau site. */
	custom_domain?: string | null;
	/** The Tableau intermediate domain associated with the site. */
	intermediate_domain?: string | null;
	/** Latest error which happened during certificate provisioning. */
	last_error?: string | null;
	/** The timestamp of when the create request was received in the form of: `2024-06-05T08:15:09Z`. */
	request_initiation_date?: string | null;
	/** The LUID of the Tableau site associated with the custom domain. */
	site_luid?: string | null;
	/** The provisioning status of the custom domain. */
	status?: string | null;
	/** The TLS certificate expiry date in the form of: <code>2024-06-05T08:15:09Z</code>. */
	tls_certificate_expiry_date?: string | null;
	/** The timestamp of when the TLS certificate was uploaded in the form of: `2024-06-05T08:15:09Z`. */
	tls_certificate_uploaded_date?: string | null;
};

/** A dashboard extension that is blocked from running on a server. */
export type TableauTableauExtensionsDashboardV1BlockListItem = {
	block_list_item_luid?: string | null;
	/** Location of the dashboard extension to be blocked from a site. */
	url?: string | null;
};

/** List of dashboard extensions blocked from running on a server. */
export type TableauTableauExtensionsDashboardV1BlockListItems = {
	block_list_items?: Array<TableauTableauExtensionsDashboardV1BlockListItem> | null;
};

/** A dashboard extension that is allowed to run on a site. */
export type TableauTableauExtensionsDashboardV1SafeListItem = {
	/** When true, the extension has access to underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
	allow_full_data?: boolean | null;
	/** When true, the user will be prompted to grant an extension access to the underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
	prompt_needed?: boolean | null;
	safe_list_item_luid?: string | null;
	/** Location (URL) of the dashboard extension to be allowed on a site. */
	url?: string | null;
};

/** List of dashboard extensions allowed to run on a site. */
export type TableauTableauExtensionsDashboardV1SafeListItems = {
	safe_list_items?: Array<TableauTableauExtensionsDashboardV1SafeListItem> | null;
};

/** Extension settings of a Tableau server. */
export type TableauTableauExtensionsDashboardV1ServerSettings = {
	block_list_items?: Array<TableauTableauExtensionsDashboardV1BlockListItem> | null;
	/** Specifies whether sandboxed extensions are allowed to run on the site. */
	extensions_enabled?: boolean | null;
};

/** Dashboard extension settings of a site. */
export type TableauTableauExtensionsDashboardV1SiteSettings = {
	/** Specifies whether sandboxed extensions are allowed to run on the site. */
	allow_sandboxed?: boolean | null;
	/** Specifies whether extensions are allowed to run on the site. */
	extensions_enabled?: boolean | null;
	safe_list_items?: Array<TableauTableauExtensionsDashboardV1SafeListItem> | null;
};

export type TableauTableauImageserviceV1GenerateMetricCardImageResponse = {
	/** Base64-encoded PNG image data. */
	content?: string | null;
};

/** Suggestions grouped by category. */
export type TableauTableauKnowledgeserviceCategoryGroup = {
	/** Category name. */
	category?: string | null;
	/** Number of suggestions in this category. */
	count?: number | null;
	/** Highest severity among the category's suggestions. */
	severity?: TableauTableauKnowledgeserviceSeverity | null;
	/** Suggestions in this category. */
	suggestions?: Array<TableauTableauKnowledgeserviceSuggestion> | null;
};

/** The far-end node of an edge, relative to the anchor. */
export type TableauTableauKnowledgeserviceConnectedNode = {
	/** Id of the node on the far end of the edge. */
	id?: string | null;
	/** Name of the far-end node, if known. */
	name?: string | null;
	/** Node type of the far-end node, if known. */
	type?: TableauTableauKnowledgeserviceNodeType | null;
};

/** A connected node plus the type of the edge linking it to the anchor. */
export type TableauTableauKnowledgeserviceConnectedNodeWithEdge =
	TableauTableauKnowledgeserviceConnectedNode & {
		/** Name of the connected node. */
		name?: string | null;
		/** Node type of the connected node. */
		type?: TableauTableauKnowledgeserviceNodeType | null;
		/** Type of the edge connecting this node to the anchor. */
		edge_type?: TableauTableauKnowledgeserviceEdgeType | null;
	};

export type TableauTableauKnowledgeserviceDirection = string;

/** A graph edge. */
export type TableauTableauKnowledgeserviceEdge = {
	/** Stable graph edge id. */
	id?: string | null;
	type?: TableauTableauKnowledgeserviceEdgeType | null;
	/** Id of the node the edge originates from. */
	source_id?: string | null;
	/** Id of the node the edge points to. */
	target_id?: string | null;
	/** Type-specific edge attributes. Keys and values vary by edge type and aren't constrained by the schema. */
	properties?: Record<string, TableauJsonValue> | null;
};

/** An edge, with its direction and connected node added. */
export type TableauTableauKnowledgeserviceEdgeRow =
	TableauTableauKnowledgeserviceEdge & {
		/** Orientation of this edge relative to the anchor node. */
		direction?: TableauTableauKnowledgeserviceDirection | null;
		/** The node on the far end of this edge from the anchor. */
		connected_node?: TableauTableauKnowledgeserviceConnectedNode | null;
	};

/** Edges around a resolved anchor node. */
export type TableauTableauKnowledgeserviceEdgeSearchResult = {
	/** Id of the resolved anchor node. */
	node_id?: string | null;
	/** Name of the resolved anchor node. */
	name?: string | null;
	/** Edges around the anchor, each with direction and connected node. */
	edges?: Array<TableauTableauKnowledgeserviceEdgeRow> | null;
};

/** Edge kind. */
export type TableauTableauKnowledgeserviceEdgeType = string;

/** A knowledge graph belonging to the caller's Tableau site. Nodes and edges are scoped to one graph via `graph_id`. A site owns one or more graphs, exactly one of which is the primary graph. */
export type TableauTableauKnowledgeserviceGraph = {
	/** Globally-unique graph id. This is the value passed as the `graph_id` query parameter to graph-scoped operations. */
	id?: string | null;
	/** Human-readable graph name. Names may repeat across a site; ids don't. */
	name?: string | null;
	/** Free-text description; empty string if not set. */
	description?: string | null;
	/** Lifecycle status of the graph. */
	status?: TableauTableauKnowledgeserviceGraphStatus | null;
	/** True for the site's primary graph. Exactly one graph per site is primary, and it's the graph used by default when the `graph_id` query parameter is omitted. */
	is_primary?: boolean | null;
	/** Creation timestamp, or null if not recorded. */
	created_at?: string | null;
	/** Timestamp of the last update, or null if not recorded. */
	updated_at?: string | null;
};

/** The site's graphs, wrapped in an object rather than returned as a bare array. This leaves room to add fields later, such as pagination or counts, without changing the shape of the response. */
export type TableauTableauKnowledgeserviceGraphList = {
	/** The site's graphs (possibly empty). */
	graphs?: Array<TableauTableauKnowledgeserviceGraph> | null;
};

/** Aggregate counts for the graph (or the subgraph scoped to a PDS). */
export type TableauTableauKnowledgeserviceGraphStats = {
	/** Total node count. */
	total_nodes?: number | null;
	/** Total edge count. */
	total_relationships?: number | null;
	/** Number of connected PDS nodes. */
	connected_sources?: number | null;
	/** Number of workbooks. */
	workbooks?: number | null;
	/** Fraction of nodes that have business preferences, from 0 to 1, or null. */
	context_coverage?: number | null;
};

/** Lifecycle status of a graph. Two states are persisted: `active` and `inactive`, which a graph toggles between after creation. Two more are transient and surfaced only live: `processing` while an ingest build is running, and `failed` immediately after its most recent build run fails. */
export type TableauTableauKnowledgeserviceGraphStatus = string;

/** A single coverage metric in the health report. */
export type TableauTableauKnowledgeserviceHealthMetric = {
	/** Metric category. */
	category?: string | null;
	/** Human-readable metric name. */
	label?: string | null;
	/** Total items evaluated. */
	total?: number | null;
	/** Items that pass this metric. */
	passing?: number | null;
	/** The pass rate, from 0 to 1 (passing divided by total). Null when total is 0. */
	coverage?: number | null;
};

/** The transitive dependents affected by a change to this node. */
export type TableauTableauKnowledgeserviceImpactResult = {
	/** Id of the anchor node the impact was computed for. */
	node_id?: string | null;
	/** Transitive dependents. Assets impacted if this node changes, found by walking `DEPENDS_ON` from its dependents inward. */
	affected_assets?: Array<TableauTableauKnowledgeserviceNode> | null;
};

/** A graph node. */
export type TableauTableauKnowledgeserviceNode = {
	/** Stable graph node id. */
	id?: string | null;
	type?: TableauTableauKnowledgeserviceNodeType | null;
	/** Human-readable node name. */
	name?: string | null;
	/** Type-specific attributes. Keys and values vary by node type and aren't constrained by the schema. */
	properties?: Record<string, TableauJsonValue> | null;
	/** Timestamp of the last successful sync, or null if never synced. */
	last_synced_at?: string | null;
};

/** A node fetched deterministically by id, together with its business preferences and directly connected nodes. */
export type TableauTableauKnowledgeserviceNodeContext = {
	/** Stable graph node id. */
	id?: string | null;
	type?: TableauTableauKnowledgeserviceNodeType | null;
	/** Human-readable node name. */
	name?: string | null;
	/** Type-specific attributes. Keys and values vary by node type and aren't constrained by the schema. */
	properties?: Record<string, TableauJsonValue> | null;
	/** Business preferences of this node. May be empty. */
	semantic_statements?: Array<TableauTableauKnowledgeserviceStatementItem> | null;
	/** Child nodes this node points to via outgoing edges (down only), each with the connecting edge type. Empty when the node has no children or when `include_children` is false. */
	connected_nodes?: Array<TableauTableauKnowledgeserviceConnectedNodeWithEdge> | null;
};

/** A ranked node-search match, normalized to always be a regular graph node. When a business preference scores highly, its owning node is fetched and returned here, with the matched business preference surfaced under `semantic_statements` instead of as a bare business preference row. */
export type TableauTableauKnowledgeserviceNodeMatch = {
	/** Stable graph node id. */
	id?: string | null;
	type?: TableauTableauKnowledgeserviceNodeType | null;
	/** Human-readable node name. */
	name?: string | null;
	/** Type-specific attributes. Keys and values vary by node type and aren't constrained by the schema. */
	properties?: Record<string, TableauJsonValue> | null;
	/** Similarity score, from 0 (unrelated) to 1 (identical). Higher values indicate a closer match. */
	score?: number | null;
	certified?: TableauJsonValue | null;
	/** Business preferences of this node, surfaced when one matched the query. Empty for matches on business preferences that apply to the whole graph. Sorted from highest to lowest score. */
	semantic_statements?: Array<TableauTableauKnowledgeserviceScoredStatement> | null;
};

/** Ranked node-search results. A thin wrapper around the ranked match list so the response can carry search-level metadata later (paging, timing) without another breaking change. */
export type TableauTableauKnowledgeserviceNodeSearchResult = {
	/** Ranked candidate rows, best match first. */
	matches?: Array<TableauTableauKnowledgeserviceNodeMatch> | null;
};

/** Node kind. */
export type TableauTableauKnowledgeserviceNodeType = string;

/** A stored statement with the similarity score it received in a node-search match. Only the `search_nodes` operation returns this; other routes return a plain `StatementItem` instead. */
export type TableauTableauKnowledgeserviceScoredStatement =
	TableauTableauKnowledgeserviceStatementItem & {
		/** Similarity score, from 0 (unrelated) to 1 (identical). Higher values indicate a closer match. */
		score?: number | null;
	};

/** A business preference created and managed in Tableau Knowledge (node type `SEMANTIC_CONTEXT`). */
export type TableauTableauKnowledgeserviceSemanticContext = {
	/** Id of the business preference node (for example, "semctx:<uuid>"). */
	id?: string | null;
	/** Always SEMANTIC_CONTEXT. */
	type?: string | null;
	/** Display name of the business preference. */
	name?: string | null;
	/** The business preference's statements and metadata. */
	properties?: TableauTableauKnowledgeserviceSemanticContextProperties | null;
	/** Timestamp of the last successful sync, or null if never synced. */
	last_synced_at?: string | null;
	/** Id of the node this business preference applies to, or null if it applies to the whole graph. */
	target_node_id?: string | null;
};

/** A Tableau-managed business preference (node type `SEMANTIC_CONTEXT_EXTERNAL`). It is readable through this API, but cannot be created, updated, or deleted. */
export type TableauTableauKnowledgeserviceSemanticContextExternal = {
	/** Id of the Tableau-managed business preference. */
	id?: string | null;
	/** Always SEMANTIC_CONTEXT_EXTERNAL. */
	type?: string | null;
	/** Display name of the Tableau-managed business preference. */
	name?: string | null;
	/** The business preference's statements and Tableau-managed metadata. */
	properties?: TableauTableauKnowledgeserviceSemanticContextExternalProperties | null;
	/** Timestamp of the last successful sync, or null if never synced. */
	last_synced_at?: string | null;
	/** Id of the node this Tableau-managed business preference applies to. */
	target_node_id?: string | null;
};

/** Statements and metadata for a Tableau-managed business preference. */
export type TableauTableauKnowledgeserviceSemanticContextExternalProperties = {
	/** Statements Tableau supplies as part of this best practice. */
	statements?: Array<TableauTableauKnowledgeserviceStatementItem> | null;
	/** Identifier for where this Tableau-managed business preference came from. */
	source?: string | null;
	/** Timestamp of the latest Tableau-managed update, if recorded. */
	updated_at?: string | null;
	/** Category of the best practice this business preference represents, if recorded. */
	category?: string | null;
};

/** A user-managed or Tableau-managed business preference. */
export type TableauTableauKnowledgeserviceSemanticContextNode =
	| TableauTableauKnowledgeserviceSemanticContext
	| TableauTableauKnowledgeserviceSemanticContextExternal;

export type TableauTableauKnowledgeserviceSemanticContextProperties = {
	/** The stored statements on this business preference. */
	statements?: Array<TableauTableauKnowledgeserviceStatementItem> | null;
	/** True if the business preference applies to the whole graph. */
	is_global?: boolean | null;
	/** The business preference's kind, "statement" or "document". */
	kind?: string | null;
	/** Where the business preference came from, for example "mcp". */
	source?: string | null;
	/** Identity that last modified the business preference, if recorded. */
	updated_by?: string | null;
	/** Timestamp of the last update. */
	updated_at?: string | null;
	/** Source filename; present only when `kind` is `document`. */
	filename?: string | null;
};

export type TableauTableauKnowledgeserviceSeverity = string;

/** A stored statement. */
export type TableauTableauKnowledgeserviceStatementItem = {
	/** Stable id of the stored statement. */
	id?: string | null;
	/** The statement text. */
	statement?: string | null;
};

/** A set of nodes and the edges that connect them. */
export type TableauTableauKnowledgeserviceSubgraph = {
	/** Nodes in the subgraph. */
	nodes?: Array<TableauTableauKnowledgeserviceNode> | null;
	/** Edges among the subgraph's nodes. */
	edges?: Array<TableauTableauKnowledgeserviceEdge> | null;
};

/** A single graph-health improvement suggestion. */
export type TableauTableauKnowledgeserviceSuggestion = {
	/** Stable id of the suggestion. */
	id?: string | null;
	/** Suggestion type, a stable machine-readable identifier. */
	type?: string | null;
	/** Grouping category the suggestion falls under. */
	category?: string | null;
	/** Higher-level topic the category rolls up to. */
	topic?: string | null;
	/** Short human-readable summary. */
	title?: string | null;
	/** Full explanation of the issue. */
	detail?: string | null;
	/** Suggested fix. */
	recommended_action?: string | null;
	severity?: TableauTableauKnowledgeserviceSeverity | null;
	/** Ids of the nodes this suggestion applies to. */
	target_ids?: Array<string> | null;
	/** Extra type-specific detail. Keys and values vary by suggestion type and aren't constrained by the schema. */
	metadata?: Record<string, TableauJsonValue> | null;
};

/** An error hit while generating suggestions. */
export type TableauTableauKnowledgeserviceSuggestionError = {
	/** Error type identifier, for example `timeout` or `invalid_input`. */
	type?: string | null;
	/** Human-readable error message. */
	message?: string | null;
};

/** Full graph-health report: score, stats, metrics, and grouped suggestions. */
export type TableauTableauKnowledgeserviceSuggestionReport = {
	/** Overall health score, from 0 to 100. Null if not measurable. */
	health_score?: number | null;
	/** Aggregate graph counts. */
	stats?: TableauTableauKnowledgeserviceGraphStats | null;
	/** Per-metric coverage breakdown. */
	metrics?: Array<TableauTableauKnowledgeserviceHealthMetric> | null;
	/** Suggestions returned, after the filters and any truncation. */
	suggestions?: Array<TableauTableauKnowledgeserviceSuggestion> | null;
	/** Returned suggestions grouped by category. */
	categories?: Array<TableauTableauKnowledgeserviceCategoryGroup> | null;
	/** Returned suggestions grouped by topic. */
	topics?: Array<TableauTableauKnowledgeserviceTopicGroup> | null;
	/** Rollup counts of suggestions that match the filters. */
	summary?: TableauTableauKnowledgeserviceSuggestionSummary | null;
	/** Errors encountered while building the report. */
	errors?: Array<TableauTableauKnowledgeserviceSuggestionError> | null;
};

/** Rollup counts of suggestions that match the `severity` and `type` filters, counted before `limit` truncates the list. */
export type TableauTableauKnowledgeserviceSuggestionSummary = {
	/** Number of suggestions that match the filters, counted before truncation. The `suggestions` list is partial if this is greater than the number of suggestions returned. */
	total?: number | null;
	/** Suggestion count keyed by severity, counted before truncation. The `suggestions` list is partial if the counts add up to more than the number of suggestions returned. */
	by_severity?: { [key: string]: number } | null;
	/** Suggestion count keyed by type, counted before truncation. The `suggestions` list is partial if the counts add up to more than the number of suggestions returned. */
	by_type?: { [key: string]: number } | null;
	/** Suggestion count keyed by category, counted before truncation. The `suggestions` list is partial if the counts add up to more than the number of suggestions returned. */
	by_category?: { [key: string]: number } | null;
	/** Suggestion count keyed by topic, counted before truncation. The `suggestions` list is partial if the counts add up to more than the number of suggestions returned. */
	by_topic?: { [key: string]: number } | null;
	/** Number of errors encountered while building the report. */
	errors?: number | null;
};

/** Categories grouped under a topic. */
export type TableauTableauKnowledgeserviceTopicGroup = {
	/** Topic name. */
	topic?: string | null;
	/** Number of suggestions across the topic's categories. */
	count?: number | null;
	/** Highest severity among the topic's suggestions. */
	severity?: TableauTableauKnowledgeserviceSeverity | null;
	/** Category groups under this topic. */
	categories?: Array<TableauTableauKnowledgeserviceCategoryGroup> | null;
};

export type TableauTableauMetricqueryserviceTypesV1AbstractQuerySpecification =
	{
		abstract_query_string?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1BasicSpecification = {
	/** The filters applied to the metric. */
	filters?: Array<TableauTableauMetricqueryserviceTypesV1Filter> | null;
	measure?: TableauTableauMetricqueryserviceTypesV1Measure | null;
	time_dimension?: TableauTableauMetricqueryserviceTypesV1TimeDimension | null;
};

export type TableauTableauMetricqueryserviceTypesV1BatchGetMetricErrors = {
	/** The description the error.. */
	error?: string | null;
	/** The LUID of the metric that returns an error in a batch get metric response. */
	id?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1BenchmarkBreakdownOptions = {
	limit?: number | null;
};

export type TableauTableauMetricqueryserviceTypesV1CalculatedFilterField = {
	/** A Tableau calculation expression that defines the field to filter on. */
	calculation?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1CategoricalValue = {
	/** The boolean value of the categorical value. */
	bool_value?: boolean | null;
	/** The null value of the categorical value. */
	null_value?: string | null;
	/** The string value of the categorical value. */
	string_value?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1Certification = {
	is_certified?: boolean | null;
	modified_at?: string | null;
	modified_by?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1CompareConfig = {
	/** The configuration of the period of metric values being compared. */
	comparison?: string | null;
	comparison_period_override?: Array<TableauTableauMetricqueryserviceTypesV1ComparisonPeriodOverride> | null;
	/** A specific, fixed comparison period defined by explicit start and end dates. */
	specific_comparison?: TableauTableauMetricqueryserviceTypesV1SpecificComparison | null;
};

export type TableauTableauMetricqueryserviceTypesV1ComparisonPeriodOverride = {
	comparison_time?: TableauTableauMetricqueryserviceTypesV1TimeDimension | null;
	/** The granularity of the period of metric values being compared. */
	granularity?: string | null;
	reference_time?: TableauTableauMetricqueryserviceTypesV1TimeDimension | null;
};

export type TableauTableauMetricqueryserviceTypesV1Comparisons = {
	comparisons?: Array<TableauTableauMetricqueryserviceTypesV1ComparisonsComparison> | null;
	nestedComparison?: TableauTableauMetricqueryserviceTypesV1ComparisonsComparison | null;
};

export type TableauTableauMetricqueryserviceTypesV1ComparisonsComparison = {
	compare_config?: TableauTableauMetricqueryserviceTypesV1CompareConfig | null;
	/** The pointer to the primary form of time comparison returned for the metric. The outcome of the primary comparison is shown in the detail view for the metric. Default is 0. */
	index?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1ConditionFilter = {
	/** The field the condition filter operates on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
	/** The condition that determines which of the field's values pass the filter. */
	condition?: TableauTableauMetricqueryserviceTypesV1ConditionalFilterCondition | null;
	/** An alternate Tableau calculation expression to filter upon, used instead of the condition field. Supply either `condition` or `calculation`, not both. */
	calculation?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1ConditionalFilterCondition =
	{
		/** The display name (caption) of the field the condition evaluates. */
		field_caption?: string | null;
		/** The function to apply to the condition field. Includes aggregations (SUM, AVG, COUNT, and so on), date-part extractions (YEAR, MONTH, DAY, and so on), and date truncations (TRUNC_YEAR, TRUNC_MONTH, and so on). FUNCTION_AGG uses the field's default aggregation; FUNCTION_NONE uses the raw field value. */
		function?: string | null;
		/** The comparison operator, expressed as a literal symbol. Valid values: `=`, `<>`, `>`, `<`, `>=`, `<=`. */
		comparison?: string | null;
		/** The value the aggregated field is compared against. */
		value?: TableauTableauMetricqueryserviceTypesV1DataValue | null;
	};

export type TableauTableauMetricqueryserviceTypesV1ContributorsOptions = {
	limit?: number | null;
};

/** Specifies the data source columns containing the name of the month and the number of the day, week, month, quarter, and year that are associated with a given (Gregorian) calendar date of a custom calendar day. */
export type TableauTableauMetricqueryserviceTypesV1CustomCalendarConfiguration =
	{
		/** The name of the day of the year column. */
		day_of_year_field?: string | null;
		/** The name of column that contains the month name. */
		month_name_field?: string | null;
		/** The name of the day of the month of the year column. */
		month_of_year_field?: string | null;
		/** The name of the quarter column. */
		quarter_field?: string | null;
		/** The name of the column that contains the (Gregorian) calendar date. */
		reference_date_field?: string | null;
		/** The name of the week of the year column. */
		week_of_year_field?: string | null;
		/** The name of the year column. */
		year_field?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1DataValue = {
	/** A floating-point (decimal) value. */
	real?: number | null;
	/** An integer value. */
	integer?: number | null;
	/** A date or date-time value. */
	date?: string | null;
	/** A boolean (`true`/`false`) value. */
	boolean?: boolean | null;
	/** A string value. */
	string?: string | null;
	/** Represents an explicit null value. */
	null?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1Datasource = {
	/** The LUID for the datasource for a definition. */
	id?: string | null;
	id_type?: string | null;
	vizql_session_id?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecification =
	{
		basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecification | null;
		benchmark_sentiment_type?: string | null;
		/** The granularity of the period of metric values being compared. */
		minimum_granularity?: string | null;
		/** Optional custom name for the datasource benchmark. */
		name?: string | null;
		threshold_basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecification | null;
		threshold_viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecification | null;
		viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecification | null;
	};

export type TableauTableauMetricqueryserviceTypesV1Definition = {
	certification?: TableauTableauMetricqueryserviceTypesV1Certification | null;
	comparisons?: TableauTableauMetricqueryserviceTypesV1Comparisons | null;
	datasource_goals?: Array<TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecification> | null;
	/** The extension options of the definition. Describes which dimensions are allowed to be used in filters on the definitions metrics, or time granularity of the metrics. */
	extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptions | null;
	/** Information about how insights are calculated from a metric. For instance, whether or not an insight is generated */
	insights_options?: TableauTableauMetricqueryserviceTypesV1InsightsOptions | null;
	/** The metadata of the definition. */
	metadata?: TableauTableauMetricqueryserviceTypesV1Metadata | null;
	metrics?: Array<TableauTableauMetricqueryserviceTypesV1Metric> | null;
	/** Information about how a metric is displayed. */
	representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptions | null;
	/** The specification of the definition. Information used to calculate the values of metrics in the definition. For instance, the datasource, the measure, the time period, and the filters. */
	specification?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecification | null;
	/** The total number of metrics in the definition. */
	total_metrics?: string | null;
	/** The tags applied to the metric definition. */
	tags?: Array<TableauTableauMetricqueryserviceTypesV1Tag> | null;
};

export type TableauTableauMetricqueryserviceTypesV1DefinitionSpecification = {
	abstract_query_specification?: TableauTableauMetricqueryserviceTypesV1AbstractQuerySpecification | null;
	basic_specification?: TableauTableauMetricqueryserviceTypesV1BasicSpecification | null;
	datasource?: TableauTableauMetricqueryserviceTypesV1Datasource | null;
	/** If true, metrics related to a definition have a running total. If false, then totals are only for the defined time period of the measure. Defaults to false. Must be `false` when `temporality` is set to `TEMPORALITY_LATEST_POINT_IN_TIME`. */
	is_running_total?: boolean | null;
	viz_state_specification?: TableauTableauMetricqueryserviceTypesV1VizStateSpecification | null;
	/** Optional. Indicates whether the metric represents a cumulative aggregation over a time period or a latest point-in-time snapshot value. Omitting this field or sending `TEMPORALITY_UNSPECIFIED` is equivalent to `TEMPORALITY_OVER_TIME`. **Enum values:** - `TEMPORALITY_UNSPECIFIED` — Default value,… */
	temporality?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1DimensionFilterField = {
	/** The display name (caption) of the dimension field to filter on. */
	field_caption?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1DimensionLink = {
	/** The primary dimension field ID this link is associated with. Must reference a field in extension_options.allowed_dimensions. */
	field_id?: string | null;
	/** Display name for the link (e.g., 'View Regional Dashboard') */
	name?: string | null;
	urls?: Array<TableauTableauMetricqueryserviceTypesV1UrlValue> | null;
};

export type TableauTableauMetricqueryserviceTypesV1Entitlement = {
	/** If true, the entitlement is enabled. If false, the entitlement is disabled. */
	enabled?: boolean | null;
	entitlement_type?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1ExtensionOptions = {
	/** _(Required)_ Specifies which data source dimensions can be used as filters by metrics created using the definition. Values included are a comma separated list of data source column names. */
	allowed_dimensions?: Array<string> | null;
	/** _(Required)_ Specifies the span of time time that can be used to calculate metrics created using the definition. */
	allowed_granularities?: Array<string> | null;
	/** A list of the candidate definition IDs of metrics that are considered for correlation. */
	correlation_candidate_definition_ids?: Array<string> | null;
	custom_calendar?: TableauTableauMetricqueryserviceTypesV1CustomCalendarConfiguration | null;
	/** The granularity of the period of metric values being compared. */
	items?: string | null;
	/** The offset from today in days. Default is 0. */
	offset_from_today?: number | null;
	/** If true, calculates the offset from today and off_set_from_today is ignored. Default is false. */
	use_dynamic_offset?: boolean | null;
	/** Links that associate a definition's dimensions with external URLs. */
	dimension_links?: Array<TableauTableauMetricqueryserviceTypesV1DimensionLink> | null;
};

/** When `operator` is OPERATOR_ADVANCED_CONFIG, set exactly one advanced filter variant (for example, `quantitative_date_filter`, `set_filter`, or `condition_filter`). For OPERATOR_EQUAL or OPERATOR_NOT_EQUAL, use `field` and `categorical_values` instead. */
export type TableauTableauMetricqueryserviceTypesV1Filter = {
	/** _(Required)_ An array listing the values of the field to be operated on when the filter is applied to the metric data. The type of each member can be one of string, boolean, or null. */
	categorical_values?: Array<TableauTableauMetricqueryserviceTypesV1CategoricalValue> | null;
	/** _(Required)_ The data source field that contains the values of metric filter options. */
	field?: string | null;
	/** If `true`, results will include null values. If `false`, null values will be excluded. */
	include_null?: boolean | null;
	/** _(Required)_ The operator of the filter. Determines if the filter includes or excludes the specified categorical values. */
	operator?: string | null;
	/** A list of filter names used to specified the metric data to be returned. Available filter names are specified in the metric definition configuration. */
	values?: Array<string> | null;
	/** Filter by a condition or calculation expression. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	condition_filter?: TableauTableauMetricqueryserviceTypesV1ConditionFilter | null;
	/** String match filter (contains, starts with, ends with). Requires operator = OPERATOR_ADVANCED_CONFIG. */
	match_filter?: TableauTableauMetricqueryserviceTypesV1MatchFilter | null;
	/** Filter on a date range or bound. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	quantitative_date_filter?: TableauTableauMetricqueryserviceTypesV1QuantitativeDateFilter | null;
	/** Filter on a numeric range or bound. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	quantitative_numerical_filter?: TableauTableauMetricqueryserviceTypesV1QuantitativeNumericalFilter | null;
	/** Filter on a relative date range (last N months, current quarter, etc.). Requires operator = OPERATOR_ADVANCED_CONFIG. */
	relative_date_filter?: TableauTableauMetricqueryserviceTypesV1RelativeDateFilter | null;
	/** Filter on a set of values, with measure or calculated field support. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	set_filter?: TableauTableauMetricqueryserviceTypesV1SetFilter | null;
	/** Filter to the top or bottom N values of a measure. Requires operator = OPERATOR_ADVANCED_CONFIG. */
	top_n_filter?: TableauTableauMetricqueryserviceTypesV1TopNFilter | null;
};

/** Identifies the field a filter applies to. Set exactly one of `dimension_filter_field`, `measure_filter_field`, or `calculated_filter_field`. */
export type TableauTableauMetricqueryserviceTypesV1FilterField = {
	/** A filter field defined on a dimension. */
	dimension_filter_field?: TableauTableauMetricqueryserviceTypesV1DimensionFilterField | null;
	/** A filter field defined on an aggregated measure. */
	measure_filter_field?: TableauTableauMetricqueryserviceTypesV1MeasureFilterField | null;
	/** A filter field defined by a Tableau calculation. */
	calculated_filter_field?: TableauTableauMetricqueryserviceTypesV1CalculatedFilterField | null;
};

export type TableauTableauMetricqueryserviceTypesV1InsightsOptions = {
	nestedInsightSetting?: TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSetting | null;
	settings?: Array<TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSetting> | null;
};

export type TableauTableauMetricqueryserviceTypesV1InsightsOptionsInsightSetting =
	{
		benchmark_breakdown_options?: TableauTableauMetricqueryserviceTypesV1BenchmarkBreakdownOptions | null;
		contributors_options?: TableauTableauMetricqueryserviceTypesV1ContributorsOptions | null;
		/** Determines whether or not the insight setting is disabled. Defaults to false. to false. */
		disabled?: boolean | null;
		/** The type of the insight setting. > Note: `INSIGHT_TYPE_GOAL_BREAKDOWN` is deprecated and replaced with `INSIGHT_TYPE_BENCHMARK_BREAKDOWN`. `INSIGHT_TYPE_GOAL_BREAKDOWN` is no longer supported and may be removed in a future version of the API. */
		type?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1LastXPeriod = {
	include_current_period?: boolean | null;
	period?: number | null;
	period_type?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1Link = {
	link_name?: string | null;
	link_url?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1MatchFilter = {
	/** The field to match string values against. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
	/** Matches values that contain this substring. */
	contains?: string | null;
	/** Matches values that start with this substring. */
	starts_with?: string | null;
	/** Matches values that end with this substring. */
	ends_with?: string | null;
	/** If `true`, excludes the matching values instead of including them. */
	exclude?: boolean | null;
};

export type TableauTableauMetricqueryserviceTypesV1Measure = {
	/** The method used to aggregate the values of the measured data source field. */
	aggregation?: string | null;
	/** The data source field of the measure of the metric. */
	field?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1MeasureFilterField = {
	/** The display name (caption) of the measure field to filter on. */
	field_caption?: string | null;
	/** The aggregation function applied to the measure. */
	function?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1MeasurementPeriod = {
	/** _(Required)_ The time period used to aggregate the metric. */
	granularity?: string | null;
	last_x_period?: TableauTableauMetricqueryserviceTypesV1LastXPeriod | null;
	/** \- Options for how to define the period that measures are aggregated in. - `RANGE_CURRENT_PARTIAL` - use an aggregation of the measures in the current period up till now. - `RANGE_LAST_COMPLETE` - use an aggregation of the measures up till the end of the last complete period. -… */
	range?: string | null;
	specific_period?: TableauTableauMetricqueryserviceTypesV1SpecificPeriod | null;
};

export type TableauTableauMetricqueryserviceTypesV1Metadata = {
	created_at?: string | null;
	/** The version of the definition. Increments every time the definition is updated. */
	definition_version?: string | null;
	/** The description of the definition */
	description?: string | null;
	/** The LUID of the definition. */
	id?: string | null;
	last_updated_user?: TableauTableauMetricqueryserviceTypesV1MetadataUser | null;
	metric_version?: string | null;
	/** The name of the definition. */
	name?: string | null;
	nestedUser?: TableauTableauMetricqueryserviceTypesV1MetadataUser | null;
	related_links?: Array<TableauTableauMetricqueryserviceTypesV1Link> | null;
	/** The version of the schema of the definition. Current version is 1.0.0. */
	schema_version?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1MetadataUser = {
	id?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1Metric = {
	datasource_luid?: string | null;
	/** The LUID of the definition that the metric is related to. */
	definition_id?: string | null;
	goals?: TableauTableauMetricqueryserviceTypesV1MetricGoals | null;
	/** The LUID of the metric. */
	id?: string | null;
	/** If true, the metric is the default metric that is created for it's definition. If false, the metric was created by a user or programmatically. Default metrics can't be deleted unless their definition is deleted. */
	is_default?: boolean | null;
	/** If `true`, the metric is followed by a user or group. If `false`, the metric is not followed by any user or group. */
	is_followed?: boolean | null;
	/** The version of the metric. Increments every time the metric is updated. */
	metric_version?: string | null;
	/** The version of the schema of the metric. The current version is 1.0.0. */
	schema_version?: string | null;
	specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecification | null;
	/** A list of the tags of the metric. */
	tags?: Array<TableauTableauMetricqueryserviceTypesV1Tag> | null;
};

export type TableauTableauMetricqueryserviceTypesV1MetricGoals = {
	target?: TableauTableauMetricqueryserviceTypesV1TargetValueGoal | null;
	threshold?: TableauTableauMetricqueryserviceTypesV1Threshold | null;
};

export type TableauTableauMetricqueryserviceTypesV1MetricGroup = {
	group_metadata?: TableauTableauMetricqueryserviceTypesV1MetricGroupGroupMetadata | null;
	metrics?: Array<TableauTableauMetricqueryserviceTypesV1Metric> | null;
	nestedGroupMetadata?: TableauTableauMetricqueryserviceTypesV1MetricGroupGroupMetadata | null;
};

export type TableauTableauMetricqueryserviceTypesV1MetricGroupGroupMetadata = {
	/** The name of the metrics group. */
	group_label?: string | null;
	group_tags?: Array<string> | null;
};

export type TableauTableauMetricqueryserviceTypesV1MetricSpecification = {
	comparison?: TableauTableauMetricqueryserviceTypesV1CompareConfig | null;
	filters?: Array<TableauTableauMetricqueryserviceTypesV1Filter> | null;
	measurement_period?: TableauTableauMetricqueryserviceTypesV1MeasurementPeriod | null;
};

export type TableauTableauMetricqueryserviceTypesV1QuantitativeDateFilter = {
	/** An RFC 3339 date indicating the earliest date to filter on. Required when `quantitative_filter_type` is RANGE or MIN; empty otherwise. */
	min_date?: string | null;
	/** An RFC 3339 date indicating the latest date to filter on. Required when `quantitative_filter_type` is RANGE or MAX; empty otherwise. */
	max_date?: string | null;
	/** The date field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
	/** Determines how the min_date and max_date bounds are applied. RANGE: dates between min_date and max_date, inclusive. MIN: dates on or after min_date only (max_date ignored). MAX: dates on or before max_date only (min_date ignored). ONLY_NULL: null values only. ONLY_NON_NULL: non-null values only. */
	quantitative_filter_type?: string | null;
	/** Whether to include null values. Defaults to false. Only applies when `quantitative_filter_type` is RANGE, MIN, or MAX. */
	include_nulls?: boolean | null;
};

export type TableauTableauMetricqueryserviceTypesV1QuantitativeNumericalFilter =
	{
		/** A numerical value indicating the minimum value to filter on. Required when `quantitative_filter_type` is RANGE or MIN; ignored otherwise. */
		min?: number | null;
		/** A numerical value indicating the maximum value to filter on. Required when `quantitative_filter_type` is RANGE or MAX; ignored otherwise. */
		max?: number | null;
		/** The numeric field to filter on. */
		field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
		/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
		context?: boolean | null;
		/** Determines how the min and max bounds are applied. RANGE: values between min and max, inclusive. MIN: values greater than or equal to min only (max ignored). MAX: values less than or equal to max only (min ignored). ONLY_NULL: null values only. ONLY_NON_NULL: non-null values only. */
		quantitative_filter_type?: string | null;
		/** Whether to include null values. Defaults to false. Only applies when `quantitative_filter_type` is RANGE, MIN, or MAX. */
		include_nulls?: boolean | null;
	};

export type TableauTableauMetricqueryserviceTypesV1RelativeDateFilter = {
	/** The date field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
	/** The time unit for the relative date range (days, weeks, months, and so on). */
	period_type?: string | null;
	/** The direction of the relative date range. CURRENT: the current period. LAST/NEXT: the previous/next single period. LASTN/NEXTN: the previous/next N periods (requires range_n). TODATE: from the start of the current period through the anchor date. */
	date_range_type?: string | null;
	/** The number of periods for LASTN or NEXTN. Required and must be greater than 0 for those types; ignored otherwise. */
	range_n?: number | null;
	/** RFC 3339 anchor date for the relative range. Defaults to today when omitted. */
	anchor_date?: string | null;
	/** If `true`, includes null date values in the results. */
	include_nulls?: boolean | null;
};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptions = {
	/** (Optional) The [ISO 4217 code](https://en.wikipedia.org/wiki/ISO_4217) for the currency represented in the definition. `USD` is the default currency code if none is supplied in the request. */
	currency_code?: string | null;
	/** The number of decimal places to use for values of the metric. */
	decimal_places?: number | null;
	nestedNumberUnits?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnits | null;
	nestedRowLevelEntityNames?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNames | null;
	nestedRowLevelIDField?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDField | null;
	nestedRowLevelNameField?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameField | null;
	number_units?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnits | null;
	positive_only?: boolean | null;
	row_level_entity_names?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNames | null;
	row_level_id_field?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDField | null;
	row_level_name_field?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameField | null;
	/** Whether the favorable direction of the metric to increase or decrease, or is neutral. */
	sentiment_type?: string | null;
	/** The number format type of the definition. */
	type?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsNumberUnits =
	{
		/** The plural noun to use for the number unit. */
		plural_noun?: string | null;
		/** The singular noun to use for the number unit. */
		singular_noun?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelEntityNames =
	{
		/** The plural form of the expression describing the row level dimension of a data source. */
		entity_name_plural?: string | null;
		/** The singular form of the expression describing the row level dimension of a data source. The singular form of the expression describing the row level dimension of a data source. */
		entity_name_singular?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelIDField =
	{
		/** The data source column that contains the `identifier_label` of a row whose values will be aggregated for the metric. */
		identifier_col?: string | null;
		/** The value in `identifier_col` column that causes the row containing the label to be aggregated as part of the metric. */
		identifier_label?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1RepresentationOptionsRowLevelNameField =
	{
		/** The data source column that contains the name of a row whose values will be aggregated for the metric. */
		name_col?: string | null;
	};

export type TableauTableauMetricqueryserviceTypesV1SetFilter = {
	/** The set of values to filter on. */
	values?: Array<TableauTableauMetricqueryserviceTypesV1DataValue> | null;
	/** If `true`, excludes the specified values instead of including them. */
	exclude?: boolean | null;
	/** The field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
};

export type TableauTableauMetricqueryserviceTypesV1SpecificComparison = {
	/** The start date of the specific comparison period. */
	date?: string | null;
	/** The end date of the specific comparison period. */
	end_date?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1SpecificPeriod = {
	date?: string | null;
	end_date?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1Tag = {
	/** Specifies whether the tag is user defined or system defined. */
	category?: string | null;
	/** The timestamp of the tag in the form of: `2024-06-05T08:15:09Z`. */
	created_at?: string | null;
	/** The LUID of the user who created the tag. */
	created_by?: string | null;
	/** The LUID of the tag. */
	id?: string | null;
	/** The name of the tag. */
	value?: string | null;
};

/** The value set as the target for of the metric. */
export type TableauTableauMetricqueryserviceTypesV1TargetValueGoal = {
	/** Optional custom name for the target value goal. */
	name?: string | null;
	value?: number | null;
};

export type TableauTableauMetricqueryserviceTypesV1Threshold = {
	/** Optional custom name for the threshold. */
	name?: string | null;
	/** The sentiment type of the threshold. */
	threshold_sentiment_type?: string | null;
	/** The value of the threshold. */
	value?: number | null;
};

export type TableauTableauMetricqueryserviceTypesV1TimeDimension = {
	/** The data source field used for the time dimension of the metric. */
	field?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1TopNFilter = {
	/** The field to filter on. */
	field?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
	/** If `true`, applies this filter as a context filter, so that it is computed before other filters on the metric. */
	context?: boolean | null;
	/** Whether to return the top-ranked or bottom-ranked results. */
	direction?: string | null;
	/** The number of results to return (the N in top-N). */
	how_many?: number | null;
	/** The field whose aggregated values are used to rank the results. */
	field_to_measure?: TableauTableauMetricqueryserviceTypesV1FilterField | null;
};

export type TableauTableauMetricqueryserviceTypesV1UrlValue = {
	/** A literal string value (e.g., 'https://example.com?region=') */
	literal_value?: string | null;
	/** The field ID of the dimension whose value should be inserted. Must reference a valid field in the datasource. */
	field_id?: string | null;
};

export type TableauTableauMetricqueryserviceTypesV1VizStateSpecification = {
	/** A Base64 encoded string, typically generated via the advanced option in the Tableau user interface. */
	viz_state_string?: string | null;
};

export type TableauTableauMetricqueryserviceV1BatchGetDefinitionsByPostResponse =
	{
		definitions?: Array<TableauTableauMetricqueryserviceTypesV1Definition> | null;
		errors?: Array<TableauTableauMetricqueryserviceTypesV1BatchGetMetricErrors> | null;
	};

export type TableauTableauMetricqueryserviceV1BatchGetMetricsByPostResponse = {
	errors?: Array<TableauTableauMetricqueryserviceTypesV1BatchGetMetricErrors> | null;
	metrics?: Array<TableauTableauMetricqueryserviceTypesV1Metric> | null;
};

export type TableauTableauMetricqueryserviceV1CreateDefinitionResponse = {
	definition?: TableauTableauMetricqueryserviceTypesV1Definition | null;
};

export type TableauTableauMetricqueryserviceV1CreateMetricResponse = {
	metric?: TableauTableauMetricqueryserviceTypesV1Metric | null;
};

export type TableauTableauMetricqueryserviceV1CreateTagResponse = {
	tag?: TableauTableauMetricqueryserviceTypesV1Tag | null;
};

export type TableauTableauMetricqueryserviceV1GetDefinitionResponse = {
	/** A list of the candidate definitions of the metric. */
	candidate_definitions?: Array<TableauTableauMetricqueryserviceTypesV1Definition> | null;
	definition?: TableauTableauMetricqueryserviceTypesV1Definition | null;
};

export type TableauTableauMetricqueryserviceV1GetEntitlementsResponse = {
	/** The set of Pulse features that are enabled for a site. */
	entitlements?: Array<TableauTableauMetricqueryserviceTypesV1Entitlement> | null;
};

export type TableauTableauMetricqueryserviceV1GetMetricResponse = {
	metric?: TableauTableauMetricqueryserviceTypesV1Metric | null;
};

export type TableauTableauMetricqueryserviceV1GetOrCreateMetricResponse = {
	/** Indicates whether the metric is created. */
	is_metric_created?: boolean | null;
	metric?: TableauTableauMetricqueryserviceTypesV1Metric | null;
};

export type TableauTableauMetricqueryserviceV1ListDefinitionTagsResponse = {
	/** The list of definition tags for the site. Each entry includes the tag value and a count of how many definitions use it. */
	tags?: Array<TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTagResult> | null;
	/** Token to retrieve the next page of results, or empty if there are no more results in the list. */
	next_page_token?: string | null;
	/** If available, specifies the total number of items in a requested list */
	total_available?: number | null;
	nestedTag?: TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTag | null;
	nestedTagResult?: TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTagResult | null;
};

export type TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTag = {
	/** The value of the definition tag. */
	value?: string | null;
};

export type TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTagResult =
	{
		/** The definition tag. */
		tag?: TableauTableauMetricqueryserviceV1ListDefinitionTagsResponseTag | null;
		/** The number of definitions on the site that use this tag. */
		count?: number | null;
	};

export type TableauTableauMetricqueryserviceV1ListDefinitionsResponse = {
	/** A list of the metric definitions. */
	definitions?: Array<TableauTableauMetricqueryserviceTypesV1Definition> | null;
	/** Token to retrieve the next page of results, or empty if there are no more results in the list. */
	next_page_token?: string | null;
	/** The number of the page of in the list of paged results returned. */
	offset?: number | null;
	/** If available, specifies the total number of items in a requested list */
	total_available?: number | null;
};

export type TableauTableauMetricqueryserviceV1ListMetricsResponse = {
	/** A list of the metrics. */
	metrics?: Array<TableauTableauMetricqueryserviceTypesV1Metric> | null;
	/** Token to retrieve the next page of results, or empty if there are no more results in the list. */
	next_page_token?: string | null;
	/** Offset of the current page of metrics in the total count of metrics in the definition. */
	offset?: number | null;
	/** If available, specifies the total number of items in a requested list. */
	total_available?: number | null;
};

export type TableauTableauMetricqueryserviceV1UpdateDefinitionResponse = {
	definition?: TableauTableauMetricqueryserviceTypesV1Definition | null;
};

export type TableauTableauMetricqueryserviceV1UpdateMetricResponse = {
	metric?: TableauTableauMetricqueryserviceTypesV1Metric | null;
};

export type TableauTableauPulseEmbeddingsserviceV1FollowUpQuestion = {
	/** The content of the follow-up question. */
	content?: string | null;
	/** If `true`, the metric group context is resolved. If `false`, the metric group context could not be resolved. */
	metric_group_context_resolved?: boolean | null;
};

export type TableauTableauPulseEmbeddingsserviceV1GenerateInsightBriefResponse =
	{
		/** The follow-up questions returned for an insight brief. */
		follow_up_questions?: Array<TableauTableauPulseEmbeddingsserviceV1FollowUpQuestion> | null;
		/** The generation ID of the insight brief. */
		generation_id?: string | null;
		/** The group context of the insight brief. */
		group_context?: Array<TableauTableauPulseInsightsserviceV1InsightBundleInput> | null;
		/** The markup of the insight brief. Markup may contain markdown or HTML. */
		markup?: string | null;
		/** If `true`, there is not enough information to generate an insight brief. If `false`, there is enough information to generate an insight brief. */
		not_enough_information?: boolean | null;
		/** The source insights of the insight brief. */
		source_insights?: Array<TableauTableauPulseInsightsserviceV1Insight> | null;
	};

/** Metadata from user feedback about insights, used for scoring calculations. */
export type TableauTableauPulseInsightsserviceTypesV1InsightFeedbackMetadata = {
	candidate_definition_id?: string | null;
	dimension_hash?: string | null;
	score?: number | null;
	type?: string | null;
};

export type TableauTableauPulseInsightsserviceV1ColumnInfo = {
	label?: string | null;
};

export type TableauTableauPulseInsightsserviceV1CorrelationCandidateDefinition =
	{
		extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptions | null;
		/** The LUID of of a metric being considered as a correlation candidate. */
		id?: string | null;
		/** The name of the correlation candidate. */
		name?: string | null;
		representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptions | null;
		specification?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecification | null;
	};

export type TableauTableauPulseInsightsserviceV1Error = {
	/** The error code. */
	code?: string | null;
	/** The error message. */
	message?: string | null;
};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleBANResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleBasicResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleBreakdownResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleDetailResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleExplorationResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse =
	{
		error?: TableauTableauPulseInsightsserviceV1Error | null;
		result?: TableauTableauPulseInsightsserviceV1InsightBundle | null;
	};

export type TableauTableauPulseInsightsserviceV1GenerateInsightBundleSpringboardResponse =
	{
		bundle_response?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleResponse | null;
	};

export type TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponse =
	{
		measurement_periods?: Array<TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodResult> | null;
		nestedMeasurementPeriodInfo?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodInfo | null;
		nestedMeasurementPeriodResult?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodResult | null;
	};

export type TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodInfo =
	{
		range?: string | null;
	};

export type TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodResult =
	{
		error?: TableauTableauPulseInsightsserviceV1Error | null;
		info?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponseMeasurementPeriodInfo | null;
		measurement_period?: TableauTableauMetricqueryserviceTypesV1MeasurementPeriod | null;
	};

export type TableauTableauPulseInsightsserviceV1Goals = {
	datasource_goals?: Array<TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecification> | null;
	metric_goals?: TableauTableauMetricqueryserviceTypesV1MetricGoals | null;
	target?: TableauTableauMetricqueryserviceTypesV1TargetValueGoal | null;
};

export type TableauTableauPulseInsightsserviceV1InputMetric = {
	/** A list of the correlation candidates of the metric. */
	candidates?: Array<TableauTableauPulseInsightsserviceV1CorrelationCandidateDefinition> | null;
	definition?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecification | null;
	extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptions | null;
	goals?: TableauTableauPulseInsightsserviceV1Goals | null;
	insights_options?: TableauTableauMetricqueryserviceTypesV1InsightsOptions | null;
	metric_specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecification | null;
	representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptions | null;
};

export type TableauTableauPulseInsightsserviceV1Insight = {
	/** The overall characterization of whether the insights in a bundle are normal or show something unusual about the metric. Currently returns `CHARACTERIZATION_UNSPECIFIED` for all insights. */
	characterization?: string | null;
	content?: string | null;
	/** Key quantitative values for the insight. */
	facts?: TableauGoogleProtobufStruct | null;
	generation_id?: string | null;
	/** The LUID of the insight. */
	id?: string | null;
	insight_feedback_metadata?: TableauTableauPulseInsightsserviceTypesV1InsightFeedbackMetadata | null;
	/** The insight text in the specified format, either HTML or text. */
	markup?: string | null;
	/** The question that the insight answers. */
	question?: string | null;
	/** A quantity Pulse generates to rate how useful an insight is to a user. Returns `-1` if there was an error in generating the insight. */
	score?: number | null;
	table?: TableauTableauPulseInsightsserviceV1Table | null;
	/** The type of insight. Depending on the bundle insight groups type, could be any of: - `popc` - Period over period change. For instance, the change in sales from last month to this month. - `riskmo` - Risky monopoly. Contributors that stand out as as having a clearly dominant impact on the value… */
	type?: string | null;
	/** The version of the insight type. */
	version?: number | null;
	/** The (vega-lite)[https://vega.github.io/] data for a chart produced when Tableau Pulse can generate a single chart for all insights in a bundle. */
	viz?: TableauGoogleProtobufStruct | null;
	/** The resolved time period that the insight analysis covers. */
	resolved_analysis_time?: TableauTableauPulseInsightsserviceV1ResolvedAnalysisTime | null;
};

export type TableauTableauPulseInsightsserviceV1InsightBundle = {
	/** The overall characterization of whether the insights in a bundle are normal or show something unusual about the metric. Currently returns `CHARACTERIZATION_UNSPECIFIED` for all insights. */
	characterization?: string | null;
	/** Whether or not any errors were encountered when generating the bundle. */
	has_errors?: boolean | null;
	insight_groups?: Array<TableauTableauPulseInsightsserviceV1InsightGroup> | null;
};

export type TableauTableauPulseInsightsserviceV1InsightBundleInput = {
	metadata?: TableauTableauPulseInsightsserviceV1MetricMetadata | null;
	metric?: TableauTableauPulseInsightsserviceV1InputMetric | null;
};

export type TableauTableauPulseInsightsserviceV1InsightGroup = {
	error?: TableauTableauPulseInsightsserviceV1Error | null;
	insights?: Array<TableauTableauPulseInsightsserviceV1InsightResponse> | null;
	summaries?: Array<TableauTableauPulseInsightsserviceV1SummaryResponse> | null;
	/** The type of bundle containing the insight group. The type could be one of: - `springboard` - Shows the current value, period over period change, and the highest ranked insight for the metric. - `detail` - Shows insights on performance over time of the metric, a summary visualization of metric… */
	type?: string | null;
};

export type TableauTableauPulseInsightsserviceV1InsightResponse = {
	error?: TableauTableauPulseInsightsserviceV1Error | null;
	insight_type?: string | null;
	result?: TableauTableauPulseInsightsserviceV1Insight | null;
	/** Details about why the insight was skipped, when applicable. */
	skip_details?: TableauTableauPulseInsightsserviceV1SkipDetails | null;
};

export type TableauTableauPulseInsightsserviceV1MetricMetadata = {
	/** _(Required)_ The LUID of the metric definition. */
	definition_id?: string | null;
	/** _(Required)_ The LUID of the metric. */
	metric_id?: string | null;
	/** _(Required)_ The name of the metric. */
	name?: string | null;
	/** A list of the tags applied to an insight bundle. */
	tags?: Array<TableauTableauMetricqueryserviceTypesV1Tag> | null;
};

export type TableauTableauPulseInsightsserviceV1ResolvedAnalysisTime = {
	/** The resolved analysis window, formatted for display (for example, "March 2020"). Empty string when not applicable. */
	time_period?: string | null;
	/** The resolved comparison window, formatted for display (for example, "March 2019"). Empty string when not applicable or when no comparison was requested. */
	comparison_time_period?: string | null;
};

export type TableauTableauPulseInsightsserviceV1Row = {
	entries?: Array<TableauTableauPulseInsightsserviceV1RowEntryResult> | null;
};

export type TableauTableauPulseInsightsserviceV1RowEntry = {
	formatted_value?: string | null;
};

export type TableauTableauPulseInsightsserviceV1RowEntryResult = {
	error?: TableauTableauPulseInsightsserviceV1Error | null;
	value?: TableauTableauPulseInsightsserviceV1RowEntry | null;
};

/** Indicates that the insight was skipped rather than computed. Returned as an alternative to a result or error in the insight response. */
export type TableauTableauPulseInsightsserviceV1SkipDetails = {
	/** The reason the insight was skipped. DISABLED: the insight type is disabled for this metric or site. PRECONDITION_FAILED: the insight type's preconditions were not met (for example, insufficient data or an unsupported metric configuration). */
	reason?: string | null;
};

export type TableauTableauPulseInsightsserviceV1Summary = {
	/** The LUID of the summary Einstein GPT request to generate the summary text. */
	generation_id?: string | null;
	/** The LUID of the insight summary. */
	id?: string | null;
	/** The timestamp of the last attempted summary generation in in the form of: `2024-06-05T08:15:09Z`. */
	last_attempted_timestamp?: string | null;
	/** The text of the summary. */
	markup?: string | null;
	/** The timestamp of the summary generation in the form of: `2024-06-05T08:15:09Z`. */
	timestamp?: string | null;
	/** The visualization data for the summary. */
	viz?: TableauGoogleProtobufStruct | null;
};

export type TableauTableauPulseInsightsserviceV1SummaryResponse = {
	error?: TableauTableauPulseInsightsserviceV1Error | null;
	result?: TableauTableauPulseInsightsserviceV1Summary | null;
};

export type TableauTableauPulseInsightsserviceV1Table = {
	columns?: Array<TableauTableauPulseInsightsserviceV1ColumnInfo> | null;
	rows?: Array<TableauTableauPulseInsightsserviceV1Row> | null;
};

export type TableauTableauPulseSubscriptionserviceTypesV1ChannelPreferences = {
	availability?: string | null;
	channel?: string | null;
	status?: string | null;
};

export type TableauTableauPulseSubscriptionserviceTypesV1Follower = {
	/** The LUID of a group being subscribed to a metric. */
	group_id?: string | null;
	/** The LUID of a user being subscribed to a metric. */
	user_id?: string | null;
};

export type TableauTableauPulseSubscriptionserviceTypesV1MetricFollowerCount = {
	/** The number of unique users subscribed to the metric. */
	follower_count?: number | null;
	/** The LUID of the metric whose users are being counted. */
	metric_id?: string | null;
};

export type TableauTableauPulseSubscriptionserviceTypesV1MetricGroupingPreferences =
	{
		group_by?: string | null;
		sort_order?: string | null;
	};

export type TableauTableauPulseSubscriptionserviceTypesV1RecommendedMetrics = {
	metrics?: Array<TableauTableauMetricqueryserviceTypesV1Metric> | null;
	/** The type of recommendation to return. */
	recommendation_type?: string | null;
};

export type TableauTableauPulseSubscriptionserviceTypesV1Subscription = {
	/** The time the subscription was created. */
	create_time?: string | null;
	follower?: TableauTableauPulseSubscriptionserviceTypesV1Follower | null;
	/** The LUID of the subscription. */
	id?: string | null;
	/** The LUID of the metric being subscribed to. */
	metric_id?: string | null;
	/** The time the subscription was last updated. */
	update_time?: string | null;
};

export type TableauTableauPulseSubscriptionserviceV1BatchCreateSubscriptionsResponse =
	{
		subscriptions?: Array<TableauTableauPulseSubscriptionserviceTypesV1Subscription> | null;
	};

export type TableauTableauPulseSubscriptionserviceV1BatchGetMetricFollowerCountsResponse =
	{
		follower_counts?: Array<TableauTableauPulseSubscriptionserviceTypesV1MetricFollowerCount> | null;
	};

export type TableauTableauPulseSubscriptionserviceV1BatchGetSubscriptionsResponse =
	{
		subscriptions?: Array<TableauTableauPulseSubscriptionserviceTypesV1Subscription> | null;
	};

export type TableauTableauPulseSubscriptionserviceV1CreateSubscriptionResponse =
	{
		subscription?: TableauTableauPulseSubscriptionserviceTypesV1Subscription | null;
	};

export type TableauTableauPulseSubscriptionserviceV1GetRecommendedMetricsResponse =
	{
		recommended_metrics?: Array<TableauTableauPulseSubscriptionserviceTypesV1RecommendedMetrics> | null;
	};

export type TableauTableauPulseSubscriptionserviceV1GetSubscriptionResponse = {
	/** The LUID of the subscription being requested. */
	subscription?: TableauTableauPulseSubscriptionserviceTypesV1Subscription | null;
};

export type TableauTableauPulseSubscriptionserviceV1GetUserPreferencesResponse =
	{
		user_preferences_response?: TableauTableauPulseSubscriptionserviceV1UserPreferencesResponse | null;
	};

export type TableauTableauPulseSubscriptionserviceV1ListFollowedMetricsGroupsResponse =
	{
		errors?: Array<TableauTableauMetricqueryserviceTypesV1BatchGetMetricErrors> | null;
		group_by?: string | null;
		metric_groups?: Array<TableauTableauMetricqueryserviceTypesV1MetricGroup> | null;
		sort_order?: string | null;
	};

export type TableauTableauPulseSubscriptionserviceV1ListSubscriptionsResponse =
	{
		/** The token to retrieve the next page of results. */
		next_page_token?: string | null;
		subscriptions?: Array<TableauTableauPulseSubscriptionserviceTypesV1Subscription> | null;
	};

export type TableauTableauPulseSubscriptionserviceV1UpdateUserPreferencesResponse =
	{
		user_preferences_response?: TableauTableauPulseSubscriptionserviceV1UserPreferencesResponse | null;
	};

export type TableauTableauPulseSubscriptionserviceV1UserPreferencesResponse = {
	cadence?: string | null;
	channel_preferences?: Array<TableauTableauPulseSubscriptionserviceTypesV1ChannelPreferences> | null;
	digest_metric_filter?: string | null;
	metric_grouping_preferences?: TableauTableauPulseSubscriptionserviceTypesV1MetricGroupingPreferences | null;
	user_id?: string | null;
};

export type TableauTableauSearchContentResponse = {
	/** An array of the returned resources. */
	content?: {
		[key: string]:
			| Record<string, TableauJsonValue>
			| Array<Record<string, TableauJsonValue>>;
	} | null;
	/** The internal Tableau address of the resource returned. */
	uri?: string | null;
};

export type TableauTableauSearchPageOfContentResponse = {
	/** Array of items, and their detailed attributes, returned by a search. Item attributes vary depending on the content type of the item. > Note: The schema shown here is a flexible abstract that can accommodate the attributes of every supported content type. */
	items?: Array<TableauTableauSearchContentResponse> | null;
	/** The number of items returned for each response page. */
	limit?: number | null;
	/** The URI of the user's current search. */
	next?: string | null;
	/** The number of the page in the list of response pages returned by the search. */
	pageIndex?: number | null;
	/** The URI of the user's last search. */
	prev?: string | null;
	/** The number of the first item on the response page in the total list of returned items. */
	startIndex?: number | null;
	/** The total number of items returned. Maximum number of items returned is 10,000. */
	total?: number | null;
	hits?: {
		/** Array of items, and their detailed attributes, returned by a search. Item attributes vary depending on the content type of the item. > Note: The schema shown here is a flexible abstract that can accommodate the attributes of every supported content type. */
		items?: Array<TableauTableauSearchContentResponse> | null;
		/** The number of items returned for each response page. */
		limit?: number | null;
		/** The URI of the user's current search. */
		next?: string | null;
		/** The number of the page in the list of response pages returned by the search. */
		pageIndex?: number | null;
		/** The URI of the user's last search. */
		prev?: string | null;
		/** The number of the first item on the response page in the total list of returned items. */
		startIndex?: number | null;
		/** The total number of items returned. Maximum number of items returned is 10,000. */
		total?: number | null;
	} | null;
};

export type TableauTableauSearchSearchResultsRepresentationV2 = {
	/** The filter expression applied to the returned suggestions. */
	filter?: string | null;
	/** The suggested items returned. */
	hits?: TableauTableauSearchPageOfContentResponse | null;
	/** The sort order specified in the request. */
	sort?: string | null;
	/** The terms the returned suggestions are related to. */
	terms?: string | null;
};

export type TableauTableauUsagestatsV1ContentItemId = {
	luid?: string | null;
	/** The content type of the specified item, for instance: workbook, flow, and datasource. Note the content type of a member of the `content_items` array refers to a single instance of a resource. */
	type?: string | null;
};

export type TableauTableauUsagestatsV1ContentItemUsageStats = {
	/** The LUID of the content item whose usage statistics are being returned. */
	content?: TableauTableauUsagestatsV1ContentItemId | null;
	usage?: TableauTableauUsagestatsV1UsageStats | null;
};

export type TableauTableauUsagestatsV1ContentItemUsageStatsList = {
	content_items?: Array<TableauTableauUsagestatsV1ContentItemUsageStats> | null;
	errors?: Array<TableauTableauUsagestatsV1ErrorInfo> | null;
};

export type TableauTableauUsagestatsV1ErrorInfo = {
	/** The error code for a failure to return statistics for a content item in the requested batch. */
	httpErrorCode?: number | null;
	/** The error message for a failure to return statistics for a content item in the requested batch. */
	message?: string | null;
};

export type TableauTableauUsagestatsV1UsageStats = {
	/** The number of times the content item has been marked as used in the last month. */
	hitsLastOneMonthTotal?: number | null;
	/** The number of times the content item has been marked as used in the last three months. */
	hitsLastThreeMonthsTotal?: number | null;
	/** The number of times the content item has been marked as used in the last twelve months. */
	hitsLastTwelveMonthsTotal?: number | null;
	/** The number of times the content item has been marked as used in the last two weeks. */
	hitsLastTwoWeeksTotal?: number | null;
	/** The number of times the content item has been marked as used. */
	hitsTotal?: number | null;
};

export type TableauOperationInputs = {
	'collections.create': {
		/** (Optional) Description for the new collection. */
		description?: string;
		/** Name for the new collections. If this name already exists for the user, a number will be appended. */
		name: string;
	};
	'collections.delete': {
		luid: string;
	};
	'collections.deleteMany': {
		/** Use `luids` query param to supply a list of the LUIDs of collections to be deleted (for example: collections?luids=40a06f8b-a3d7-4fd6-b943-bff3ff75ffd5,4d951950-b3f1-4b3d-90cb-6cfb17d5065f). Alternately, use a single luid path param to delete a single collection (for example:… */
		luids: Array<string>;
	};
	'collections.get': {
		/** The LUID of the collection to return details for. */
		luid: string;
	};
	'collections.items.addMany': {
		/** The LUID of the collection that items are being added to. */
		luid: string;
		/** A list of the items to add to or remove from a collection. */
		items?: Array<TableauTableauCollectionsserviceCollectionAddItemModelInput>;
	};
	'collections.items.list': {
		/** (Optional) The field(s) that will be used to filter results.<p>Valid options include: `ownerLuid`; `title`; `createdTime`; `modifiedTime`; `luid`; `type`; `favorite`. </p><p>For more information, see [Filtering and… */
		filter?: string;
		/** The LUID of the collection whose items are being listed. */
		luid: string;
		/** (Optional) The page number of returnable items to provide in response. The default value is 1. */
		pageNumber?: number;
		/** (Optional) The number of items to return per response page. The default value is 100. */
		pageSize?: number;
		/** (Optional) The name of the field used to sort results. Valid options include: `position`; `createdTime`; `modifiedTime`; `ownerName`; `title`; `type`.<p>Sort direction can be `asc` or `desc`, default is `asc` if no direction is provided.</p><p>For more information, see [Filtering and… */
		sort?: string;
	};
	'collections.items.removeMany': {
		/** The LUID of the collection that items are being removed from. */
		luid: string;
		/** A list of the items to add to or remove from a collection. */
		items?: Array<TableauTableauCollectionsserviceCollectionAddItemModelInput>;
	};
	'collections.items.reorder': {
		luid: string;
		/** A list of item orderings to reorder collection items */
		itemOrderings?: Array<TableauTableauCollectionsserviceCollectionOrderItemModelInput>;
	};
	'collections.list': {
		/** (Optional) The field(s) that will be used to filter results.<p>Valid options include: `ownerLuid`; `visibility`; `createdTime`; `updatedTime`; `luid`; `siteId`; `favorite`. </p><p>For more information, see [Filtering and… */
		filter?: string;
		/** (Optional) The page number of returnable items to provide in response. The default value is 1. */
		pageNumber?: number;
		/** (Optional) The number of items to return per response page. The default value is 100. */
		pageSize?: number;
		/** (Optional) The name of the field used to sort results. Valid options include: `visibility`; `createdTime`; `updatedTime`; `ownerName`; `name`; `modifiedTime`.<p>Sort direction can be `asc` or `desc`, default is `asc` if no direction is provided.</p><p>For more information, see [Filtering and… */
		sort?: string;
	};
	'collections.updateMany': {
		items?: Array<TableauTableauCollectionsserviceBatchUpdateCollectionModelInput>;
	};
	'content.search': {
		/** *(Optional)* An expression to filter the response using one of the following parameters, or a combination of expressions separated by a comma. - `type` The content type, using the `eq` or `in` operator in expressions like: `?filter=type:eq:workbook` `?filter=type:in:[workbook,datasource]` >… */
		filter?: string;
		/** *(Optional)* The number of items to return on each response page. The default is 10. */
		limit?: number;
		/** <br />*(Optional)* The sorting method for items returned, based on the popularity of the item. You can sort based on: - `hitsTotal` - The number of times a content item has been viewed since it was created. - `hitsSmallSpanTotal` The number of times viewed in the last month. -… */
		order_by?: string;
		/** *(Optional)* The number of the page in the list response pages to return. Maximum number of items returned is 2,000 */
		page?: number;
		/** *(Optional)* One or more terms the search uses as the basis for which items are relevant to return. The items may be of any supported content type. The relevance may be assessed based on any element of a given item. If no terms are supplied, then results will be based filtering and page size limits. */
		terms?: string;
	};
	'content.suggest': {
		/** A filter to restrict suggestions to specified content types. The supported operators are: `in` and `eq`. For instance, the parameter: `filter:in:workbooks,datasources` would limit suggestions returned to only those for workbooks and data sources. */
		filter?: string;
		/** The number of suggestions to return. The default is 10. */
		limit?: number;
		/** A comma separated list of luids that will be prioritized in scoring of content items matched to suggest. */
		recentsLuids?: string;
		/** The term that is matched to find suggestions. */
		terms: string;
	};
	'customDomains.createSettings': {
		/** The LUID of the Tableau site associated with the custom domain. */
		site_luid: string;
		/** The custom domain associated with the Tableau site. */
		custom_domain?: string;
		/** The provisioning status of the custom domain. */
		status?:
			| 'Requested'
			| 'CnameVerificationRequested'
			| 'CnameVerificationInProgress'
			| 'CnameVerificationFailed'
			| 'CnameVerificationSuccess'
			| 'Provisioning'
			| 'Deleting'
			| 'CustomDomainProvisioned';
		/** The TLS certificate for the custom domain, including the CA certs. The form of the certificate is: ``` -----BEGIN CERTIFICATE----- MIIGiTCCBHGgAwIBAgIIY5dpPr2gQjowDQYJKoZIhvcNAQENBQAwgYsxCzAJBgNV … A7jcIyoWtoPP1rZ3VjP4LIVVro8pce7MNtD9CzUYN8kQk1iftBKWjcCd20Km -----END CERTIFICATE----- -----BEGIN… */
		tls_certificate?: string;
		/** The private key corresponding to the TLS certificate. ``` -----BEGIN PRIVATE KEY----- MIIEpAIBAAKCAQEAgN9TePjxsgvjZ8QERQILf3YbofaBHGks5E3k9dRP0cx7sw1O … xpAh+dRkr0vjsj/ZnJyYfaUQDcV4wslFcn6eKoINEQrtBj40P1iqig== -----END PRIVATE KEY----- ``` */
		tls_certificate_private_key?: string;
	};
	'customDomains.deleteSettings': {
		/** The LUID of the Tableau site associated with the custom domain. */
		site_luid: string;
	};
	'customDomains.get': {
		/** The LUID of the Tableau site associated with the custom domain. */
		site_luid: string;
	};
	'customDomains.getSettings': {
		/** The LUID of the Tableau site. */
		site_luid: string;
	};
	'customDomains.updateSettings': {
		/** The LUID of the Tableau site associated with the custom domain. */
		site_luid: string;
		/** The custom domain associated with the Tableau site. */
		custom_domain?: string;
		/** The provisioning status of the custom domain. */
		status?:
			| 'Requested'
			| 'CnameVerificationRequested'
			| 'CnameVerificationInProgress'
			| 'CnameVerificationFailed'
			| 'CnameVerificationSuccess'
			| 'Provisioning'
			| 'Deleting'
			| 'CustomDomainProvisioned';
		/** The TLS certificate for the custom domain, including the CA certs. The form of the certificate is: ``` -----BEGIN CERTIFICATE----- MIIGiTCCBHGgAwIBAgIIY5dpPr2gQjowDQYJKoZIhvcNAQENBQAwgYsxCzAJBgNV … A7jcIyoWtoPP1rZ3VjP4LIVVro8pce7MNtD9CzUYN8kQk1iftBKWjcCd20Km -----END CERTIFICATE----- -----BEGIN… */
		tls_certificate?: string;
		/** The private key corresponding to the TLS certificate. ``` -----BEGIN PRIVATE KEY----- MIIEpAIBAAKCAQEAgN9TePjxsgvjZ8QERQILf3YbofaBHGks5E3k9dRP0cx7sw1O … xpAh+dRkr0vjsj/ZnJyYfaUQDcV4wslFcn6eKoINEQrtBj40P1iqig== -----END PRIVATE KEY----- ``` */
		tls_certificate_private_key?: string;
	};
	'customViews.delete': {
		customViewId: string;
	};
	'customViews.get': {
		customViewId: string;
	};
	'customViews.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
	};
	'customViews.update': {
		customViewId: string;
		customView: {
			name?: string;
			shared?: boolean;
			owner?: {
				id: string;
			};
		};
	};
	'dataSources.connections.list': {
		dataSourceId: string;
	};
	'dataSources.delete': {
		dataSourceId: string;
	};
	'dataSources.download': {
		dataSourceId: string;
		includeExtract?: boolean;
	};
	'dataSources.get': {
		dataSourceId: string;
	};
	'dataSources.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
		fields?: string;
	};
	'dataSources.publish': {
		datasourceType: string;
		overwrite?: boolean;
		asJob?: boolean;
		skipConnectionCheck?: boolean;
		append?: boolean;
		datasource: {
			name: string;
			project: {
				id: string;
			};
			description?: string;
			revisionNotes?: string;
			useRemoteQueryAgent?: boolean;
		};
		file: FileInput;
	};
	'dataSources.refresh': {
		dataSourceId: string;
	};
	'dataSources.revisions.delete': {
		dataSourceId: string;
		revisionNumber: string;
	};
	'dataSources.revisions.list': {
		dataSourceId: string;
		pageSize?: number;
		pageNumber?: number;
	};
	'dataSources.update': {
		dataSourceId: string;
		datasource: {
			name?: string;
			description?: string;
			project?: {
				id: string;
			};
			owner?: {
				id: string;
			};
			certificationNote?: string;
			isCertified?: boolean;
		};
	};
	'extensions.blockList.create': {
		block_list_item_luid?: string;
		/** Location of the dashboard extension to be blocked from a site. */
		url?: string;
	};
	'extensions.blockList.delete': {
		block_list_item_luid: string;
	};
	'extensions.blockList.get': {
		block_list_item_luid: string;
	};
	'extensions.blockList.list': Record<string, never>;
	'extensions.connections.create': {
		connection_brief?: TableauTableauAnalyticsextensionsV1ConnectionBriefInput;
		connection_luid?: string;
		/** Required. The location of an external service (TabPy, Rserve, EINSTEIN_DISCOVERY, Generic API, or other) that responds to your analytics extension requests. The case sensitive value must be a URI, IPv4 or IPv6 address that is a maximum of 255 Unicode characters. Starting in Tableau Server 2022.1… */
		host?: string;
		/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
		is_auth_enabled?: boolean;
		/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
		is_ssl_enabled?: boolean;
		/** For Tableau Cloud: A password is always required. */
		password?: string;
		/** Required. Integer between 1 and 65535. */
		port?: number;
		/** For Tableau Cloud: A username is always required. */
		username?: string;
	};
	'extensions.connections.delete': {
		connection_luid: string;
	};
	'extensions.connections.get': {
		connection_luid: string;
	};
	'extensions.connections.list': Record<string, never>;
	'extensions.connections.update': {
		connection_luid: string;
		connection_brief?: TableauTableauAnalyticsextensionsV1ConnectionBriefInput;
		/** Required. The location of an external service (TabPy, Rserve, EINSTEIN_DISCOVERY, Generic API, or other) that responds to your analytics extension requests. The case sensitive value must be a URI, IPv4 or IPv6 address that is a maximum of 255 Unicode characters. Starting in Tableau Server 2022.1… */
		host?: string;
		/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
		is_auth_enabled?: boolean;
		/** For Tableau Cloud: The value is always true. For on premise Tableau servers: Optional. Set to true if authentication is enabled on the external service. If true, username and password are required. Default is false. */
		is_ssl_enabled?: boolean;
		/** For Tableau Cloud: A password is always required. */
		password?: string;
		/** Required. Integer between 1 and 65535. */
		port?: number;
		/** For Tableau Cloud: A username is always required. */
		username?: string;
	};
	'extensions.safeList.create': {
		/** When true, the extension has access to underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
		allow_full_data?: boolean;
		/** When true, the user will be prompted to grant an extension access to the underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
		prompt_needed?: boolean;
		safe_list_item_luid?: string;
		/** Location (URL) of the dashboard extension to be allowed on a site. */
		url?: string;
	};
	'extensions.safeList.delete': {
		safe_list_item_luid: string;
	};
	'extensions.safeList.get': {
		safe_list_item_luid: string;
	};
	'extensions.safeList.list': Record<string, never>;
	'extensions.safeList.update': {
		safe_list_item_luid: TableauJsonValue;
		/** When true, the extension has access to underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
		allow_full_data?: boolean;
		/** When true, the user will be prompted to grant an extension access to the underlying data of a workbook. This setting is only effective when the extension is on the site safe list. Default is false. */
		prompt_needed?: boolean;
		/** Location (URL) of the dashboard extension to be allowed on a site. */
		url?: string;
	};
	'extensions.serverAnalytics.get': Record<string, never>;
	'extensions.serverAnalytics.update': {
		enabled?: boolean;
	};
	'extensions.serverDashboard.get': Record<string, never>;
	'extensions.serverDashboard.update': {
		block_list_items?: Array<TableauTableauExtensionsDashboardV1BlockListItemInput>;
		/** Specifies whether sandboxed extensions are allowed to run on the site. */
		extensions_enabled?: boolean;
	};
	'extensions.siteAnalytics.get': Record<string, never>;
	'extensions.siteAnalytics.update': {
		enabled?: boolean;
	};
	'extensions.siteDashboard.get': Record<string, never>;
	'extensions.siteDashboard.update': {
		/** Specifies whether sandboxed extensions are allowed to run on the site. */
		allow_sandboxed?: boolean;
		/** Specifies whether extensions are allowed to run on the site. */
		extensions_enabled?: boolean;
		safe_list_items?: Array<TableauTableauExtensionsDashboardV1SafeListItemInput>;
	};
	'extensions.workbookConnections.get': {
		workbook_luid: string;
	};
	'extensions.workbookConnections.list': {
		workbook_luid: string;
	};
	'extensions.workbookConnections.remove': {
		workbook_luid: string;
	};
	'extensions.workbookConnections.set': {
		workbook_luid: string;
		connection_luid?: string;
	};
	'extractTasks.get': {
		taskId: string;
	};
	'extractTasks.list': Record<string, never>;
	'extractTasks.run': {
		taskId: string;
	};
	'flows.delete': {
		flowId: string;
	};
	'flows.download': {
		flowId: string;
	};
	'flows.get': {
		flowId: string;
	};
	'flows.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
	};
	'flows.publish': {
		overwrite?: boolean;
		asJob?: boolean;
		flow: {
			name: string;
			project: {
				id: string;
			};
		};
		file: FileInput;
	};
	'flows.run': {
		flowId: string;
		flowRunSpec: {
			flowId: string;
			runMode?: string;
			flowOutputSteps?: {
				flowOutputStep: Array<{
					id: string;
				}>;
			};
			flowParameterSpecs?: {
				flowParameterSpec: Array<{
					parameterId: string;
					overrideValue: string;
				}>;
			};
		};
	};
	'flows.runs.get': {
		flowRunId: string;
	};
	'flows.runs.list': {
		filter?: string;
	};
	'flows.tasks.get': {
		taskId: string;
	};
	'flows.tasks.list': Record<string, never>;
	'flows.tasks.run': {
		taskId: string;
	};
	'flows.update': {
		flowId: string;
		flow: {
			name?: string;
			description?: string;
			project?: {
				id: string;
			};
			owner?: {
				id: string;
			};
		};
	};
	'groups.create': {
		group: {
			name: string;
		};
	};
	'groups.delete': {
		groupId: string;
	};
	'groups.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
	};
	'groups.members.add': {
		groupId: string;
		user: {
			id: string;
		};
	};
	'groups.members.list': {
		groupId: string;
		pageSize?: number;
		pageNumber?: number;
	};
	'groups.members.remove': {
		groupId: string;
		userId: string;
	};
	'groups.update': {
		groupId: string;
		group: {
			name?: string;
			minimumSiteRole?: string;
			grantLicenseMode?: string;
		};
	};
	'identityPools.authentication.create': {
		/** Required. Authentication type. */
		auth_type?: 'OIDC';
		/** If `true`, allows the identity provider (IdP) to authenticate inside of an iFrame. The IdP must disable clickjack protection to allow iFrame presentation. */
		iframed_idp_enabled?: boolean;
		oidc?: TableauTableauAuthnV1OidcConfigInput;
	};
	'identityPools.authentication.delete': {
		/** Required. Authentication instance ID. */
		id: number;
	};
	'identityPools.authentication.list': Record<string, never>;
	'identityPools.authentication.update': {
		/** Required. Authentication instance ID. */
		id: number;
		/** Required. Authentication type. */
		auth_type?: 'OIDC';
		/** if `true`, allows the identity provider (IdP) to authenticate inside of an iFrame. The IdP must disable clickjack protection to allow iFrame presentation. */
		iframed_idp_enabled?: boolean;
		oidc?: TableauTableauAuthnV1OidcConfigInput;
	};
	'identityPools.create': {
		/** Required. ID of the authentication instance to configure with this identity pool. */
		auth_type_instance?: number;
		/** Identity pool description displayed to users when they sign in. */
		description?: string;
		/** Required. ID of the identity store instance to configure with this identity pool. */
		identity_store_instance?: number;
		/** Identity pool is enabled by default. */
		is_enabled?: boolean;
		/** Required. Identity pool name. Must be unique. This name is visible on the Tableau Server landing page when users sign in. */
		name?: string;
	};
	'identityPools.delete': {
		/** Required. Identity pool ID. */
		uuid: string;
	};
	'identityPools.get': {
		/** Required. Identity pool ID. */
		uuid: string;
	};
	'identityPools.list': Record<string, never>;
	'identityPools.update': {
		/** Required. Identity pool ID. */
		uuid: string;
		/** Identity pool description displayed to users when they sign in. */
		description?: string;
		/** Identity pool is enabled by default. */
		is_enabled?: boolean;
		/** Identity pool name. Must be unique. This name is visible on the Tableau Server landing page when users sign in. */
		name?: string;
	};
	'identityStores.create': {
		/** Identity store display name. */
		display_name?: string;
		/** Required. Identity store name. Must be unique. */
		name?: string;
		/** Required. Identity store type used to provision users. Use 0 to configure a new local identity store. **Note:** Configuring a new identity store of type Active Directory or LDAP is not supported. */
		type?: '0';
	};
	'identityStores.delete': {
		/** Required. Identity store ID. */
		id: number;
	};
	'identityStores.list': Record<string, never>;
	'jobs.cancel': {
		jobId: string;
	};
	'jobs.get': {
		jobId: string;
	};
	'jobs.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
	};
	'knowledge.edges.search': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Anchor node id to list edges around. Takes precedence over `query` when both are given. Provide this or `query`. */
		node_id?: string | null;
		/** Natural-language text used to resolve the anchor node by semantic search when `node_id` is not supplied. Provide this or `node_id`. */
		query?: string | null;
		/** Restrict results to a single edge type (for example, LINEAGE, DEPENDS_ON). Conceptually an EdgeType value, but typed as a plain string rather than the enum, since the server doesn't strictly enforce it. Case-insensitive (the server converts to uppercase before matching). Omit for all edge types. */
		edge_type?: string | null;
		/** Restrict results to edges pointing away from (outgoing) or toward (incoming) the anchor. Omit to return edges in both directions. */
		direction?: TableauTableauKnowledgeserviceDirectionInput | null;
	};
	'knowledge.graphs.list': Record<string, never>;
	'knowledge.nodes.get': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Graph node id. */
		node_id: string;
		/** Whether to populate `connected_nodes` with the node's outgoing children. Defaults to true; set to false to return an empty array instead. */
		include_children?: boolean;
	};
	'knowledge.nodes.getImpact': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Graph node id. */
		node_id: string;
	};
	'knowledge.nodes.getLineage': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Graph node id. */
		node_id: string;
	};
	'knowledge.nodes.search': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Natural-language search text. Embedded and ranked by vector similarity, so it matches on meaning rather than exact name (for example, "revenue" can match a field named "Net Sales"). */
		query: string;
		/** Restrict results to a single node type (for example, FIELD, PDS). Conceptually a NodeType value, but typed as a plain string rather than the enum, since the server doesn't strictly enforce it. Case-insensitive (the server converts to uppercase before matching). Omit to search across all node types. */
		node_type?: string | null;
		/** Limit the search to one data source's subtree: the given container/PDS node plus every table and field it owns. Omit to search the whole graph. */
		scope_id?: string | null;
		/** Maximum number of ranked matches. Defaults to 10 when omitted; values outside 1-100 are silently adjusted to the nearest bound rather than rejected. Bounds the ranked page before threshold trims it. */
		limit?: number | null;
		/** Drop matches whose score is below this. Must be between 0 and 1. */
		threshold?: number | null;
	};
	'knowledge.preferences.create': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** The statements to store on the new business preference. Must be non-empty; enforced at runtime as a 400 (not a schema-level 422), so no minItems here, which keeps generated models aligned with the server's. */
		statements: Array<TableauTableauKnowledgeserviceStatementInputInput>;
		/** Reserved for future use. Leave unset; a request that sets it is rejected. */
		target_node_id?: string | null;
		/** Set to `true`. Business preferences created through this API always apply to the whole graph. */
		is_global?: boolean;
		/** Optional display name for the business preference. A name is derived automatically when omitted. */
		name?: string | null;
	};
	'knowledge.preferences.delete': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Id of the business preference node. */
		ctx_id: string;
	};
	'knowledge.preferences.search': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Set `is_global` to `true` to return only business preferences that apply to the whole graph. Set it to `false` to return the rest. Omit it to get both. */
		is_global?: boolean | null;
		/** Accepted for forward compatibility; currently ignored. */
		query?: string | null;
		/** Accepted for forward compatibility; currently ignored. */
		kind?: string | null;
		/** Accepted for forward compatibility; currently ignored. */
		limit?: number | null;
	};
	'knowledge.preferences.searchForNode': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Graph node id. */
		node_id: string;
		/** Set `is_global` to `true` to return only business preferences that apply to the whole graph. Set it to `false` to return the rest. Omit it to get both. */
		is_global?: boolean | null;
		/** Accepted for forward compatibility; currently ignored. */
		query?: string | null;
		/** Accepted for forward compatibility; currently ignored. */
		kind?: string | null;
		/** Accepted for forward compatibility; currently ignored. */
		limit?: number | null;
	};
	'knowledge.preferences.update': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Id of the business preference node (for example, "semctx:<uuid>"). */
		ctx_id: string;
		/** When present, replaces the stored statement set (an explicit empty array is rejected because at least one is required). Omit to leave the existing statements unchanged. */
		statements?: Array<TableauTableauKnowledgeserviceStatementInputInput> | null;
		/** Reserved for future use. Leave unset; a request that sets it is rejected. */
		target_node_id?: string | null;
		/** Business preferences always apply to the whole graph, so omit this field. */
		is_global?: boolean | null;
		/** New display name for the business preference; omit to leave unchanged. */
		name?: string | null;
	};
	'knowledge.sources.search': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Restrict the source list to one node type (typically PDS or WORKBOOK). Conceptually a NodeType value, but typed as a plain string rather than the enum, since the server doesn't strictly enforce it. An unrecognized value yields an empty array (not a 400). Omit to return all source nodes. */
		node_type?: string | null;
	};
	'knowledge.suggestions.search': {
		/** The id of a graph belonging to the caller's Tableau site. Omit to operate on the site's active (primary) graph. */
		graph_id?: string;
		/** Scope the report to a single PDS subtree. Omit to report on the whole graph. An unknown value returns 400. */
		pds_id?: string | null;
		/** Filter the suggestion lists and `summary` to one severity (high, medium, or low). The `metrics`, `stats`, and `health_score` fields always reflect the full (or PDS-scoped) graph, regardless of this filter. Omit for all severities. */
		severity?: TableauTableauKnowledgeserviceSeverityInput | null;
		/** Filter the suggestion lists and `summary` to one suggestion type. Omit for all types. */
		type?: string | null;
		/** Truncate the top suggestions to at most this many. */
		limit?: number | null;
	};
	'projects.create': {
		publishSamples?: boolean;
		project: {
			name: string;
			description?: string;
			parentProjectId?: string;
			contentPermissions?: string;
			owner?: {
				id: string;
			};
		};
	};
	'projects.delete': {
		projectId: string;
	};
	'projects.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
		fields?: string;
	};
	'projects.update': {
		projectId: string;
		project: {
			name?: string;
			description?: string;
			parentProjectId?: string;
			contentPermissions?: string;
			owner?: {
				id: string;
			};
		};
	};
	'pulse.alerts.list': {
		/** If `true`, only alerts that occur after the time of alert creation will be returned. If `false` , alerts from the previous 24 hours will be included in returns. Default is false if after is not set. */
		after?: string;
		/** Specifies the number of results in a paged response. Example: > `GET ...//alerts?pageSize=50` Combining Path Parameters: A page_size expression can be combined with other path parameters using an ampersand (&) as a separator, and is typically used along with a page number expression. <a… */
		page_size?: number;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_token?: string;
	};
	'pulse.definitions.create': {
		certification?: TableauTableauMetricqueryserviceTypesV1CertificationInput;
		comparisons?: TableauTableauMetricqueryserviceTypesV1ComparisonsInput;
		datasource_goals?: Array<TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecificationInput>;
		/** The description of the metric definition. */
		description?: string;
		extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput;
		insights_options?: TableauTableauMetricqueryserviceTypesV1InsightsOptionsInput;
		/** The name of the metric definition. */
		name?: string;
		related_links?: Array<TableauTableauMetricqueryserviceTypesV1LinkInput>;
		representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsInput;
		specification?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput;
		/** The tags to apply to the metric definition. */
		tags?: Array<TableauTableauMetricqueryserviceV1DefinitionTagInput>;
	};
	'pulse.definitions.delete': {
		/** _(Required)_ The LUID of the metric definition. */
		definition_id: string;
	};
	'pulse.definitions.get': {
		/** _(Required)_ The LUID of the metric definition. */
		definition_id: string;
		/** _(Required if `view` is `DEFINITION_VIEW_FULL`)_ The number of metrics to return. */
		number_of_metrics?: number;
		/** The range of metrics to return for a definition. The default is `DEFINITION_VIEW_BASIC` if not specified. - `DEFINITION_VIEW_BASIC` - Return only the specified metric definition. - `DEFINITION_VIEW_FULL` - Return the metric definition and the specified number of metrics. -… */
		view?:
			| 'DEFINITION_VIEW_UNSPECIFIED'
			| 'DEFINITION_VIEW_BASIC'
			| 'DEFINITION_VIEW_FULL'
			| 'DEFINITION_VIEW_DEFAULT';
	};
	'pulse.definitions.getMany': {
		definition_ids?: Array<string>;
		number_of_metrics?: number;
		view?:
			| 'DEFINITION_VIEW_UNSPECIFIED'
			| 'DEFINITION_VIEW_BASIC'
			| 'DEFINITION_VIEW_FULL'
			| 'DEFINITION_VIEW_DEFAULT';
	};
	'pulse.definitions.list': {
		/** If `True`, the metrics will be sorted by the metric name. If false, the metrics will be returned in the order they were requested. The default is `False`. _(Available in API 3.24 (Tableau Cloud December 2024) and later.)_ */
		enable_sorting?: boolean;
		/** Exclude metrics that have no followers. */
		exclude_metrics_without_followers?: boolean;
		/** Filter the results to only include metrics that match the filter. The filter is a string that is used to match the metric name. The filter is case insensitive. */
		filter?: string;
		/** If a metric LUID is specified, only return the definition that is related to the metric, and the details of the metric. */
		metric_id?: string;
		/** _(Required if `view` is `DEFINITION_VIEW_FULL`)_ The number of metrics to return. If not specified, the default is unlimited. _(Available in API 3.24 (Tableau Cloud December 2024) and later.)_ */
		number_of_metrics?: number;
		/** The sort order of the results. The format is `<field> <direction>`. The direction can be either `asc` or `desc`. The default is `asc`. _(Available in API 3.24 (Tableau Cloud December 2024) and later.)_ */
		order_by?: string;
		/** Specifies the number of results in a paged response. Example: > `GET ...//definitions?pageSize=50` **Combining Path Parameters:** A page_size expression can be combined with other path parameters using an ampersand (&) as a separator, and is typically used along with a page number expression. <a… */
		page_size?: number;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_token?: string;
		/** Filters the results to metric definitions that have the specified definition tag. _Available in API 3.30 (Tableau Cloud October 2026) and later._ */
		tag?: string;
		/** The range of metrics to return for a definition. The default is `DEFINITION_VIEW_BASIC` if not specified. - `DEFINITION_VIEW_BASIC` - Return only the specified metric definition. - `DEFINITION_VIEW_FULL` - Return the metric definition and the specified number of metrics. -… */
		view?:
			| 'DEFINITION_VIEW_UNSPECIFIED'
			| 'DEFINITION_VIEW_BASIC'
			| 'DEFINITION_VIEW_FULL'
			| 'DEFINITION_VIEW_DEFAULT';
	};
	'pulse.definitions.listMetrics': {
		/** _(Required)_ The LUID of the metric definition. */
		definition_id: string;
		enable_sorting?: boolean;
		/** If `True`, the metrics will be sorted by the metric name. If false, the metrics will be returned in the order they were requested. */
		exclude_metrics_without_followers?: boolean;
		/** Filter the results to only include metrics that match the filter. The filter is a string that is used to match the metric name. The filter is case insensitive. */
		filter?: string;
		order_by?: string;
		/** Specifies the number of results in a paged response. Example: > `GET .../subscriptions?pageSize=50` **Combining Path Parameters:** A page_size expression can be combined with other path parameters using an ampersand (&) as a separator, and is typically used along with a page number expression.… */
		page_size?: number;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_token?: string;
	};
	'pulse.definitions.listTags': {
		/** Specifies the number of results in a paged response. Example: > `GET ...//definitions/tags?pageSize=50` Combining Path Parameters: A page_size expression can be combined with other path parameters using an ampersand (&) as a separator, and is typically used along with a page number expression.… */
		page_size?: number;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_token?: string;
		definition_filter?: string;
		datasource_luid?: string;
		filter?: string;
	};
	'pulse.definitions.update': {
		/** _(Required)_ The LUID of the metric definition. */
		definition_id: string;
		certification?: TableauTableauMetricqueryserviceTypesV1CertificationInput;
		comparisons?: TableauTableauMetricqueryserviceTypesV1ComparisonsInput;
		/** A list of the datasource goals. */
		datasource_goals?: Array<TableauTableauMetricqueryserviceTypesV1DatasourceGoalSpecificationInput>;
		/** The description of the definition. */
		description?: string;
		extension_options?: TableauTableauMetricqueryserviceTypesV1ExtensionOptionsInput;
		insights_options?: TableauTableauMetricqueryserviceTypesV1InsightsOptionsInput;
		/** The name of the metric definition. */
		name?: string;
		/** A list of the related links. */
		related_links?: Array<TableauTableauMetricqueryserviceTypesV1LinkInput>;
		representation_options?: TableauTableauMetricqueryserviceTypesV1RepresentationOptionsInput;
		specification?: TableauTableauMetricqueryserviceTypesV1DefinitionSpecificationInput;
		/** The tags to apply to the metric definition. */
		tags?: Array<TableauTableauMetricqueryserviceV1DefinitionTagInput>;
	};
	'pulse.entitlements.get': Record<string, never>;
	'pulse.images.generate': {
		/** Contains all data necessary to render the metric card. */
		input: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInput;
		/** Customization options for image generation. */
		settings?: TableauTableauImageserviceV1GenerateMetricCardImageRequestSettingsInput;
		nestedSettings?: TableauTableauImageserviceV1GenerateMetricCardImageRequestSettingsInput;
		nestedInput?: TableauTableauImageserviceV1GenerateMetricCardImageRequestInputInput;
	};
	'pulse.insights.explore': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.insights.getBan': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.insights.getBasic': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.insights.getBreakdown': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.insights.getBrief': {
		/** The language of the insight brief. */
		language?:
			| 'LANGUAGE_UNSPECIFIED'
			| 'LANGUAGE_DE_DE'
			| 'LANGUAGE_EN_US'
			| 'LANGUAGE_EN_GB'
			| 'LANGUAGE_ES_ES'
			| 'LANGUAGE_FR_FR'
			| 'LANGUAGE_FR_CA'
			| 'LANGUAGE_GA_IE'
			| 'LANGUAGE_IT_IT'
			| 'LANGUAGE_JA_JP'
			| 'LANGUAGE_KO_KR'
			| 'LANGUAGE_NL_NL'
			| 'LANGUAGE_PT_BR'
			| 'LANGUAGE_SV_SE'
			| 'LANGUAGE_TH_TH'
			| 'LANGUAGE_ZH_CN'
			| 'LANGUAGE_ZH_TW';
		/** The locale of the insight brief. Defaults to LOCALE_EN_US. */
		locale?:
			| 'LOCALE_UNSPECIFIED'
			| 'LOCALE_AR_AE'
			| 'LOCALE_AR_BH'
			| 'LOCALE_AR_DZ'
			| 'LOCALE_AR_EG'
			| 'LOCALE_AR_IQ'
			| 'LOCALE_AR_JO'
			| 'LOCALE_AR_KW'
			| 'LOCALE_AR_LB'
			| 'LOCALE_AR_LY'
			| 'LOCALE_AR_MA'
			| 'LOCALE_AR_OM'
			| 'LOCALE_AR_QA'
			| 'LOCALE_AR_SA'
			| 'LOCALE_AR_SD'
			| 'LOCALE_AR_SY'
			| 'LOCALE_AR_TN'
			| 'LOCALE_AR_YE'
			| 'LOCALE_BE_BY'
			| 'LOCALE_BG_BG'
			| 'LOCALE_CA_ES'
			| 'LOCALE_CS_CZ'
			| 'LOCALE_DA_DK'
			| 'LOCALE_DE_AT'
			| 'LOCALE_DE_CH'
			| 'LOCALE_DE_DE'
			| 'LOCALE_DE_LU'
			| 'LOCALE_EL_CY'
			| 'LOCALE_EL_GR'
			| 'LOCALE_EN_AU'
			| 'LOCALE_EN_CA'
			| 'LOCALE_EN_GB'
			| 'LOCALE_EN_IE'
			| 'LOCALE_EN_IN'
			| 'LOCALE_EN_MT'
			| 'LOCALE_EN_NZ'
			| 'LOCALE_EN_PH'
			| 'LOCALE_EN_SG'
			| 'LOCALE_EN_US'
			| 'LOCALE_EN_ZA'
			| 'LOCALE_ES_AR'
			| 'LOCALE_ES_BO'
			| 'LOCALE_ES_CL'
			| 'LOCALE_ES_CO'
			| 'LOCALE_ES_CR'
			| 'LOCALE_ES_DO'
			| 'LOCALE_ES_EC'
			| 'LOCALE_ES_ES'
			| 'LOCALE_ES_GT'
			| 'LOCALE_ES_HN'
			| 'LOCALE_ES_MX'
			| 'LOCALE_ES_NI'
			| 'LOCALE_ES_PA'
			| 'LOCALE_ES_PE'
			| 'LOCALE_ES_PR'
			| 'LOCALE_ES_PY'
			| 'LOCALE_ES_SV'
			| 'LOCALE_ES_US'
			| 'LOCALE_ES_UY'
			| 'LOCALE_ES_VE'
			| 'LOCALE_ET_EE'
			| 'LOCALE_FI_FI'
			| 'LOCALE_FR_BE'
			| 'LOCALE_FR_CA'
			| 'LOCALE_FR_CH'
			| 'LOCALE_FR_FR'
			| 'LOCALE_FR_LU'
			| 'LOCALE_GA_IE'
			| 'LOCALE_HE_IL'
			| 'LOCALE_HI_IN'
			| 'LOCALE_HR_HR'
			| 'LOCALE_HU_HU'
			| 'LOCALE_ID_ID'
			| 'LOCALE_IN_ID'
			| 'LOCALE_IS_IS'
			| 'LOCALE_IT_CH'
			| 'LOCALE_IT_IT'
			| 'LOCALE_IW_IL'
			| 'LOCALE_JA_JP'
			| 'LOCALE_KO_KR'
			| 'LOCALE_LT_LT'
			| 'LOCALE_LV_LV'
			| 'LOCALE_MK_MK'
			| 'LOCALE_MS_MY'
			| 'LOCALE_MT_MT'
			| 'LOCALE_NL_BE'
			| 'LOCALE_NL_NL'
			| 'LOCALE_NB_NO'
			| 'LOCALE_NO_NO'
			| 'LOCALE_PL_PL'
			| 'LOCALE_PT_BR'
			| 'LOCALE_PT_PT'
			| 'LOCALE_RO_RO'
			| 'LOCALE_RU_RU'
			| 'LOCALE_SK_SK'
			| 'LOCALE_SL_SI'
			| 'LOCALE_SQ_AL'
			| 'LOCALE_SR_BA'
			| 'LOCALE_SR_ME'
			| 'LOCALE_SR_RS'
			| 'LOCALE_SV_SE'
			| 'LOCALE_TH_TH'
			| 'LOCALE_TR_TR'
			| 'LOCALE_UK_UA'
			| 'LOCALE_VI_VN'
			| 'LOCALE_ZH_CN'
			| 'LOCALE_ZH_HK'
			| 'LOCALE_ZH_SG'
			| 'LOCALE_ZH_TW';
		/** The definition of the content of the insight brief. */
		messages?: Array<TableauTableauPulseEmbeddingsserviceV1MessageInput>;
		/** If specified, the date/time to use as current for insight analysis. If empty the current date/time is used. The format should be `YYYY-MM-DD HH:MM:SS` or `YYYY-MM-DD` or empty. If no time is specified, then midnight (`00:00:00`) is used. */
		now?: string;
		/** The time zone to use for insight analysis. If empty, UTC is used. For more information on valid values see the [List of tz database time zones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) */
		time_zone?: string;
	};
	'pulse.insights.getDetail': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.insights.getPeriods': {
		input?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsInputInput;
		nestedMeasurementPeriodsInput?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsInputInput;
		nestedMeasurementPeriodsOptions?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsOptionsInput;
		options?: TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsRequestMeasurementPeriodsOptionsInput;
	};
	'pulse.insights.getSpringboard': {
		bundle_request?: TableauTableauPulseInsightsserviceV1GenerateInsightBundleRequestInput;
	};
	'pulse.metrics.create': {
		/** _(Required)_ The LUID of the definition. */
		definition_id?: string;
		specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecificationInput;
	};
	'pulse.metrics.createTag': {
		/** The LUID of the metric the tag is is being created for. */
		metric_id: string;
		category?:
			| 'CATEGORY_UNSPECIFIED'
			| 'CATEGORY_USER_DEFINED'
			| 'CATEGORY_SYSTEM_DEFINED';
		referrer?: string;
		value?: string;
	};
	'pulse.metrics.delete': {
		/** _(Required)_ The LUID of the metric to be deleted. */
		metric_id: string;
	};
	'pulse.metrics.deleteTag': {
		/** The LUID of the metric the tag is being deleted from. */
		metric_id: string;
		/** The LUID of the tag being deleted from a metric. */
		tag_id: string;
	};
	'pulse.metrics.get': {
		/** _(Required)_ The LUID of the metric to get. */
		metric_id: string;
	};
	'pulse.metrics.getMany': {
		enable_sorting?: boolean;
		metric_ids?: Array<string>;
	};
	'pulse.metrics.getOrCreate': {
		/** _(Required)_ The LUID of the definition for the metric. */
		definition_id?: string;
		specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecificationInput;
	};
	'pulse.metrics.listFollowed': {
		/** The dimension to use in grouping returns. _`GROUP_BY_TIME_ RANGE` is available in API 3.24 (Tableau Cloud December 2024) and later._ _`GROUP_BY_DEFINITION_TAGS` is available in API 3.30 (Tableau Cloud October 2026) and later._ */
		group_by?:
			| 'GROUP_BY_UNSPECIFIED'
			| 'GROUP_BY_RECENTLY_FOLLOWED'
			| 'GROUP_BY_DEFINITION_NAME'
			| 'GROUP_BY_DATASOURCE_LABEL'
			| 'GROUP_BY_TIME_RANGE'
			| 'GROUP_BY_DEFINITION_TAGS';
		/** The order to use in sorting returns. */
		sort_order?:
			| 'SORT_ORDER_UNSPECIFIED'
			| 'SORT_ORDER_ASCENDING'
			| 'SORT_ORDER_DESCENDING';
	};
	'pulse.metrics.listRecommended': Record<string, never>;
	'pulse.metrics.update': {
		/** _(Required)_ The LUID of the metric to be updated. */
		metric_id: string;
		goals?: TableauTableauMetricqueryserviceTypesV1MetricGoalsInput;
		specification?: TableauTableauMetricqueryserviceTypesV1MetricSpecificationInput;
	};
	'pulse.preferences.get': {
		/** _(Optional)_ The user ID to get preferences for. If not specified, the preferences for the signed in user will be returned. */
		user_id?: string;
	};
	'pulse.preferences.update': {
		/** _(Optional)_ The user ID to update preferences for. If not specified, the preferences for the signed in user will be updated. */
		user_id?: string;
		cadence?:
			| 'CADENCE_UNSPECIFIED'
			| 'CADENCE_DAILY'
			| 'CADENCE_WEEKLY'
			| 'CADENCE_MONTHLY';
		channel_preferences_request?: Array<TableauTableauPulseSubscriptionserviceTypesV1ChannelPreferencesRequestInput>;
		digest_metric_filter?:
			| 'DIGEST_METRIC_FILTER_UNSPECIFIED'
			| 'DIGEST_METRIC_FILTER_ALL_FOLLOWED'
			| 'DIGEST_METRIC_FILTER_FAVORITES';
		metric_grouping_preferences?: TableauTableauPulseSubscriptionserviceTypesV1MetricGroupingPreferencesInput;
		/** The LUID of the user. */
		bodyUser_id?: string;
	};
	'pulse.subscriptions.countFollowers': {
		/** _(Required)_ The metrics to get follower counts for, formatted as a comma separated list of LUIDs. If no LUIDs are specified, the follower count for all metrics in a definition will be returned. */
		metric_ids?: string;
	};
	'pulse.subscriptions.create': {
		follower?: TableauTableauPulseSubscriptionserviceTypesV1FollowerInput;
		/** _(Required)_ The LUID of the metric a subscription is being created to. */
		metric_id?: string;
	};
	'pulse.subscriptions.createMany': {
		/** _(Required)_ Users and/or groups being subscribed to the metric. */
		followers?: Array<TableauTableauPulseSubscriptionserviceTypesV1FollowerInput>;
		/** _(Required)_ The LUID of the metric that a batch of users and or groups are being subscribed to. */
		metric_id?: string;
	};
	'pulse.subscriptions.delete': {
		/** The LUID of the subscription being deleted. */
		id: string;
	};
	'pulse.subscriptions.get': {
		/** _(Required)_ The LUID of the subscription being requested. */
		id: string;
	};
	'pulse.subscriptions.getMany': {
		subscriptionIds: Array<string>;
	};
	'pulse.subscriptions.list': {
		/** The LUID of a metric whose subscriptions will be returned. */
		metric_id?: string;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_size?: number;
		/** Specifies the page of items to be returned from a requested list. The value of `page_token` for the next page of returns is found in the `next_page_token` of the current response. If there are no further items to return, the value of `next_page_token` will be empty. Example: > `GET… */
		page_token?: string;
		/** The LUID of a user whose subscriptions will be returned. */
		user_id?: string;
	};
	'schedules.delete': {
		scheduleId: string;
	};
	'schedules.get': {
		scheduleId: string;
	};
	'schedules.list': {
		pageSize?: number;
		pageNumber?: number;
	};
	'subscriptions.create': {
		subscription: {
			subject: string;
			content: {
				id: string;
				type: 'Workbook' | 'View';
			};
			user: {
				id: string;
			};
			schedule?: {
				id: string;
			};
			scheduleInfo?: {
				frequency?: string;
				startTime?: string;
				endTime?: string;
				intervals?: {
					interval?: Array<{
						weekDay?: string;
						monthDay?: number;
						hours?: number;
						minutes?: number;
					}>;
				};
			};
			attachImage?: boolean;
			attachPdf?: boolean;
			message?: string;
		};
	};
	'subscriptions.delete': {
		subscriptionId: string;
	};
	'subscriptions.get': {
		subscriptionId: string;
	};
	'subscriptions.list': {
		pageSize?: number;
		pageNumber?: number;
	};
	'subscriptions.update': {
		subscriptionId: string;
		subscription: {
			subject?: string;
			suspended?: boolean;
			schedule?: {
				id: string;
			};
			scheduleInfo?: {
				frequency?: string;
				startTime?: string;
				endTime?: string;
				intervals?: {
					interval?: Array<{
						weekDay?: string;
						monthDay?: number;
						hours?: number;
						minutes?: number;
					}>;
				};
			};
			attachPdf?: boolean;
			attachImage?: boolean;
			message?: string;
		};
	};
	'usage.get': {
		luid: string;
		/** The content type of the kind of resource being specified, for instance: 'workbooks', 'flows', and 'datasources'. */
		type: string;
	};
	'usage.getMany': {
		content_items?: Array<TableauTableauUsagestatsV1ContentItemIdInput>;
	};
	'users.create': {
		user: {
			name: string;
			siteRole: string;
			authSetting?: string;
		};
	};
	'users.delete': {
		userId: string;
	};
	'users.get': {
		userId: string;
	};
	'users.groups.list': {
		userId: string;
		pageSize?: number;
		pageNumber?: number;
	};
	'users.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
	};
	'users.update': {
		userId: string;
		user: {
			fullName?: string;
			email?: string;
			siteRole?: string;
			authSetting?: string;
		};
	};
	'views.delete': {
		viewId: string;
	};
	'views.downloadCrosstab': {
		viewId: string;
		maxAge?: number;
		/** View field names and values to send as vf_ query parameters. */
		viewFilters?: { [key: string]: string };
	};
	'views.downloadCsv': {
		viewId: string;
		maxAge?: number;
		/** View field names and values to send as vf_ query parameters. */
		viewFilters?: { [key: string]: string };
	};
	'views.downloadImage': {
		viewId: string;
		maxAge?: number;
		resolution?: string;
		/** View field names and values to send as vf_ query parameters. */
		viewFilters?: { [key: string]: string };
	};
	'views.downloadPdf': {
		viewId: string;
		maxAge?: number;
		type?: string;
		orientation?: string;
		/** View field names and values to send as vf_ query parameters. */
		viewFilters?: { [key: string]: string };
	};
	'views.get': {
		viewId: string;
		includeUsageStatistics?: boolean;
	};
	'views.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
		fields?: string;
		includeUsageStatistics?: boolean;
	};
	'views.listForWorkbook': {
		workbookId: string;
		includeUsageStatistics?: boolean;
	};
	'webhooks.create': {
		webhook: {
			name: string;
			event: string;
			isEnabled?: boolean;
			destinationUrl: string;
		};
	};
	'webhooks.delete': {
		webhookId: string;
	};
	'webhooks.get': {
		webhookId: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.test': {
		webhookId: string;
	};
	'webhooks.update': {
		webhookId: string;
		webhook: {
			name?: string;
			event?: string;
			isEnabled?: boolean;
			statusChangeReason?: string;
			destinationUrl?: string;
		};
	};
	'workbooks.connections.list': {
		workbookId: string;
	};
	'workbooks.delete': {
		workbookId: string;
	};
	'workbooks.download': {
		workbookId: string;
		includeExtract?: boolean;
	};
	'workbooks.downloadPdf': {
		workbookId: string;
		type?: string;
		orientation?: string;
		maxAge?: number;
		/** View field names and values to send as vf_ query parameters. */
		viewFilters?: { [key: string]: string };
	};
	'workbooks.downloadPowerPoint': {
		workbookId: string;
		maxAge?: number;
	};
	'workbooks.get': {
		workbookId: string;
	};
	'workbooks.list': {
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
		fields?: string;
	};
	'workbooks.listForUser': {
		userId: string;
		pageSize?: number;
		pageNumber?: number;
		filter?: string;
		sort?: string;
		fields?: string;
	};
	'workbooks.publish': {
		overwrite?: boolean;
		asJob?: boolean;
		skipConnectionCheck?: boolean;
		workbook: {
			name: string;
			project: {
				id: string;
			};
			showTabs?: boolean;
			description?: string;
			revisionNotes?: string;
		};
		file: FileInput;
	};
	'workbooks.refresh': {
		workbookId: string;
	};
	'workbooks.revisions.list': {
		workbookId: string;
		pageSize?: number;
		pageNumber?: number;
	};
	'workbooks.update': {
		workbookId: string;
		workbook: {
			name?: string;
			description?: string;
			showTabs?: boolean;
			project?: {
				id: string;
			};
			owner?: {
				id: string;
			};
		};
	};
};

export type TableauOperationOutputs = {
	'collections.create': TableauTableauCollectionsserviceCollectionModel;
	'collections.delete': TableauTableauCollectionsserviceCollectionDeleteResponseModel;
	'collections.deleteMany': TableauTableauCollectionsserviceCollectionDeleteResponseModel;
	'collections.get': TableauTableauCollectionsserviceGetCollectionResultModel;
	'collections.items.addMany': TableauTableauCollectionsserviceAddCollectionItemsResponse;
	'collections.items.list': TableauTableauCollectionsservicePageOfCollectionItemsCollectionItemModel;
	'collections.items.removeMany': TableauTableauCollectionsserviceRemoveCollectionItemsResponse;
	'collections.items.reorder': string;
	'collections.list': TableauTableauCollectionsservicePageOfCollectionsCollectionModel;
	'collections.updateMany': TableauTableauCollectionsserviceUpdateCollectionResponseModel;
	'content.search': TableauTableauSearchPageOfContentResponse;
	'content.suggest': TableauTableauSearchSearchResultsRepresentationV2;
	'customDomains.createSettings': TableauTableauCustomdomainsV1SiteCustomDomainSettingsResponse;
	'customDomains.deleteSettings':
		| TableauTableauCustomdomainsV1DeleteSiteCustomDomainSettingsResponse
		| {
				/** Tableau accepted the call; it answered with no body. */ success: true;
		  };
	'customDomains.get': TableauTableauCustomdomainsV1GetSiteCustomDomainResponse;
	'customDomains.getSettings': TableauTableauCustomdomainsV1SiteCustomDomainSettingsResponse;
	'customDomains.updateSettings': TableauTableauCustomdomainsV1SiteCustomDomainSettingsResponse;
	'customViews.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'customViews.get': {
		customView?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'customViews.list': {
		customViews?: {
			customView?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'customViews.update': {
		customView?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'dataSources.connections.list': {
		connections?: {
			connection?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'dataSources.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'dataSources.download': FileOutput;
	'dataSources.get': {
		datasource?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'dataSources.list': {
		datasources?: {
			datasource?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'dataSources.publish': {
		datasource?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'dataSources.refresh': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'dataSources.revisions.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'dataSources.revisions.list': {
		revisions?: {
			revision?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'dataSources.update': {
		datasource?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'extensions.blockList.create': TableauTableauExtensionsDashboardV1BlockListItem;
	'extensions.blockList.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.blockList.get': TableauTableauExtensionsDashboardV1BlockListItem;
	'extensions.blockList.list': TableauTableauExtensionsDashboardV1BlockListItems;
	'extensions.connections.create': TableauTableauAnalyticsextensionsV1ConnectionItem;
	'extensions.connections.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.connections.get': TableauTableauAnalyticsextensionsV1ConnectionItem;
	'extensions.connections.list': TableauTableauAnalyticsextensionsV1ConnectionList;
	'extensions.connections.update': TableauTableauAnalyticsextensionsV1ConnectionItem;
	'extensions.safeList.create': TableauTableauExtensionsDashboardV1SafeListItem;
	'extensions.safeList.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.safeList.get': TableauTableauExtensionsDashboardV1SafeListItem;
	'extensions.safeList.list': TableauTableauExtensionsDashboardV1SafeListItems;
	'extensions.safeList.update': TableauTableauExtensionsDashboardV1SafeListItem;
	'extensions.serverAnalytics.get': TableauTableauAnalyticsextensionsV1ServerSettings;
	'extensions.serverAnalytics.update': TableauTableauAnalyticsextensionsV1ServerSettings;
	'extensions.serverDashboard.get': TableauTableauExtensionsDashboardV1ServerSettings;
	'extensions.serverDashboard.update': TableauTableauExtensionsDashboardV1ServerSettings;
	'extensions.siteAnalytics.get': TableauTableauAnalyticsextensionsV1SiteSettings;
	'extensions.siteAnalytics.update': TableauTableauAnalyticsextensionsV1SiteSettings;
	'extensions.siteDashboard.get': TableauTableauExtensionsDashboardV1SiteSettings;
	'extensions.siteDashboard.update': TableauTableauExtensionsDashboardV1SiteSettings;
	'extensions.workbookConnections.get': TableauTableauAnalyticsextensionsV1ConnectionMetadata;
	'extensions.workbookConnections.list': TableauTableauAnalyticsextensionsV1ConnectionMetadataList;
	'extensions.workbookConnections.remove': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.workbookConnections.set': TableauTableauAnalyticsextensionsV1ConnectionMapping;
	'extractTasks.get': {
		task?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'extractTasks.list': {
		tasks?: {
			task?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'extractTasks.run': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'flows.download': FileOutput;
	'flows.get': {
		flow?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.list': {
		flows?: {
			flow?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'flows.publish': {
		flow?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.run': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.runs.get': {
		flowRun?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.runs.list': {
		flowRuns?: {
			flowRun?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'flows.tasks.get': {
		task?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.tasks.list': {
		tasks?: {
			task?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'flows.tasks.run': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'flows.update': {
		flow?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'groups.create': {
		group?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'groups.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'groups.list': {
		groups?: {
			group?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'groups.members.add': {
		user?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'groups.members.list': {
		users?: {
			user?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'groups.members.remove': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'groups.update': {
		group?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'identityPools.authentication.create': TableauTableauAuthnV1RegisterAuthConfigurationResponse;
	'identityPools.authentication.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'identityPools.authentication.list': TableauTableauAuthnV1ListAuthConfigurationsResponse;
	'identityPools.authentication.update': TableauTableauAuthnV1UpdateAuthConfigurationResponse;
	'identityPools.create': TableauTableauAuthnV1RegisterIdentityPoolResponse;
	'identityPools.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'identityPools.get': TableauTableauAuthnV1FindIdentityPoolByUuidResponse;
	'identityPools.list': TableauTableauAuthnV1ListIdentityPoolsResponse;
	'identityPools.update': TableauTableauAuthnV1UpdateIdentityPoolResponse;
	'identityStores.create': TableauTableauAuthnV1RegisterIdentityStoreResponse;
	'identityStores.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'identityStores.list': TableauTableauAuthnV1ListIdentityStoresResponse;
	'jobs.cancel': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'jobs.list': {
		backgroundJobs?: {
			backgroundJob?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'knowledge.edges.search': TableauTableauKnowledgeserviceEdgeSearchResult;
	'knowledge.graphs.list': TableauTableauKnowledgeserviceGraphList;
	'knowledge.nodes.get': TableauTableauKnowledgeserviceNodeContext;
	'knowledge.nodes.getImpact': TableauTableauKnowledgeserviceImpactResult;
	'knowledge.nodes.getLineage': TableauTableauKnowledgeserviceSubgraph;
	'knowledge.nodes.search': TableauTableauKnowledgeserviceNodeSearchResult;
	'knowledge.preferences.create': TableauTableauKnowledgeserviceSemanticContext;
	'knowledge.preferences.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'knowledge.preferences.search': Array<TableauTableauKnowledgeserviceSemanticContextNode>;
	'knowledge.preferences.searchForNode': Array<TableauTableauKnowledgeserviceSemanticContextNode>;
	'knowledge.preferences.update': TableauTableauKnowledgeserviceSemanticContext;
	'knowledge.sources.search': Array<TableauTableauKnowledgeserviceNode>;
	'knowledge.suggestions.search': TableauTableauKnowledgeserviceSuggestionReport;
	'projects.create': {
		project?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'projects.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'projects.list': {
		projects?: {
			project?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'projects.update': {
		project?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'pulse.alerts.list': TableauTableauAlertserviceV1ListAlertsResponse;
	'pulse.definitions.create': TableauTableauMetricqueryserviceV1CreateDefinitionResponse;
	'pulse.definitions.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'pulse.definitions.get': TableauTableauMetricqueryserviceV1GetDefinitionResponse;
	'pulse.definitions.getMany': TableauTableauMetricqueryserviceV1BatchGetDefinitionsByPostResponse;
	'pulse.definitions.list': TableauTableauMetricqueryserviceV1ListDefinitionsResponse;
	'pulse.definitions.listMetrics': TableauTableauMetricqueryserviceV1ListMetricsResponse;
	'pulse.definitions.listTags': TableauTableauMetricqueryserviceV1ListDefinitionTagsResponse;
	'pulse.definitions.update': TableauTableauMetricqueryserviceV1UpdateDefinitionResponse;
	'pulse.entitlements.get': TableauTableauMetricqueryserviceV1GetEntitlementsResponse;
	'pulse.images.generate': TableauTableauImageserviceV1GenerateMetricCardImageResponse;
	'pulse.insights.explore': TableauTableauPulseInsightsserviceV1GenerateInsightBundleExplorationResponse;
	'pulse.insights.getBan': TableauTableauPulseInsightsserviceV1GenerateInsightBundleBANResponse;
	'pulse.insights.getBasic': TableauTableauPulseInsightsserviceV1GenerateInsightBundleBasicResponse;
	'pulse.insights.getBreakdown': TableauTableauPulseInsightsserviceV1GenerateInsightBundleBreakdownResponse;
	'pulse.insights.getBrief': TableauTableauPulseEmbeddingsserviceV1GenerateInsightBriefResponse;
	'pulse.insights.getDetail': TableauTableauPulseInsightsserviceV1GenerateInsightBundleDetailResponse;
	'pulse.insights.getPeriods': TableauTableauPulseInsightsserviceV1GetMeasurementPeriodsResponse;
	'pulse.insights.getSpringboard': TableauTableauPulseInsightsserviceV1GenerateInsightBundleSpringboardResponse;
	'pulse.metrics.create': TableauTableauMetricqueryserviceV1CreateMetricResponse;
	'pulse.metrics.createTag': TableauTableauMetricqueryserviceV1CreateTagResponse;
	'pulse.metrics.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'pulse.metrics.deleteTag': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'pulse.metrics.get': TableauTableauMetricqueryserviceV1GetMetricResponse;
	'pulse.metrics.getMany': TableauTableauMetricqueryserviceV1BatchGetMetricsByPostResponse;
	'pulse.metrics.getOrCreate': TableauTableauMetricqueryserviceV1GetOrCreateMetricResponse;
	'pulse.metrics.listFollowed': TableauTableauPulseSubscriptionserviceV1ListFollowedMetricsGroupsResponse;
	'pulse.metrics.listRecommended': TableauTableauPulseSubscriptionserviceV1GetRecommendedMetricsResponse;
	'pulse.metrics.update': TableauTableauMetricqueryserviceV1UpdateMetricResponse;
	'pulse.preferences.get': TableauTableauPulseSubscriptionserviceV1GetUserPreferencesResponse;
	'pulse.preferences.update': TableauTableauPulseSubscriptionserviceV1UpdateUserPreferencesResponse;
	'pulse.subscriptions.countFollowers': TableauTableauPulseSubscriptionserviceV1BatchGetMetricFollowerCountsResponse;
	'pulse.subscriptions.create': TableauTableauPulseSubscriptionserviceV1CreateSubscriptionResponse;
	'pulse.subscriptions.createMany': TableauTableauPulseSubscriptionserviceV1BatchCreateSubscriptionsResponse;
	'pulse.subscriptions.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'pulse.subscriptions.get': TableauTableauPulseSubscriptionserviceV1GetSubscriptionResponse;
	'pulse.subscriptions.getMany': TableauTableauPulseSubscriptionserviceV1BatchGetSubscriptionsResponse;
	'pulse.subscriptions.list': TableauTableauPulseSubscriptionserviceV1ListSubscriptionsResponse;
	'schedules.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.get': {
		schedule?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'schedules.list': {
		schedules?: {
			schedule?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'subscriptions.create': {
		subscription?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'subscriptions.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': {
		subscription?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'subscriptions.list': {
		subscriptions?: {
			subscription?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'subscriptions.update': {
		subscription?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'usage.get': TableauTableauUsagestatsV1UsageStats;
	'usage.getMany': TableauTableauUsagestatsV1ContentItemUsageStatsList;
	'users.create': {
		user?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'users.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		user?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'users.groups.list': {
		groups?: {
			group?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'users.list': {
		users?: {
			user?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'users.update': {
		user?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'views.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'views.downloadCrosstab': FileOutput;
	'views.downloadCsv': FileOutput;
	'views.downloadImage': FileOutput;
	'views.downloadPdf': FileOutput;
	'views.get': {
		view?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'views.list': {
		views?: {
			view?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'views.listForWorkbook': {
		views?: {
			view?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'webhooks.create': {
		webhook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'webhooks.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		webhook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'webhooks.list': {
		webhooks?: {
			webhook?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'webhooks.test': {
		webhookTestResult?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'webhooks.update': {
		webhook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'workbooks.connections.list': {
		connections?: {
			connection?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
	};
	'workbooks.delete': {
		/** Tableau accepted the call; it answered with no body. */
		success: true;
	};
	'workbooks.download': FileOutput;
	'workbooks.downloadPdf': FileOutput;
	'workbooks.downloadPowerPoint': FileOutput;
	'workbooks.get': {
		workbook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'workbooks.list': {
		workbooks?: {
			workbook?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'workbooks.listForUser': {
		workbooks?: {
			workbook?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'workbooks.publish': {
		workbook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'workbooks.refresh': {
		job?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
	'workbooks.revisions.list': {
		revisions?: {
			revision?: Array<{
				id?: string | null;
				name?: string | null;
				contentUrl?: string | null;
				description?: string | null;
				siteRole?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				state?: string | null;
				webpageUrl?: string | null;
			}> | null;
		} | null;
		pagination?: {
			pageNumber?: (number | string) | null;
			pageSize?: (number | string) | null;
			totalAvailable?: (number | string) | null;
		} | null;
	};
	'workbooks.update': {
		workbook?: {
			id?: string | null;
			name?: string | null;
			contentUrl?: string | null;
			description?: string | null;
			siteRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			state?: string | null;
			webpageUrl?: string | null;
		} | null;
	};
};
