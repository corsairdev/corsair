// Generated from Statsig's OpenAPI spec (https://api.statsig.com/openapi/20240601.json,
// fetched 2026-12-08); statsig-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type StatsigJsonValue =
	| null
	| boolean
	| number
	| string
	| StatsigJsonValue[]
	| { [key: string]: StatsigJsonValue | undefined };

export const STATSIG_OPERATION_IDS = [
	'alerts.create',
	'alerts.delete',
	'alerts.events.get',
	'alerts.events.list',
	'alerts.get',
	'alerts.list',
	'alerts.mute.create',
	'alerts.unmute.create',
	'alerts.update',
	'auditLogs.list',
	'autotunes.create',
	'autotunes.delete',
	'autotunes.get',
	'autotunes.list',
	'autotunes.makeDecision.replace',
	'autotunes.overrides.create',
	'autotunes.overrides.delete',
	'autotunes.overrides.get',
	'autotunes.overrides.update',
	'autotunes.overridesConditional.delete',
	'autotunes.overridesUserID.delete',
	'autotunes.replace',
	'autotunes.reset',
	'autotunes.reviews.create',
	'autotunes.reviews.delete',
	'autotunes.reviews.get',
	'autotunes.reviews.list',
	'autotunes.reviews.replace',
	'autotunes.reviewsApprove.replace',
	'autotunes.reviewsCommit.replace',
	'autotunes.reviewsReject.replace',
	'autotunes.scheduleStart.create',
	'autotunes.start',
	'autotunes.team.replace',
	'autotunes.update',
	'changeValidation.create',
	'changeValidation.message.update',
	'company.list',
	'dashboards.create',
	'dashboards.get',
	'dashboards.list',
	'dashboards.update',
	'dashboards.widgets.create',
	'dashboards.widgets.delete',
	'dashboards.widgets.replace',
	'dashboards.widgets.update',
	'dashboards.widgetsResults.get',
	'dynamicConfigs.archive.replace',
	'dynamicConfigs.create',
	'dynamicConfigs.delete',
	'dynamicConfigs.disable',
	'dynamicConfigs.eligibleReviewers.get',
	'dynamicConfigs.enable',
	'dynamicConfigs.get',
	'dynamicConfigs.list',
	'dynamicConfigs.replace',
	'dynamicConfigs.reviews.create',
	'dynamicConfigs.reviews.delete',
	'dynamicConfigs.reviews.get',
	'dynamicConfigs.reviews.list',
	'dynamicConfigs.reviews.replace',
	'dynamicConfigs.reviewsApprove.replace',
	'dynamicConfigs.reviewsCommit.replace',
	'dynamicConfigs.reviewsReject.replace',
	'dynamicConfigs.rule.delete',
	'dynamicConfigs.rule.get',
	'dynamicConfigs.rule.update',
	'dynamicConfigs.rules.get',
	'dynamicConfigs.unarchive.replace',
	'dynamicConfigs.update',
	'dynamicConfigs.versions.list',
	'environments.create',
	'environments.list',
	'evalDatasets.create',
	'evalDatasets.delete',
	'evalDatasets.get',
	'evalDatasets.list',
	'evalDatasets.rows.list',
	'evalDatasets.update',
	'evalGraders.create',
	'evalGraders.delete',
	'evalGraders.get',
	'evalGraders.list',
	'evalGraders.update',
	'evals.create',
	'evals.delete',
	'evals.get',
	'evals.list',
	'evals.replace',
	'evals.runs.get',
	'evals.runs.list',
	'evals.runsResults.get',
	'evals.runsResultsRows.list',
	'evals.sendResults.create',
	'events.get',
	'events.list',
	'events.metrics.list',
	'experiments.abandon.replace',
	'experiments.alerts.get',
	'experiments.alertsResolve.create',
	'experiments.allVariantPulseResults.list',
	'experiments.archive.replace',
	'experiments.assignmentSource.create',
	'experiments.assignmentSource.delete',
	'experiments.assignmentSource.update',
	'experiments.assignmentSources.create',
	'experiments.assignmentSources.list',
	'experiments.cancelScheduledStop.create',
	'experiments.codeCleanup.create',
	'experiments.context.get',
	'experiments.create',
	'experiments.cumulativeExposures.get',
	'experiments.deferDecision.replace',
	'experiments.delete',
	'experiments.diagnosticsChecks.get',
	'experiments.dimensionalExposures.get',
	'experiments.disableGroups.create',
	'experiments.editScheduledStop.create',
	'experiments.eligibleReviewers.get',
	'experiments.enableGroups.create',
	'experiments.entityProperties.create',
	'experiments.entityProperties.list',
	'experiments.entityProperty.create',
	'experiments.entityProperty.delete',
	'experiments.entityProperty.get',
	'experiments.entityProperty.update',
	'experiments.get',
	'experiments.list',
	'experiments.loadPulse.create',
	'experiments.makeDecision.replace',
	'experiments.metricBackfills.get',
	'experiments.overrides.create',
	'experiments.overrides.delete',
	'experiments.overrides.get',
	'experiments.overrides.update',
	'experiments.overridesConditional.delete',
	'experiments.overridesUserID.delete',
	'experiments.pulseLoadHistory.get',
	'experiments.pulseLoadHistory.list',
	'experiments.pulseLoadHistoryCancel.create',
	'experiments.pulseMetricResult.get',
	'experiments.pulseResults.get',
	'experiments.qualifyingEvents.create',
	'experiments.qualifyingEvents.delete',
	'experiments.qualifyingEvents.get',
	'experiments.qualifyingEvents.list',
	'experiments.qualifyingEvents.replace',
	'experiments.replace',
	'experiments.reset',
	'experiments.restartAsNew.create',
	'experiments.reviews.create',
	'experiments.reviews.delete',
	'experiments.reviews.get',
	'experiments.reviews.list',
	'experiments.reviews.replace',
	'experiments.reviewsApprove.replace',
	'experiments.reviewsCommit.replace',
	'experiments.reviewsReject.replace',
	'experiments.scheduleStart.create',
	'experiments.scheduleStop.create',
	'experiments.start',
	'experiments.summaryCharts.get',
	'experiments.unarchive.replace',
	'experiments.update',
	'experiments.versions.list',
	'exports.getStatus',
	'exposureCount.list',
	'gates.alertsResolve.create',
	'gates.archive.replace',
	'gates.checks.get',
	'gates.codeCleanup.create',
	'gates.create',
	'gates.delete',
	'gates.disable',
	'gates.dynamicConfigReferences.list',
	'gates.eligibleReviewers.get',
	'gates.enable',
	'gates.experimentReferences.list',
	'gates.gateReferences.list',
	'gates.get',
	'gates.launch.replace',
	'gates.list',
	'gates.loadPulse.create',
	'gates.overrides.create',
	'gates.overrides.delete',
	'gates.overrides.get',
	'gates.overrides.update',
	'gates.overridesUserID.delete',
	'gates.replace',
	'gates.reviews.create',
	'gates.reviews.delete',
	'gates.reviews.get',
	'gates.reviews.list',
	'gates.reviews.replace',
	'gates.reviewsApprove.replace',
	'gates.reviewsCommit.replace',
	'gates.reviewsReject.replace',
	'gates.rule.create',
	'gates.rules.delete',
	'gates.rules.get',
	'gates.rules.update',
	'gates.rulesPulseLoadHistory.list',
	'gates.rulesPulseResults.get',
	'gates.unarchive.replace',
	'gates.update',
	'gates.versions.list',
	'holdouts.create',
	'holdouts.delete',
	'holdouts.get',
	'holdouts.list',
	'holdouts.overrides.create',
	'holdouts.overrides.delete',
	'holdouts.overrides.get',
	'holdouts.overrides.update',
	'holdouts.pulseResults.get',
	'holdouts.replace',
	'holdouts.team.replace',
	'holdouts.update',
	'ingestion.backfill.create',
	'ingestion.connectionDatabricks.create',
	'ingestion.create',
	'ingestion.delete',
	'ingestion.eventsCount.get',
	'ingestion.eventsDelta.get',
	'ingestion.getStatus',
	'ingestion.list',
	'ingestion.runs.get',
	'ingestion.runs.list',
	'ingestion.schedule.create',
	'ingestion.schedule.get',
	'ingestion.update',
	'keys.create',
	'keys.deactivate',
	'keys.delete',
	'keys.get',
	'keys.list',
	'keys.rotate',
	'keys.update',
	'layers.create',
	'layers.delete',
	'layers.experiments.list',
	'layers.get',
	'layers.list',
	'layers.overrides.create',
	'layers.overrides.delete',
	'layers.overrides.get',
	'layers.overrides.update',
	'layers.overridesConditional.delete',
	'layers.overridesUserID.delete',
	'layers.replace',
	'layers.team.replace',
	'layers.update',
	'logs.list',
	'metrics.cancelArchive.replace',
	'metrics.create',
	'metrics.delete',
	'metrics.experiments.list',
	'metrics.get',
	'metrics.getByNameAndType',
	'metrics.list.list',
	'metrics.listIncluded',
	'metrics.metricSource.create',
	'metrics.metricSource.delete',
	'metrics.metricSource.get',
	'metrics.metricSource.replace',
	'metrics.metricSourceList.list',
	'metrics.metricSourceMetrics.list',
	'metrics.reload.create',
	'metrics.replace',
	'metrics.scheduleArchive.replace',
	'metrics.sql.get',
	'metrics.unarchive.replace',
	'metrics.values.list',
	'overrides.list',
	'paramStores.create',
	'paramStores.delete',
	'paramStores.get',
	'paramStores.list',
	'paramStores.replace',
	'paramStores.team.replace',
	'project.list',
	'project.usageBillingReport.get',
	'prompts.create',
	'prompts.delete',
	'prompts.evalSettings.get',
	'prompts.evalSettings.update',
	'prompts.get',
	'prompts.list',
	'prompts.update',
	'prompts.versions.create',
	'prompts.versions.delete',
	'prompts.versions.get',
	'prompts.versions.list',
	'prompts.versions.update',
	'prompts.versionsEvalRuns.get',
	'prompts.versionsEvalRuns.list',
	'prompts.versionsEvalRunsResults.list',
	'prompts.versionsStartEvals.create',
	'prompts.versionsStopEvals.create',
	'releasePipelineTriggers.abort.replace',
	'releasePipelineTriggers.approve.replace',
	'releasePipelineTriggers.get',
	'releasePipelineTriggers.list',
	'releasePipelineTriggers.pause.replace',
	'releasePipelineTriggers.rollout.replace',
	'releasePipelineTriggers.skip.replace',
	'releasePipelineTriggers.unpause.replace',
	'releasePipelines.create',
	'releasePipelines.delete',
	'releasePipelines.get',
	'releasePipelines.list',
	'releasePipelines.replace',
	'reloadSchedules.list',
	'reports.list',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'segments.addIds.update',
	'segments.archive.replace',
	'segments.conditional.create',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.idList.deleteMany',
	'segments.idList.list',
	'segments.idList.reset',
	'segments.idList.update',
	'segments.idListOperations.get',
	'segments.idlistMetadata.get',
	'segments.list',
	'segments.removeIds.update',
	'segments.reviews.delete',
	'segments.reviewsCommit.replace',
	'segments.team.replace',
	'settings.project.create',
	'settings.project.get',
	'settings.reviews.create',
	'settings.reviews.get',
	'settings.roles.create',
	'settings.roles.get',
	'settings.teams.create',
	'settings.teams.get',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'targetApp.create',
	'targetApp.delete',
	'targetApp.get',
	'targetApp.list',
	'targetApp.update',
	'targetApp.updateMany',
	'unitIdTypes.create',
	'unitIdTypes.delete',
	'unitIdTypes.get',
	'unitIdTypes.list',
	'unitIdTypes.update',
	'users.create',
	'users.get',
	'users.id.get',
	'users.invite.create',
	'users.list',
	'users.teams.create',
	'users.teams.delete',
	'users.teams.get',
	'users.teams.list',
	'users.teams.update',
	'whConnections.update',
] as const;

export type StatsigOperationId = (typeof STATSIG_OPERATION_IDS)[number];

export type StatsigDashboardSharedSchema1Input =
	| {
			type: 'text';
			title: string;
			content: string;
			width?: number;
			height?: number;
			id?: string;
			description?: string;
			color?: string | null;
			layout?: {
				row: number;
				column: number;
			};
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type: 'header';
			title: string;
			color?: string | null;
			width?: number;
			height?: number;
			id?: string;
			description?: string;
			layout?: {
				row: number;
				column: number;
			};
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type: 'timeseries';
			title: string;
			description?: string;
			color?: string | null;
			query: StatsigDashboardSharedSchema8Input;
			width?: number;
			height?: number;
			id?: string;
			layout?: {
				row: number;
				column: number;
			};
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type: 'drilldown';
			title: string;
			description?: string;
			color?: string | null;
			query: StatsigDashboardSharedSchema9Input;
			width?: number;
			height?: number;
			id?: string;
			layout?: {
				row: number;
				column: number;
			};
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type: 'funnel';
			title: string;
			description?: string;
			color?: string | null;
			query: StatsigDashboardSharedSchema6Input;
			width?: number;
			height?: number;
			id?: string;
			layout?: {
				row: number;
				column: number;
			};
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  };

export type StatsigDashboardSharedSchema10Input =
	| {
			value: number;
			unit: 'day' | 'week' | 'month';
	  }
	| {
			mode: 'chart_default';
	  }
	| {
			mode: 'since';
			since_ms: number;
	  }
	| {
			mode: 'relative';
			value: number;
			unit: 'minute' | 'hour' | 'day';
	  };

export type StatsigDashboardSharedSchema11Input =
	| {
			type: 'relative';
			window_size: number;
			offset_days: number;
			label: string;
	  }
	| {
			type: 'fixed';
			start_ms: number;
			end_ms: number;
			label: string;
			excluded_dates_ms?: Array<number>;
			/** When `true`, the Console uses a recognized relative `label` to refresh the saved date bounds when it loads the chart. */
			is_relative_to_now?: boolean;
	  };

export type StatsigDashboardSharedSchema12Input = {
	type: 'unsupported';
	title: string;
	description?: string;
	color?: string | null;
	reason: string;
	width?: number;
	height?: number;
	id: string;
	layout?: {
		row: number;
		column: number;
	};
	date_range?: {
		start_ds?: string | null;
		end_ds?: string | null;
		start_offset_days?: number | null;
		end_offset_days?: number | null;
	} | null;
	widget_type: string;
	query_type?: string;
	chart_type?: string;
};

export type StatsigDashboardSharedSchema13Input =
	| 'COUNT'
	| 'COUNT_DISTINCT'
	| 'COUNT_DISTINCT_VALUE'
	| 'COUNT_DISTINCT_VALUE_PER_USER'
	| 'AVG_COUNT_PER_USER'
	| 'MAX_COUNT_PER_USER'
	| 'MIN_COUNT_PER_USER'
	| 'P50_COUNT_PER_USER'
	| 'P75_COUNT_PER_USER'
	| 'P90_COUNT_PER_USER'
	| 'P95_COUNT_PER_USER'
	| 'P99_COUNT_PER_USER'
	| 'SUM'
	| 'AVG'
	| 'CONVERSION_RATE'
	| 'FUNNEL'
	| 'P50'
	| 'P75'
	| 'P90'
	| 'P95'
	| 'P99'
	| 'MAX'
	| 'MIN'
	| 'OTEL_COUNTER__SUM'
	| 'OTEL_COUNTER__AVG'
	| 'OTEL_COUNTER__MIN'
	| 'OTEL_COUNTER__MAX'
	| 'OTEL_HISTOGRAM__COUNT'
	| 'OTEL_HISTOGRAM__SUM'
	| 'OTEL_HISTOGRAM__AVG'
	| 'OTEL_HISTOGRAM__P50'
	| 'OTEL_HISTOGRAM__P75'
	| 'OTEL_HISTOGRAM__P90'
	| 'OTEL_HISTOGRAM__P95'
	| 'OTEL_HISTOGRAM__P99'
	| 'OTEL_GAUGE__AVG'
	| 'OTEL_GAUGE__SUM'
	| 'OTEL_GAUGE__MIN'
	| 'OTEL_GAUGE__MAX';

export type StatsigDashboardSharedSchema14Input = {
	type: 'event';
	event_name: string;
	filters?: Array<{
		property: {
			key: string;
			column: StatsigJsonValue;
		};
		operator: StatsigJsonValue;
		values?: Array<string>;
	}>;
};

export type StatsigDashboardSharedSchema15Input = {
	events: Array<{
		event_name: string;
		filters: StatsigDashboardSharedSchema3Input;
		alias?: string;
		is_first_time?: boolean;
		metric_type?: string;
		metric_source_id?: string;
		event_name_column?: string | null;
		analytics_config?: 'fact_table' | 'single_event' | 'multi_event';
	}>;
	aggregation: {
		type: StatsigDashboardSharedSchema13Input;
		property?: StatsigDashboardSharedSchema7Input;
	};
	uniques_window?: 'daily' | 'weekly' | 'monthly' | 'default';
};

export type StatsigDashboardSharedSchema2Input = {
	id?: string;
	source:
		| {
				type: 'event';
				event_name: string;
		  }
		| {
				type: 'metric';
				metric_id: string;
		  }
		| {
				type: 'metric_source';
				metric_source_id: string;
		  }
		| {
				type: 'exposure';
				kind: 'experiment' | 'gate' | 'config' | 'layer';
				name: string;
		  }
		| {
				type: 'table_config';
				table_config_id: string;
		  };
	definition?: {
		events: Array<{
			event_name: string;
			filters: StatsigDashboardSharedSchema3Input;
			alias?: string;
			is_first_time?: boolean;
			metric_type?: string;
			metric_source_id?: string;
			event_name_column?: string | null;
			analytics_config?: 'fact_table' | 'single_event' | 'multi_event';
		}>;
		aggregation: {
			type: StatsigDashboardSharedSchema13Input;
			property?: StatsigDashboardSharedSchema7Input;
		};
		uniques_window?: 'daily' | 'weekly' | 'monthly' | 'default';
		composite?: {
			type: 'ratio';
			numerator: StatsigDashboardSharedSchema15Input;
			denominator: StatsigDashboardSharedSchema15Input;
		};
		null_handling?: 'skip' | 'treat_as_zero';
	};
	unit_type?: string;
	filters?: StatsigDashboardSharedSchema3Input;
	group_bys?: Array<StatsigDashboardSharedSchema7Input>;
	alias?: string;
	hidden?: boolean;
};

export type StatsigDashboardSharedSchema3Input = Array<{
	property: StatsigDashboardSharedSchema7Input;
	operator:
		| 'ANY_OF'
		| 'CONTAINS'
		| 'EQ'
		| 'GT'
		| 'LT'
		| 'GTE'
		| 'LTE'
		| 'IS_NOT_NULL'
		| 'IS_NULL'
		| 'NONE_OF'
		| 'NOT_CONTAINS'
		| 'SQL_FILTER'
		| 'STARTS_WITH'
		| 'ENDS_WITH'
		| 'AFTER_EXPOSURE'
		| 'BEFORE_EXPOSURE'
		| 'IS_TRUE'
		| 'IS_FALSE'
		| 'INCLUDED'
		| 'NOT_INCLUDED';
	values?: Array<string>;
	label?: string;
}>;

export type StatsigDashboardSharedSchema4Input = {
	exposure_query_mode?: 'all' | 'daily_first' | 'first' | 'fresh';
	group_by_limit?: number;
	group_by_query_limit?: number;
	separate_chart_per_metric?: boolean;
	force_start_y_at_zero?: boolean;
	include_annotations?: boolean;
	show_all_annotations?: boolean;
	annotation_filters?: {
		filter_entity_type?: Array<string>;
		filter_tag?: {
			ids?: Array<string>;
			operator?: string;
		};
		filter_target_app?: Array<string>;
		filter_environment?: Array<string>;
		filter_team?: Array<string>;
		filter_creator?: Array<string>;
		filter_gate_name?: Array<string>;
		filter_dynamic_config_name?: Array<string>;
		filter_experiment_name?: Array<string>;
	};
	sorting?: {
		metric_metadata?: {
			name: string;
			type: StatsigDashboardSharedSchema13Input;
			property?: StatsigDashboardSharedSchema7Input;
		};
		metric_symbol?: string;
		sort_ascending?: boolean;
	};
	sampling_enabled?: boolean;
	include_test_events?: boolean;
	filter_bot_data?: boolean;
	enable_id_resolution?: boolean;
	is_precomputed_only?: boolean;
	default_id_type?: string | null;
	show_table_only?: boolean;
};

export type StatsigDashboardSharedSchema5Input = Array<
	| {
			id?: string;
			name: string;
			unit_type: string;
			events: Array<{
				event: {
					event_name: string;
					filters: StatsigDashboardSharedSchema3Input;
					alias?: string;
					is_first_time?: boolean;
					metric_type?: string;
					metric_source_id?: string;
					event_name_column?: string | null;
					analytics_config?: 'fact_table' | 'single_event' | 'multi_event';
				};
				operator: '>' | '<' | '>=' | '<=' | '=';
				threshold: number;
				date_range: StatsigDashboardSharedSchema11Input;
			}>;
			any_event?: boolean;
			is_verified?: boolean;
	  }
	| {
			id: string;
	  }
>;

export type StatsigDashboardSharedSchema6Input = {
	filters?: StatsigDashboardSharedSchema3Input;
	cohorts?: StatsigDashboardSharedSchema5Input;
	unit_type?: string;
	options?: StatsigDashboardSharedSchema4Input;
	steps: Array<
		| {
				event_name: string;
				filters?: StatsigDashboardSharedSchema3Input;
		  }
		| {
				events: Array<{
					event_name: string;
					filters: StatsigDashboardSharedSchema3Input;
					alias?: string;
					is_first_time?: boolean;
					metric_type?: string;
					metric_source_id?: string;
					event_name_column?: string | null;
					analytics_config?: 'fact_table' | 'single_event' | 'multi_event';
				}>;
				metric?: StatsigDashboardSharedSchema2Input;
				alias?: string;
				is_metric_expanded?: boolean;
				is_optional?: boolean;
				should_compare_events?: boolean;
		  }
	>;
	conversion_window?: {
		value: number;
		unit: 'second' | 'minute' | 'hour' | 'day';
	};
	chart_type?: 'conversion-rate' | 'conversions';
	viz?: {
		chart_type: 'line' | 'conversion-rate' | 'conversions';
		date?: StatsigDashboardSharedSchema11Input;
		time_range?: {
			start_ms: number;
			end_ms: number;
			label: string;
			is_relative_to_now?: boolean;
		};
		granularity?:
			| 'month'
			| 'week'
			| 'day'
			| 'hour'
			| '5m'
			| '30m'
			| '1m'
			| 'auto';
		time_comparison?: number;
		time_comparison_hours?: number;
		rollup_type?: 'none' | 'avg' | 'sum' | 'cumulative_sum';
		rollup_days?: number;
		y_axis_type?:
			| 'numbers'
			| 'monetary'
			| 'percentage'
			| 'time'
			| 'time_ns'
			| 'time_us'
			| 'time_ms'
			| 'decimal_bytes'
			| 'binary_bytes'
			| 'bits'
			| 'time_s'
			| 'percentage_ratio';
		cum_sum_rollup?: 'unique' | 'all';
		single_value_type?: 'latest' | 'overall';
		usage_interval_number_of_days?: number;
		show_delta_comparison_view?: boolean;
		is_time_comparison_last_period?: boolean;
		show_grouped_percentage_breakdown?: boolean;
		chart_view?: 'chart' | 'legend' | 'chart_legend';
		show_percent_difference_compare_option?: boolean;
		use_widget_granularity_in_dashboard?: boolean;
	};
	aggregation?: 'daily' | 'overall';
	measurement?:
		| 'conversion_rate'
		| 'conversion_rate_over_time'
		| 'time_to_convert';
	is_sequential?: boolean;
	use_uniques_units?: boolean;
	group_bys?: Array<StatsigDashboardSharedSchema7Input>;
	use_persistent_group_bys?: boolean;
	group_by_limit?: number;
	sort_by_conversion_rate?: boolean;
	sort_order_is_descending?: boolean;
	time_to_convert_buckets?: {
		range_min: number;
		range_max: number;
		interval_size: number;
		bucket_units_min_max: 'second' | 'minute' | 'hour' | 'day';
		bucket_units_bucket_size: 'second' | 'minute' | 'hour' | 'day';
	};
	time_to_convert_unit?: 'second' | 'minute' | 'hour' | 'day';
	show_sum_property_value_last_step?: boolean;
	property_value_to_sum?: string;
	exclude_units_who_did_event?: {
		events: Array<{
			event_name: string;
			filters: StatsigDashboardSharedSchema3Input;
			alias?: string;
			is_first_time?: boolean;
			metric_type?: string;
			metric_source_id?: string;
			event_name_column?: string | null;
			analytics_config?: 'fact_table' | 'single_event' | 'multi_event';
		}>;
		between_steps?: {
			start: number;
			end: number;
		};
	};
};

export type StatsigDashboardSharedSchema7Input = {
	key: string;
	/** Property namespace, such as `user_object` or `metric_source_metadata`. */
	column: string;
	metric_source_column?: string;
	source?: {
		type: 'experiment' | 'echidna_entity_property_source';
		experiment_name: string;
		rule_id?: string | null;
		is_holdout?: boolean | null;
	} | null;
};

export type StatsigDashboardSharedSchema8Input = {
	source?: StatsigDashboardSharedSchema14Input;
	sources?: Array<StatsigDashboardSharedSchema14Input>;
	aggregation: {
		type: StatsigJsonValue;
		property?: {
			key: string;
			column: StatsigJsonValue;
		};
	};
	unit_type?: string;
	group_bys?: Array<StatsigDashboardSharedSchema7Input>;
	viz?: {
		chart_type:
			| 'line'
			| 'timeseries-bar'
			| 'horizontal-bar'
			| 'grouped-bar'
			| 'pie'
			| 'geo-map'
			| 'samples'
			| 'stacked-line'
			| 'single-value'
			| 'conversion-rate'
			| 'conversions'
			| 'table';
		date?: StatsigDashboardSharedSchema11Input;
		time_range?: {
			start_ms: number;
			end_ms: number;
			label: string;
			is_relative_to_now?: boolean;
		};
		granularity?:
			| 'month'
			| 'week'
			| 'day'
			| 'hour'
			| '5m'
			| '30m'
			| '1m'
			| 'auto';
		time_comparison?: number;
		time_comparison_hours?: number;
		rollup_type?: 'none' | 'avg' | 'sum' | 'cumulative_sum';
		rollup_days?: number;
		y_axis_type?:
			| 'numbers'
			| 'monetary'
			| 'percentage'
			| 'time'
			| 'time_ns'
			| 'time_us'
			| 'time_ms'
			| 'decimal_bytes'
			| 'binary_bytes'
			| 'bits'
			| 'time_s'
			| 'percentage_ratio';
		cum_sum_rollup?: 'unique' | 'all';
		single_value_type?: 'latest' | 'overall';
		usage_interval_number_of_days?: number;
		show_delta_comparison_view?: boolean;
		is_time_comparison_last_period?: boolean;
		show_grouped_percentage_breakdown?: boolean;
		chart_view?: 'chart' | 'legend' | 'chart_legend';
		show_percent_difference_compare_option?: boolean;
		use_widget_granularity_in_dashboard?: boolean;
	};
	filters?: StatsigDashboardSharedSchema3Input;
	cohorts?: StatsigDashboardSharedSchema5Input;
	options?: StatsigDashboardSharedSchema4Input;
};

export type StatsigDashboardSharedSchema9Input = {
	filters?: StatsigDashboardSharedSchema3Input;
	cohorts?: StatsigDashboardSharedSchema5Input;
	unit_type?: string;
	options?: StatsigDashboardSharedSchema4Input;
	series: Array<StatsigDashboardSharedSchema2Input>;
	formulas?: Array<{
		id?: string;
		formula: string;
		name?: string;
		hidden?: boolean;
		coalesce_nulls_as_zeroes?: boolean;
		highlight_as?: 'error' | 'warning';
	}>;
	group_bys?: Array<StatsigDashboardSharedSchema7Input>;
	viz: {
		chart_type:
			| 'line'
			| 'timeseries-bar'
			| 'horizontal-bar'
			| 'grouped-bar'
			| 'pie'
			| 'geo-map'
			| 'samples'
			| 'stacked-line'
			| 'single-value'
			| 'table';
		date?: StatsigDashboardSharedSchema11Input;
		time_range?: {
			start_ms: number;
			end_ms: number;
			label: string;
			is_relative_to_now?: boolean;
		};
		granularity?:
			| 'month'
			| 'week'
			| 'day'
			| 'hour'
			| '5m'
			| '30m'
			| '1m'
			| 'auto';
		time_comparison?: number;
		time_comparison_hours?: number;
		rollup_type?: 'none' | 'avg' | 'sum' | 'cumulative_sum';
		rollup_days?: number;
		y_axis_type?:
			| 'numbers'
			| 'monetary'
			| 'percentage'
			| 'time'
			| 'time_ns'
			| 'time_us'
			| 'time_ms'
			| 'decimal_bytes'
			| 'binary_bytes'
			| 'bits'
			| 'time_s'
			| 'percentage_ratio';
		cum_sum_rollup?: 'unique' | 'all';
		single_value_type?: 'latest' | 'overall';
		usage_interval_number_of_days?: number;
		show_delta_comparison_view?: boolean;
		is_time_comparison_last_period?: boolean;
		show_grouped_percentage_breakdown?: boolean;
		chart_view?: 'chart' | 'legend' | 'chart_legend';
		show_percent_difference_compare_option?: boolean;
		use_widget_granularity_in_dashboard?: boolean;
	};
};

/** Array of event criteria for defining filtering conditions in metrics analysis. */
export type StatsigMetricEventsCriteriaDtoInput = {
	/** Type of event criterion for filtering metrics. Options include `value`, `metadata`, `user`, and `user_custom`; in Warehouse Native, this should always be `metadata`. */
	type: 'value' | 'metadata' | 'user' | 'user_custom';
	/** Optional column specifying which data attribute to filter on. */
	column?: string;
	/** sql_filter, starts_with, ends_with, after_exposure, and before_exposure are only applicable in Warehouse Native */
	condition:
		| 'in'
		| 'not_in'
		| '='
		| '>'
		| '<'
		| '>='
		| '<='
		| 'is_null'
		| 'non_null'
		| 'contains'
		| 'not_contains'
		| 'sql_filter'
		| 'starts_with'
		| 'ends_with'
		| 'after_exposure'
		| 'before_exposure'
		| 'is_true'
		| 'is_false';
	/** Optional array of values for the criterion to match against. */
	values?: Array<string>;
	/** If true, overrides null values in criterion evaluation. */
	nullVacuousOverride?: boolean;
};

export type StatsigSegmentRulesDtoInput = Array<{
	/** The name of this rule. */
	name: string;
	/** Of the users that meet the conditions of this rule, what percent should return true. */
	passPercentage: number;
	conditions: Array<{
		targetValue?: (Array<string> | Array<number> | string | number) | null;
		operator?:
			| 'any'
			| 'none'
			| 'any_case_sensitive'
			| 'none_case_sensitive'
			| 'str_contains_any'
			| 'str_contains_none'
			| 'gt'
			| 'lt'
			| 'lte'
			| 'gte'
			| 'version_gt'
			| 'version_lt'
			| 'version_gte'
			| 'version_lte'
			| 'version_eq'
			| 'after'
			| 'before'
			| 'on'
			| 'is_null'
			| 'is_not_null'
			| 'str_matches'
			| 'encoded_any'
			| 'array_contains_any'
			| 'array_contains_none'
			| 'array_contains_all'
			| 'not_array_contains_all';
		field?: string | null;
		customID?: string | null;
		type:
			| 'app_version'
			| 'browser_name'
			| 'browser_version'
			| 'country'
			| 'custom_field'
			| 'email'
			| 'environment_tier'
			| 'fails_segment'
			| 'ip_address'
			| 'os_name'
			| 'os_version'
			| 'passes_segment'
			| 'unit_id'
			| 'user_id';
	}>;
	/** The environments this rule is enabled for. */
	environments?: Array<string> | null;
	/** The Statsig ID of this rule. */
	id?: string;
	/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
	baseID?: string;
	/** The return value of the rule. */
	returnValue?: Record<string, StatsigJsonValue>;
}>;

export type StatsigAIConfigEvalSettingsDto = {
	/** Graders attached to the prompt, in order. */
	graders?: Array<{
		id?: string | null;
		name?: string | null;
		/** Grader type. Get Eval Grader returns its prompt, comparison and columns. */
		type?: string | null;
		isPrimary?: boolean | null;
		isCritical?: boolean | null;
		/** Percent of the run score this grader carries. Null unless `runScore.type` is `weighted`. */
		runScoreWeight?: number | null;
	}> | null;
	/** Dataset offline evals score against. Null when none is attached. List its rows with List Eval Dataset Rows. */
	dataset?: {
		id?: string | null;
		name?: string | null;
		isGlobal?: boolean | null;
	} | null;
	runScore?: {
		type?: string | null;
	} | null;
};

export type StatsigAlertDetailsSchemaDto = {
	/** ID of the alert */
	id?: string | null;
	/** Name of the alert */
	name?: string | null;
	/** Type of alert */
	alertType?: string | null;
	/** List of metrics associated with this alert */
	metrics?: Record<string, StatsigJsonValue> | null;
	/** Metric groupbys */
	metricGroupBys?: Record<string, StatsigJsonValue> | null;
	/** Formula for the alert */
	formula?: string | null;
	/** Alert message */
	message?: string | null;
	creatorID?: string | null;
	companyID?: string | null;
	/** Priority of this alert */
	priority?: string | null;
	alertThreshold?: number | null;
	warningThreshold?: number | null;
	/** How far back and how frequently a metric should be checked, in milliseconds */
	windowMs?: number | null;
	/** Delay before evaluating metrics, in milliseconds. Use 0 or null to clear. */
	evaluationDelayMs?: number | null;
	/** Condition under which a metric change triggers an alert in milliseconds */
	condition?: string | null;
	/** Condition under which a re-notification is sent */
	renotificationConditions?: Array<string> | null;
	/** How long to wait before re-notifying in milliseconds */
	renotificationWindowMs?: number | null;
	/** Re-notification message */
	renotificationMessage?: string | null;
	/** Team associated with this alert */
	team?: string | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** Tags associated with this alert */
	tags?: Array<string> | null;
	/** Typed notification targets (subscribersV2): Slack channels and PagerDuty services used by direct alerty paging. Distinct from the legacy console member-subscriber edge (email/Slack DM), which CAPI does not expose. */
	subscribers?: Array<{
		/** Typed integration subscriber kind (entity subscribersV2). pagerDutyService ids come from the company PagerDuty integration. pagerDutyOncall is legacy/inert. type=user here is a typed row only — it is not the legacy member email/Slack-DM subscriber edge. */
		type?: string | null;
		/** Subscriber id (user id, Slack channel id, or PagerDuty service id). For pagerDutyService this is the integration services[].id, not a routing key. */
		id?: string | null;
	}> | null;
	/** Current evaluation status of the alert */
	status?: string | null;
	/** Timestamp in milliseconds of the last time this alert triggered */
	lastTriggeredTime?: number | null;
	/** Active v2 mute schedules for this alert, for use as currentSchedule when remuting */
	activeMuteSchedules?: Array<{
		/** Mute schedule start timestamp in seconds */
		start?: number | null;
		/** Mute schedule end timestamp in seconds (0 means indefinite) */
		end?: number | null;
		/** Group-by values covered by this mute schedule (empty means whole alert) */
		groupBys?: Array<{
			/** Group-by property key */
			key?: string | null;
			/** Group-by value to mute */
			value?: string | null;
		}> | null;
	}> | null;
};

export type StatsigAlertEventSchemaDto = {
	/** ID of the alert event */
	id?: string | null;
	/** Type of alert event */
	eventType?: string | null;
	/** Title of the alert event */
	title?: string | null;
	/** Message for the alert event */
	message?: string | null;
	/** Reason the event was created */
	reason?: string | null;
	/** Timestamp in milliseconds when the event was created */
	createdTime?: number | null;
	/** Timestamp in milliseconds for the start of the evaluated alert window */
	evaluationWindowStartTimestamp?: number | null;
	/** Timestamp in milliseconds for the end of the evaluated alert window */
	evaluationWindowEndTimestamp?: number | null;
	/** Group-by values associated with this event */
	multiAlertGroupBys?: { [key: string]: string } | null;
};

export type StatsigAlertSchemaDto = {
	/** ID of the alert */
	id?: string | null;
	/** Name of the alert */
	name?: string | null;
	/** Type of alert */
	alertType?: string | null;
	/** List of metrics associated with this alert */
	metrics?: Record<string, StatsigJsonValue> | null;
	/** Metric groupbys */
	metricGroupBys?: Record<string, StatsigJsonValue> | null;
	/** Formula for the alert */
	formula?: string | null;
	/** Alert message */
	message?: string | null;
	creatorID?: string | null;
	companyID?: string | null;
	/** Priority of this alert */
	priority?: string | null;
	alertThreshold?: number | null;
	warningThreshold?: number | null;
	/** How far back and how frequently a metric should be checked, in milliseconds */
	windowMs?: number | null;
	/** Delay before evaluating metrics, in milliseconds. Use 0 or null to clear. */
	evaluationDelayMs?: number | null;
	/** Condition under which a metric change triggers an alert in milliseconds */
	condition?: string | null;
	/** Condition under which a re-notification is sent */
	renotificationConditions?: Array<string> | null;
	/** How long to wait before re-notifying in milliseconds */
	renotificationWindowMs?: number | null;
	/** Re-notification message */
	renotificationMessage?: string | null;
	/** Team associated with this alert */
	team?: string | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** Tags associated with this alert */
	tags?: Array<string> | null;
	/** Typed notification targets (subscribersV2): Slack channels and PagerDuty services used by direct alerty paging. Distinct from the legacy console member-subscriber edge (email/Slack DM), which CAPI does not expose. */
	subscribers?: Array<{
		/** Typed integration subscriber kind (entity subscribersV2). pagerDutyService ids come from the company PagerDuty integration. pagerDutyOncall is legacy/inert. type=user here is a typed row only — it is not the legacy member email/Slack-DM subscriber edge. */
		type?: string | null;
		/** Subscriber id (user id, Slack channel id, or PagerDuty service id). For pagerDutyService this is the integration services[].id, not a routing key. */
		id?: string | null;
	}> | null;
};

export type StatsigAssignmentSourceContractDto = {
	/** Unique identifier for the assignment source. */
	name?: string | null;
	/** Detailed context and purpose of the assignment source. */
	description?: string | null;
	/** Marks the assignment source as verified for internal trustworthiness. */
	isVerified?: boolean | null;
	/** Tags for categorization and search. */
	tags?: Array<string> | null;
	/** SQL query defining the data source for assignments. */
	sql?: string | null;
	/** Column name representing the timestamp of assignments. */
	timestampColumn?: string | null;
	/** Column name for the experiment ID associated with the assignments. */
	experimentIDColumn?: string | null;
	/** Column name for the group ID linked to the assignments. */
	groupIDColumn?: string | null;
	/** Optional column name for the group name linked to the assignments. */
	groupNameColumn?: string | null;
	/** Mappings of Statsig units to their respective columns. */
	idTypeMapping?: Array<{
		/** ID for the Statsig unit. */
		statsigUnitID?: string | null;
		/** Column name associated with the ID type mapping. */
		column?: string | null;
	}> | null;
	/** Specifies if the source can only be edited via the Console API. */
	isReadOnly?: boolean | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** Optional field indicating the team name responsible for the assignment source, aiding in accountability and management. */
	team?: string | null;
	/** Optional field indicating the team ID responsible for the assignment source, aiding in accountability and management. */
	teamID?: string | null;
	/** Optional field indicating what UTC hour to run a scheduled scan for the assignment source. */
	scheduledReloadHour?: number | null;
};

export type StatsigAuditLogDto = {
	/** id of the audit log */
	id?: string | null;
	/** name of the audit log */
	name?: string | null;
	/** change log of the audit log */
	changeLog?: string | null;
	/** type of action performed */
	actionType?: string | null;
	date?: string | null;
	time?: string | null;
	updatedBy?: string | null;
	updatedByUserID?: string | null;
	/** email of the user who made the modification */
	modifierEmail?: string | null;
	changes?: Record<string, StatsigJsonValue> | null;
	tags?: Array<string> | null;
	targetAppIDs?: Array<string> | null;
};

export type StatsigAutotuneExperimentDto = {
	/** Detailed description of the configuration’s purpose. */
	description?: string | null;
	variants?: Array<{
		/** Variant name */
		name?: string | null;
		/** Variant JSON data */
		json?: StatsigJsonValue | null;
		/** Percent of traffic for this variant. Omit `size` and Autotune allocates traffic. Sending `size` returns 401 unless custom group sizes are enabled for the project. */
		size?: number | null;
		/** The name that was originally given to the autotune on creation but formatted as an ID ("A Autotune" -> "a_autotune"). */
		id?: string | null;
	}> | null;
	/** The event you are trying to optimize for. */
	successEvent?: string | null;
	/** The value that should come with the event for it to be considered successful. */
	successEventValue?: string | null;
	/** The initial time period where Autotune will equally split the traffic. */
	explorationWindow?: string | null;
	/** The maximum duration between the exposure and success event that counts as a success. */
	attributionWindow?: string | null;
	/** Time unit of attribution window */
	attributionWindowUnit?: string | null;
	/** Exploration window rate */
	explorationWindowRate?: number | null;
	/** Long term exploration allocation */
	longtermExplorationAllocation?: number | null;
	/** The "probability of best" threshold a variant needs to achieve for Autotune to declare it the winner, stop collecting data, and direct all traffic. */
	winnerThreshold?: string | null;
	/** Metadata field containing the numeric value to optimize for. If this field is null, autotune optimizes for the existence of a follow-up event. This is only used for contextual autotunes. */
	metadataField?: string | null;
	/** Whether to optimize for an increase or decrease in the metadata field value. Default is true. This is only used for contextual autotunes. */
	higherIsBetter?: boolean | null;
	/** Whether this is a contextual autotune */
	isContextual?: boolean | null;
	/** Warehouse-native metric source that supplies success data. Accepts the source `id` or `name`. The response returns the source `id`. */
	metricSourceID?: string | null;
	/** Linked experiment to measure the success of the Autotune */
	linkedExperimentName?: string | null;
	/** Autotune goal */
	goalRichText?: string | null;
	/** Optimize for event occurrence vs value */
	optimizationParameter?: string | null;
	/** Metric source column to optimize for */
	valueColumn?: string | null;
	/** List of features that should be included in the analysis */
	featureList?: Array<string> | null;
	/** Features to exclude from contextual Autotune analysis, even if included in `featureList`. Omit to leave unchanged on update, or send `[]` to clear the list. */
	excludedFeatureList?: Array<string> | null;
	/** A raw JSON string of the inline targeting rules */
	inlineTargetingRulesJSON?: string | null;
	/** A formatted array of the inline targeting rules */
	inlineTargetingRules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue> | null;
		/** Read-only: Automated rollout phases that have already completed. */
		completedAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction?: string | null;
			guardrailAlerts?: Array<string> | null;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: (number | null | number) | null;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	}> | null;
	/** ID */
	id?: string | null;
	/** Optional name for the configuration. */
	name?: string | null;
	/** Type of ID */
	idType?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** ID of the user who created the entity. */
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	/** Email of the creator. */
	creatorEmail?: string | null;
	/** Optional tags for categorization. */
	tags?: Array<string> | null;
	/** List of target applications associated with this configuration. */
	targetApps?: Array<string> | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** Optional name for the responsible team. */
	team?: string | null;
	/** Optional ID of the responsible team. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	/** Is the autotune experiment currently running. */
	isStarted?: boolean | null;
	winner?: {
		/** The Statsig ID of the winner group. */
		id?: string | null;
		/** The name of the winner group. */
		name?: string | null;
	} | null;
};

export type StatsigAutotuneOverridesDto = {
	/** Array of autotune overrides, each specifying type, ID, and variant ID. */
	overrides?: Array<{
		type?: string | null;
		/** The id of the segment or gate */
		id?: string | null;
		/** The autotune variant which user will be forced into */
		groupID?: string | null;
		/** Optional environment designation (e.g., production, staging) for the autotune. */
		environment?: string | null;
	}> | null;
	/** Array of user ID overrides, specifying which users to force into autotune variants. */
	userIDOverrides?: Array<{
		/** The autotune variant the user will be forced into. */
		groupID?: string | null;
		/** Array of user IDs to be assigned to the specified autotune variant. */
		ids?: Array<string> | null;
		/** Optional environment designation (e.g., production, staging) for the autotune. */
		environment?: string | null;
		/** Optional type of unit for the autotune, defining the scope of the override. */
		unitType?: string | null;
	}> | null;
};

export type StatsigCompanyInfoResponseDto = {
	companyID?: string | null;
	companyName?: string | null;
	isWarehouseNative?: boolean | null;
	orgID?: string | null;
	orgName?: string | null;
	resultsUpTo?: number | null;
};

export type StatsigCumulativeExposureResponseDto = Array<{
	groupID?: string | null;
	groupName?: string | null;
	results?: Array<{
		date?: string | null;
		exposures?: number | null;
	}> | null;
}>;

export type StatsigCursorPaginationMetadataDto = {
	next_cursor?: string | null;
	has_more?: boolean | null;
};

export type StatsigCursorPaginationResponseWithMessage = {
	/** A simple string explaining the result of the operation. */
	message?: string | null;
	/** Array of results returned for this page. */
	data?: Array<Record<string, StatsigJsonValue>> | null;
	/** Opaque cursor pagination metadata. */
	pagination?: StatsigCursorPaginationMetadataDto | null;
};

export type StatsigDashboardAddWidgetsResponseDto = {
	ids?: Array<string> | null;
	revision?: string | null;
};

export type StatsigDashboardCreateResponseDto = {
	id?: string | null;
	dashboard_url?: string | null;
	revision?: string | null;
};

export type StatsigDashboardEditableResponseDto = {
	name?: string | null;
	description?: string | null;
	id?: string | null;
	revision?: string | null;
	defaults?: {
		date?: StatsigDashboardSharedSchema10 | null;
		granularity?: string | null;
	} | null;
	widgets?: Array<
		(StatsigDashboardSharedSchema1 | StatsigDashboardSharedSchema12) & {
			id?: string | null;
		}
	> | null;
};

export type StatsigDashboardListItemResponseDto = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	defaults?: {
		date?: {
			value?: number | null;
			unit?: string | null;
		} | null;
		granularity?: string | null;
	} | null;
	created_time?: number | null;
	modified_time?: number | null;
	widget_count?: number | null;
	is_verified?: boolean | null;
};

export type StatsigDashboardMutationResponseDto = {
	id?: string | null;
	revision?: string | null;
};

export type StatsigDashboardReadResponseDto = {
	name?: string | null;
	description?: string | null;
	id?: string | null;
	defaults?: {
		date?: {
			value?: number | null;
			unit?: string | null;
		} | null;
		granularity?: string | null;
	} | null;
	widgets?: Array<
		| {
				type?: string | null;
				title?: string | null;
				content?: string | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
		  }
		| {
				type?: string | null;
				title?: string | null;
				color?: string | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
		  }
		| {
				type?: string | null;
				title?: string | null;
				description?: string | null;
				color?: string | null;
				query?: {
					source?: StatsigDashboardSharedSchema14 | null;
					sources?: Array<StatsigDashboardSharedSchema14> | null;
					aggregation?: {
						type?: StatsigJsonValue | null;
						property?: {
							key?: string | null;
							column?: StatsigJsonValue | null;
						} | null;
					} | null;
					unit_type?: string | null;
					group_bys?: Array<{
						key?: string | null;
						column?: StatsigJsonValue | null;
					}> | null;
					viz?: {
						chart_type?: StatsigJsonValue | null;
					} | null;
				} | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
		  }
		| {
				type?: string | null;
				title?: string | null;
				description?: string | null;
				color?: string | null;
				query?: {
					steps?: Array<{
						event_name?: string | null;
						filters?: Array<{
							property?: {
								key?: string | null;
								column?: StatsigJsonValue | null;
							} | null;
							operator?: StatsigJsonValue | null;
							values?: Array<string> | null;
						}> | null;
					}> | null;
					unit_type?: string | null;
					conversion_window?: {
						value?: number | null;
						unit?: string | null;
					} | null;
					chart_type?: string | null;
					group_bys?: Array<{
						key?: string | null;
						column?: StatsigJsonValue | null;
					}> | null;
					cohorts?: Array<{
						id?: string | null;
						name?: string | null;
					}> | null;
				} | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
		  }
		| {
				type?: string | null;
				title?: string | null;
				description?: string | null;
				color?: string | null;
				reason?: string | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
		  }
	> | null;
};

export type StatsigDashboardReferencesResponseDto = {
	id?: string | null;
	name?: string | null;
	revision?: string | null;
	widget_count?: number | null;
	widget_refs?: Array<{
		id?: string | null;
		widget_type?: string | null;
		title_preview?: string | null;
	}> | null;
	pagination?: {
		next_cursor?: string | null;
	} | null;
};

export type StatsigDashboardReplaceWidgetsResponseDto = {
	ids?: Array<string> | null;
	revision?: string | null;
	deleted_ids?: Array<string> | null;
};

export type StatsigDashboardSharedSchema1 =
	| {
			type?: string | null;
			title?: string | null;
			content?: string | null;
			width?: number | null;
			height?: number | null;
			id?: string | null;
			description?: string | null;
			color?: string | null;
			layout?: {
				row?: number | null;
				column?: number | null;
			} | null;
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type?: string | null;
			title?: string | null;
			color?: string | null;
			width?: number | null;
			height?: number | null;
			id?: string | null;
			description?: string | null;
			layout?: {
				row?: number | null;
				column?: number | null;
			} | null;
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type?: string | null;
			title?: string | null;
			description?: string | null;
			color?: string | null;
			query?: StatsigDashboardSharedSchema8 | null;
			width?: number | null;
			height?: number | null;
			id?: string | null;
			layout?: {
				row?: number | null;
				column?: number | null;
			} | null;
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type?: string | null;
			title?: string | null;
			description?: string | null;
			color?: string | null;
			query?: StatsigDashboardSharedSchema9 | null;
			width?: number | null;
			height?: number | null;
			id?: string | null;
			layout?: {
				row?: number | null;
				column?: number | null;
			} | null;
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  }
	| {
			type?: string | null;
			title?: string | null;
			description?: string | null;
			color?: string | null;
			query?: StatsigDashboardSharedSchema6 | null;
			width?: number | null;
			height?: number | null;
			id?: string | null;
			layout?: {
				row?: number | null;
				column?: number | null;
			} | null;
			date_range?: {
				start_ds?: string | null;
				end_ds?: string | null;
				start_offset_days?: number | null;
				end_offset_days?: number | null;
			} | null;
	  };

export type StatsigDashboardSharedSchema10 =
	| {
			value?: number | null;
			unit?: string | null;
	  }
	| {
			mode?: string | null;
	  }
	| {
			mode?: string | null;
			since_ms?: number | null;
	  }
	| {
			mode?: string | null;
			value?: number | null;
			unit?: string | null;
	  };

export type StatsigDashboardSharedSchema11 =
	| {
			type?: string | null;
			window_size?: number | null;
			offset_days?: number | null;
			label?: string | null;
	  }
	| {
			type?: string | null;
			start_ms?: number | null;
			end_ms?: number | null;
			label?: string | null;
			excluded_dates_ms?: Array<number> | null;
			/** When `true`, the Console uses a recognized relative `label` to refresh the saved date bounds when it loads the chart. */
			is_relative_to_now?: boolean | null;
	  };

export type StatsigDashboardSharedSchema12 = {
	type?: string | null;
	title?: string | null;
	description?: string | null;
	color?: string | null;
	reason?: string | null;
	width?: number | null;
	height?: number | null;
	id?: string | null;
	layout?: {
		row?: number | null;
		column?: number | null;
	} | null;
	date_range?: {
		start_ds?: string | null;
		end_ds?: string | null;
		start_offset_days?: number | null;
		end_offset_days?: number | null;
	} | null;
	widget_type?: string | null;
	query_type?: string | null;
	chart_type?: string | null;
};

export type StatsigDashboardSharedSchema13 = string;

export type StatsigDashboardSharedSchema14 = {
	type?: string | null;
	event_name?: string | null;
	filters?: Array<{
		property?: {
			key?: string | null;
			column?: StatsigJsonValue | null;
		} | null;
		operator?: StatsigJsonValue | null;
		values?: Array<string> | null;
	}> | null;
};

export type StatsigDashboardSharedSchema15 = {
	events?: Array<{
		event_name?: string | null;
		filters?: StatsigDashboardSharedSchema3 | null;
		alias?: string | null;
		is_first_time?: boolean | null;
		metric_type?: string | null;
		metric_source_id?: string | null;
		event_name_column?: string | null;
		analytics_config?: string | null;
	}> | null;
	aggregation?: {
		type?: StatsigDashboardSharedSchema13 | null;
		property?: StatsigDashboardSharedSchema7 | null;
	} | null;
	uniques_window?: string | null;
};

export type StatsigDashboardSharedSchema2 = {
	id?: string | null;
	source?:
		| (
				| {
						type?: string | null;
						event_name?: string | null;
				  }
				| {
						type?: string | null;
						metric_id?: string | null;
				  }
				| {
						type?: string | null;
						metric_source_id?: string | null;
				  }
				| {
						type?: string | null;
						kind?: string | null;
						name?: string | null;
				  }
				| {
						type?: string | null;
						table_config_id?: string | null;
				  }
		  )
		| null;
	definition?: {
		events?: Array<{
			event_name?: string | null;
			filters?: StatsigDashboardSharedSchema3 | null;
			alias?: string | null;
			is_first_time?: boolean | null;
			metric_type?: string | null;
			metric_source_id?: string | null;
			event_name_column?: string | null;
			analytics_config?: string | null;
		}> | null;
		aggregation?: {
			type?: StatsigDashboardSharedSchema13 | null;
			property?: StatsigDashboardSharedSchema7 | null;
		} | null;
		uniques_window?: string | null;
		composite?: {
			type?: string | null;
			numerator?: StatsigDashboardSharedSchema15 | null;
			denominator?: StatsigDashboardSharedSchema15 | null;
		} | null;
		null_handling?: string | null;
	} | null;
	unit_type?: string | null;
	filters?: StatsigDashboardSharedSchema3 | null;
	group_bys?: Array<StatsigDashboardSharedSchema7> | null;
	alias?: string | null;
	hidden?: boolean | null;
};

export type StatsigDashboardSharedSchema3 = Array<{
	property?: StatsigDashboardSharedSchema7 | null;
	operator?: string | null;
	values?: Array<string> | null;
	label?: string | null;
}>;

export type StatsigDashboardSharedSchema4 = {
	exposure_query_mode?: string | null;
	group_by_limit?: number | null;
	group_by_query_limit?: number | null;
	separate_chart_per_metric?: boolean | null;
	force_start_y_at_zero?: boolean | null;
	include_annotations?: boolean | null;
	show_all_annotations?: boolean | null;
	annotation_filters?: {
		filter_entity_type?: Array<string> | null;
		filter_tag?: {
			ids?: Array<string> | null;
			operator?: string | null;
		} | null;
		filter_target_app?: Array<string> | null;
		filter_environment?: Array<string> | null;
		filter_team?: Array<string> | null;
		filter_creator?: Array<string> | null;
		filter_gate_name?: Array<string> | null;
		filter_dynamic_config_name?: Array<string> | null;
		filter_experiment_name?: Array<string> | null;
	} | null;
	sorting?: {
		metric_metadata?: {
			name?: string | null;
			type?: StatsigDashboardSharedSchema13 | null;
			property?: StatsigDashboardSharedSchema7 | null;
		} | null;
		metric_symbol?: string | null;
		sort_ascending?: boolean | null;
	} | null;
	sampling_enabled?: boolean | null;
	include_test_events?: boolean | null;
	filter_bot_data?: boolean | null;
	enable_id_resolution?: boolean | null;
	is_precomputed_only?: boolean | null;
	default_id_type?: string | null;
	show_table_only?: boolean | null;
};

export type StatsigDashboardSharedSchema5 = Array<
	| {
			id?: string | null;
			name?: string | null;
			unit_type?: string | null;
			events?: Array<{
				event?: {
					event_name?: string | null;
					filters?: StatsigDashboardSharedSchema3 | null;
					alias?: string | null;
					is_first_time?: boolean | null;
					metric_type?: string | null;
					metric_source_id?: string | null;
					event_name_column?: string | null;
					analytics_config?: string | null;
				} | null;
				operator?: string | null;
				threshold?: number | null;
				date_range?: StatsigDashboardSharedSchema11 | null;
			}> | null;
			any_event?: boolean | null;
			is_verified?: boolean | null;
	  }
	| {
			id?: string | null;
	  }
>;

export type StatsigDashboardSharedSchema6 = {
	filters?: StatsigDashboardSharedSchema3 | null;
	cohorts?: StatsigDashboardSharedSchema5 | null;
	unit_type?: string | null;
	options?: StatsigDashboardSharedSchema4 | null;
	steps?: Array<
		| {
				event_name?: string | null;
				filters?: StatsigDashboardSharedSchema3 | null;
		  }
		| {
				events?: Array<{
					event_name?: string | null;
					filters?: StatsigDashboardSharedSchema3 | null;
					alias?: string | null;
					is_first_time?: boolean | null;
					metric_type?: string | null;
					metric_source_id?: string | null;
					event_name_column?: string | null;
					analytics_config?: string | null;
				}> | null;
				metric?: StatsigDashboardSharedSchema2 | null;
				alias?: string | null;
				is_metric_expanded?: boolean | null;
				is_optional?: boolean | null;
				should_compare_events?: boolean | null;
		  }
	> | null;
	conversion_window?: {
		value?: number | null;
		unit?: string | null;
	} | null;
	chart_type?: string | null;
	viz?: {
		chart_type?: string | null;
		date?: StatsigDashboardSharedSchema11 | null;
		time_range?: {
			start_ms?: number | null;
			end_ms?: number | null;
			label?: string | null;
			is_relative_to_now?: boolean | null;
		} | null;
		granularity?: string | null;
		time_comparison?: number | null;
		time_comparison_hours?: number | null;
		rollup_type?: string | null;
		rollup_days?: number | null;
		y_axis_type?: string | null;
		cum_sum_rollup?: string | null;
		single_value_type?: string | null;
		usage_interval_number_of_days?: number | null;
		show_delta_comparison_view?: boolean | null;
		is_time_comparison_last_period?: boolean | null;
		show_grouped_percentage_breakdown?: boolean | null;
		chart_view?: string | null;
		show_percent_difference_compare_option?: boolean | null;
		use_widget_granularity_in_dashboard?: boolean | null;
	} | null;
	aggregation?: string | null;
	measurement?: string | null;
	is_sequential?: boolean | null;
	use_uniques_units?: boolean | null;
	group_bys?: Array<StatsigDashboardSharedSchema7> | null;
	use_persistent_group_bys?: boolean | null;
	group_by_limit?: number | null;
	sort_by_conversion_rate?: boolean | null;
	sort_order_is_descending?: boolean | null;
	time_to_convert_buckets?: {
		range_min?: number | null;
		range_max?: number | null;
		interval_size?: number | null;
		bucket_units_min_max?: string | null;
		bucket_units_bucket_size?: string | null;
	} | null;
	time_to_convert_unit?: string | null;
	show_sum_property_value_last_step?: boolean | null;
	property_value_to_sum?: string | null;
	exclude_units_who_did_event?: {
		events?: Array<{
			event_name?: string | null;
			filters?: StatsigDashboardSharedSchema3 | null;
			alias?: string | null;
			is_first_time?: boolean | null;
			metric_type?: string | null;
			metric_source_id?: string | null;
			event_name_column?: string | null;
			analytics_config?: string | null;
		}> | null;
		between_steps?: {
			start?: number | null;
			end?: number | null;
		} | null;
	} | null;
};

export type StatsigDashboardSharedSchema7 = {
	key?: string | null;
	/** Property namespace, such as `user_object` or `metric_source_metadata`. */
	column?: string | null;
	metric_source_column?: string | null;
	source?: {
		type?: string | null;
		experiment_name?: string | null;
		rule_id?: string | null;
		is_holdout?: boolean | null;
	} | null;
};

export type StatsigDashboardSharedSchema8 = {
	source?: StatsigDashboardSharedSchema14 | null;
	sources?: Array<StatsigDashboardSharedSchema14> | null;
	aggregation?: {
		type?: StatsigJsonValue | null;
		property?: {
			key?: string | null;
			column?: StatsigJsonValue | null;
		} | null;
	} | null;
	unit_type?: string | null;
	group_bys?: Array<StatsigDashboardSharedSchema7> | null;
	viz?: {
		chart_type?: string | null;
		date?: StatsigDashboardSharedSchema11 | null;
		time_range?: {
			start_ms?: number | null;
			end_ms?: number | null;
			label?: string | null;
			is_relative_to_now?: boolean | null;
		} | null;
		granularity?: string | null;
		time_comparison?: number | null;
		time_comparison_hours?: number | null;
		rollup_type?: string | null;
		rollup_days?: number | null;
		y_axis_type?: string | null;
		cum_sum_rollup?: string | null;
		single_value_type?: string | null;
		usage_interval_number_of_days?: number | null;
		show_delta_comparison_view?: boolean | null;
		is_time_comparison_last_period?: boolean | null;
		show_grouped_percentage_breakdown?: boolean | null;
		chart_view?: string | null;
		show_percent_difference_compare_option?: boolean | null;
		use_widget_granularity_in_dashboard?: boolean | null;
	} | null;
	filters?: StatsigDashboardSharedSchema3 | null;
	cohorts?: StatsigDashboardSharedSchema5 | null;
	options?: StatsigDashboardSharedSchema4 | null;
};

export type StatsigDashboardSharedSchema9 = {
	filters?: StatsigDashboardSharedSchema3 | null;
	cohorts?: StatsigDashboardSharedSchema5 | null;
	unit_type?: string | null;
	options?: StatsigDashboardSharedSchema4 | null;
	series?: Array<StatsigDashboardSharedSchema2> | null;
	formulas?: Array<{
		id?: string | null;
		formula?: string | null;
		name?: string | null;
		hidden?: boolean | null;
		coalesce_nulls_as_zeroes?: boolean | null;
		highlight_as?: string | null;
	}> | null;
	group_bys?: Array<StatsigDashboardSharedSchema7> | null;
	viz?: {
		chart_type?: string | null;
		date?: StatsigDashboardSharedSchema11 | null;
		time_range?: {
			start_ms?: number | null;
			end_ms?: number | null;
			label?: string | null;
			is_relative_to_now?: boolean | null;
		} | null;
		granularity?: string | null;
		time_comparison?: number | null;
		time_comparison_hours?: number | null;
		rollup_type?: string | null;
		rollup_days?: number | null;
		y_axis_type?: string | null;
		cum_sum_rollup?: string | null;
		single_value_type?: string | null;
		usage_interval_number_of_days?: number | null;
		show_delta_comparison_view?: boolean | null;
		is_time_comparison_last_period?: boolean | null;
		show_grouped_percentage_breakdown?: boolean | null;
		chart_view?: string | null;
		show_percent_difference_compare_option?: boolean | null;
		use_widget_granularity_in_dashboard?: boolean | null;
	} | null;
};

export type StatsigDashboardWidgetResultsResponseDto = {
	id?: string | null;
	/** Selects the matching result payload: `funnel`, `timeseries`, `categorical`, or `single_value`. Categorical results include table and geo-map charts. Funnel measurements over time return `timeseries`; time-to-convert measurements return `categorical`. */
	type?: string | null;
	funnel?: {
		datasets?: Array<{
			key?: string | null;
			label?: string | null;
			group?: string | null;
			cohort?: string | null;
			excludes_optional_steps?: boolean | null;
			steps?: Array<{
				rank?: number | null;
				name?: string | null;
				count?: number | null;
				conversion_rate?: number | null;
				previous_step_conversion_rate?: number | null;
				time_to_convert?: number | null;
				cumulative_time_to_convert?: number | null;
				total_prop_sum?: number | null;
			}> | null;
		}> | null;
	} | null;
	timeseries?: {
		chart_type?: string | null;
		granularity?: string | null;
		measurement?: string | null;
		/** Funnel rates use a 0–100 scale. A zero start count produces a `null` value. */
		value_unit?: string | null;
		datasets?: Array<{
			key?: string | null;
			label?: string | null;
			metric_name?: string | null;
			group?: string | null;
			group_values?: Array<string> | null;
			is_time_comparison?: boolean | null;
			cohort?: string | null;
			excludes_optional_steps?: boolean | null;
			points?: Array<{
				/** ISO-8601 start of the time bucket. */
				time?: string | null;
				value?: number | null;
				/** Units that start the funnel in this bucket. Present for conversion rates over time. */
				started_count?: number | null;
				/** Started units that complete the funnel within its conversion window. */
				completed_count?: number | null;
				/** Present and true when the bucket is still in progress, so its value is incomplete. */
				partial?: boolean | null;
			}> | null;
		}> | null;
	} | null;
	categorical?: {
		chart_type?: string | null;
		measurement?: string | null;
		value_unit?: string | null;
		/** Histogram percentages use one denominator across all returned groups and cohorts. */
		normalization?: string | null;
		/** Total conversion rows in the histogram denominator. Empty results return `0`. */
		normalization_count?: number | null;
		datasets?: Array<{
			key?: string | null;
			label?: string | null;
			metric_name?: string | null;
			group?: string | null;
			group_values?: Array<string> | null;
			is_time_comparison?: boolean | null;
			cohort?: string | null;
			excludes_optional_steps?: boolean | null;
			values?: Array<{
				label?: string | null;
				value?: number | null;
				/** Conversion rows in this time-to-convert bucket. */
				count?: number | null;
				bucket?: {
					/** Lower elapsed-time boundary in seconds, or `null` for underflow. */
					lower_seconds?: number | null;
					/** Upper elapsed-time boundary in seconds, or `null` for overflow. */
					upper_seconds?: number | null;
					/** Whether the bucket includes its lower boundary. */
					lower_inclusive?: boolean | null;
					/** Whether the bucket includes its upper boundary. */
					upper_inclusive?: boolean | null;
				} | null;
			}> | null;
		}> | null;
	} | null;
	single_value?: {
		/** `latest` is the most recent day; `overall` is the value over the whole date range. */
		value_type?: string | null;
		/** Days back that `delta` compares against, or null when the chart has no time comparison. */
		comparison_days?: number | null;
		values?: Array<{
			key?: string | null;
			label?: string | null;
			group?: string | null;
			group_values?: Array<string> | null;
			value?: number | null;
			/** Change from the comparison period. Present only when the chart compares to a previous period. */
			delta?: number | null;
			directionality?: string | null;
		}> | null;
	} | null;
};

export type StatsigDeletionReviewDto = {
	/** ID of the deletion review. */
	review_id?: string | null;
	/** Review status. Creating the review does not delete the entity. */
	status?: string | null;
	/** The proposed action. */
	type?: string | null;
};

export type StatsigDimensionalExposureResponseDto = {
	/** Date in YYYY-MM-DD format */
	ds?: string | null;
	dimensions?: Array<{
		dimension_type?: string | null;
		dimension_values?: Array<{
			dimension_value?: string | null;
			srm_pvalue?: number | null;
			unit_count?: number | null;
			severity?: string | null;
		}> | null;
	}> | null;
};

export type StatsigDynamicConfigDto = {
	/** ID */
	id?: string | null;
	/** Optional name for the configuration. */
	name?: string | null;
	/** The type of ID which the dynamic config is based on. */
	idType?: string | null;
	/** A brief summary of what the dynamic config is being used for */
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	creatorEmail?: string | null;
	/** The list of tag names attached to the dynamic config */
	tags?: Array<string> | null;
	targetApps?: (string | Array<string>) | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** The team name associated with the dynamic config, Enterprise only. */
	team?: string | null;
	/** The team ID associated with the dynamic config, Enterprise only. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	/** Is the dynamic config enabled */
	isEnabled?: boolean | null;
	/** An array of Rule objects */
	rules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		returnValue?: Record<string, StatsigJsonValue> | null;
		/** Read-only: Automated rollout phases that have already completed. */
		completedAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction?: string | null;
			guardrailAlerts?: Array<string> | null;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: (number | null | number) | null;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
		returnValueJson5?: string | null;
		variants?: Array<{
			id?: string | null;
			name?: string | null;
			passPercentage?: number | null;
			returnValue?: Record<string, StatsigJsonValue> | null;
			returnValueJson5?: string | null;
		}> | null;
	}> | null;
	/** The fallback JSON object when no rules are triggered */
	defaultValue?: Record<string, StatsigJsonValue> | null;
	/** Can include comments. If provided with defaultValue, must parse to the same JSON */
	defaultValueJson5?: string | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** A schema using JSON Schema Draft 2020-12 to enforce return values of this dynamic config's rules. */
	schema?: string | null;
	/** `schema` except with Json5 comments. Optional and should parse to same json as `schema`. */
	schemaJson5?: string | null;
	/** The release pipeline ID associated with the dynamic config */
	releasePipelineID?: string | null;
	isTemplate?: boolean | null;
	status?: string | null;
	checksPerHour?: number | null;
	/** A permalink to this dynamic config in the Statsig Console. */
	permalink?: string | null;
	/** The lifecycle type of the config (TEMPORARY, PERMANENT, or STALE). STALE classification depends on the nightly stale detection batch job having run; a config not yet processed reads as TEMPORARY. */
	type?: string | null;
	/** The reason for the current type classification. Depends on the nightly stale detection batch job having run. */
	typeReason?: string | null;
	/** Whether the config has been explicitly marked as long-lived. */
	isPermanent?: boolean | null;
};

export type StatsigDynamicConfigRuleDto = {
	/** The name of this rule. */
	name?: string | null;
	/** Of the users that meet the conditions of this rule, what percent should return true. */
	passPercentage?: number | null;
	/** An array of Condition objects. */
	conditions?: Array<{
		targetValue?: (Array<string> | Array<number> | string | number) | null;
		operator?: string | null;
		field?: string | null;
		customID?: string | null;
		type?: string | null;
	}> | null;
	/** The environments this rule is enabled for. */
	environments?: Array<string> | null;
	/** The Statsig ID of this rule. */
	id?: string | null;
	/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
	baseID?: string | null;
	/** The return value of the rule. */
	returnValue?: Record<string, StatsigJsonValue> | null;
	/** Read-only: Automated rollout phases that have already completed. */
	completedAutomatedRollouts?: Array<{
		time?: number | null;
		passPercent?: number | null;
		phaseDurationMs?: number | null;
	}> | null;
	/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
	pendingAutomatedRollouts?: Array<{
		time?: number | null;
		passPercent?: number | null;
		phaseDurationMs?: number | null;
	}> | null;
	/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
	safeguard?: {
		alertAction?: string | null;
		guardrailAlerts?: Array<string> | null;
		toplineAlerts?: Array<string> | null;
		toplineEvaluationPeriodInMs?: (number | null | number) | null;
		manualEvaluationRenewalTimeInMs?: number | null;
	} | null;
};

export type StatsigDynamicConfigRulesDto = {
	rules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue> | null;
		/** Read-only: Automated rollout phases that have already completed. */
		completedAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction?: string | null;
			guardrailAlerts?: Array<string> | null;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: (number | null | number) | null;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	}> | null;
};

export type StatsigEligibleReviewersDto = {
	everyone_eligible?: boolean | null;
	users?: Array<{
		id?: string | null;
		email?: string | null;
		name?: string | null;
	}> | null;
	groups?: Array<{
		id?: string | null;
		name?: string | null;
		user_ids?: Array<string> | null;
	}> | null;
};

export type StatsigEntityPropertySourceDto = {
	/** Unique identifier for the entity property source. */
	name?: string | null;
	/** Detailed context and purpose of the entity property source. */
	description?: string | null;
	/** Tags for categorization and search. */
	tags?: Array<string> | null;
	/** SQL query defining the data source. */
	sql?: string | null;
	/** Optional column name for timestamp. */
	timestampColumn?: string | null;
	/** Indicates if the timestamp is treated as a day. */
	timestampAsDay?: boolean | null;
	/** Mappings of Statsig units to their columns. */
	idTypeMapping?: Array<{
		/** ID for the Statsig unit. */
		statsigUnitID?: string | null;
		/** Column name linked to the ID. */
		column?: string | null;
	}> | null;
	/** Specifies if the source can only be edited via the Console API. */
	isReadOnly?: boolean | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** Optional field indicating the team name responsible for the entity property source, aiding in accountability and management. */
	team?: string | null;
	/** Optional field indicating the team ID responsible for the entity property source, aiding in accountability and management. */
	teamID?: string | null;
};

export type StatsigEnvironmentsContractDto = {
	environments?: Array<{
		/** The name of the environment. */
		name?: string | null;
		/** A unique identifier for the environment. */
		id?: string | null;
		/** Whether the environment is production. */
		isProduction?: boolean | null;
		/** Whether the environment requires review. */
		requiresReview?: boolean | null;
		/** The ID of the review group that the environment requires review from. */
		requiredReviewGroupID?: string | null;
		/** Whether the environment requires a release pipeline. */
		requiresReleasePipeline?: boolean | null;
	}> | null;
};

export type StatsigEvalDatasetResponseDto = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	isGlobal?: boolean | null;
	/** Counter bumped on every edit to the dataset rows or columns. */
	version?: number | null;
	columns?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	groups?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Deprecated. Always empty. Create Eval Run takes `outputColumns` instead. */
	outputFields?: Array<string> | null;
	imageFields?: Array<string> | null;
	createdTime?: number | null;
	lastModifiedTime?: number | null;
};

export type StatsigEvalDatasetRowDto = {
	rowID?: string | null;
	columns?: Array<{
		name?: string | null;
		value?: string | null;
	}> | null;
	groups?: Array<string> | null;
	sourceTraceID?: string | null;
	sourceSpanID?: string | null;
};

export type StatsigEvalGraderResponseDto = {
	id?: string | null;
	name?: string | null;
	/** Grader type: label_model, string_check, text_similarity, python, completion_tokens, completion_latency, or logged_score. */
	type?: string | null;
	isGlobal?: boolean | null;
	prompt?:
		| (
				| {
						type?: string | null;
						content?: string | null;
				  }
				| {
						type?: string | null;
						operation?: string | null;
						column?: string | null;
				  }
				| {
						type?: string | null;
						evaluation_metric?: string | null;
						column?: string | null;
				  }
				| {
						type?: string | null;
						source?: string | null;
				  }
				| {
						type?: string | null;
				  }
		  )
		| null;
	/** Model that judges a `label_model` grader. Other grader types ignore it. */
	evalModel?: string | null;
	/** Provider of `evalModel`: `openai`, `anthropic` or `google`. */
	evalProvider?: string | null;
	choiceScores?: { [key: string]: number } | null;
	/** Ordered online grading rules. For each span, the first enabled rule that matches decides whether the grader scores it. */
	gradingRules?: Array<{
		id?: string | null;
		enabled?: boolean | null;
		/** Combined with AND. A rule with no conditions matches every span. */
		conditions?: Array<{
			/** Span field to match: `ai_config` (AI config IDs, matched by the config name), `config_version` (version IDs), `environment` (`statsig.environment`), `span_name`, `agent_name` (`gen_ai.agent.name`), `model` (`gen_ai.request.model`), or `span_attribute` (the attribute named by `key`). */
			field?: string | null;
			/** Attribute name of a `span_attribute` condition. */
			key?: string | null;
			/** `is` matches any of the values exactly and `is_not` matches none of them. A span without the field reads as an empty string. */
			operator?: string | null;
			values?: Array<string> | null;
		}> | null;
		/** Percentage of matching traces to grade, from 0 to 100. Sampling is by trace ID, so every span of a trace gets the same decision. */
		samplingRate?: number | null;
	}> | null;
	/** AI configs the grader scores in offline evals. A version evaluation of an AI config runs its graders. Graders for an eval run on a dataset are picked per run. */
	offlineTargets?: Array<{
		type?: string | null;
		aiConfigID?: string | null;
		isCritical?: boolean | null;
	}> | null;
	createdTime?: number | null;
	lastModifiedTime?: number | null;
};

export type StatsigEvalResponseDto = {
	/** Eval ID. */
	id?: string | null;
	/** Eval name. Used as the identifier in routes. */
	name?: string | null;
	description?: string | null;
	/** Prompt that created this eval, if any. */
	aiConfigID?: string | null;
	createdTime?: number | null;
	lastModifiedTime?: number | null;
};

export type StatsigEvalRunResponseDto = {
	id?: string | null;
	name?: string | null;
	evalID?: string | null;
	/** running until the run finishes, then completed, or failed when the run recorded an error. */
	status?: string | null;
	createdTime?: number | null;
	finishTime?: number | null;
	runTime?: number | null;
	/** Dataset the run scored. Null for runs posted from code through send_results. */
	datasetID?: string | null;
	datasetItemCount?: number | null;
	graderIDs?: Array<string> | null;
	primaryEvalGraderID?: string | null;
	parameters?: { [key: string]: string } | null;
	errorReason?: string | null;
};

export type StatsigEvalRunResultsResponseDto = {
	runID?: string | null;
	status?: string | null;
	/** Primary grader mean rounded to two decimals, or 0 when a critical grader scored 0. Null until a primary grader has a score. */
	primaryGraderScore?: number | null;
	graders?: Array<{
		graderID?: string | null;
		graderName?: string | null;
		graderType?: string | null;
		/** Mean score across rows, 0 to 1. */
		score?: number | null;
		isPrimary?: boolean | null;
		isCritical?: boolean | null;
		groups?: Array<{
			name?: string | null;
			score?: number | null;
		}> | null;
		tokenCounts?: {
			input?: number | null;
			output?: number | null;
		} | null;
	}> | null;
};

export type StatsigEvalRunRowDto = {
	/** Dataset row the result belongs to. Rows sent through send_results are numbered from 0. */
	rowID?: string | null;
	graderID?: string | null;
	/** Grader score for the row. `null` when the completion failed before a grader scored it. */
	score?: number | null;
	/** Why the completion failed, such as a provider error. `null` when it succeeded. */
	error?: string | null;
	columns?: Array<{
		name?: string | null;
		value?: string | null;
	}> | null;
	/** Messages sent to the model, with the row values filled in. Empty for rows sent with Send Eval Results. */
	resolvedPrompts?: Array<{
		role?: string | null;
		content?: string | null;
	}> | null;
	/** Completion that was graded. */
	output?: string | null;
	judgeResponse?: string | null;
	groups?: Array<string> | null;
	traceID?: string | null;
	spanID?: string | null;
	runTime?: number | null;
	/** Milliseconds the output took to generate. `null` when the run didn't record it. */
	latencyMs?: number | null;
	/** Input tokens used to generate the output. `null` when the run didn't record tokens. */
	inputTokens?: number | null;
	/** Tokens in the output. `null` when the run didn't record tokens. */
	outputTokens?: number | null;
};

export type StatsigExperimentAlertsResponseDto = {
	/** Alert status keyed by encoded metric id */
	alerts?: {
		[key: string]: {
			/** Current status of the alert for this experiment */
			status?: string | null;
			/** Timestamp of the latest alert event for this experiment */
			timestamp?: number | null;
			/** Comment associated with the latest alert event */
			comment?: string | null;
			/** Source identifier associated with the latest alert event */
			source?: string | null;
			/** Per-arm alert status for each non-control group in the experiment */
			arms?: Array<{
				/** Experiment group id for this arm-specific alert status */
				groupID?: string | null;
				/** Experiment group name for this arm-specific alert status */
				groupName?: string | null;
				/** Current status of the alert for this experiment arm */
				status?: string | null;
				/** Timestamp of the latest alert datum used to compute this arm status */
				timestamp?: number | null;
				/** Latest percent change recorded for this arm in guardrail alert event data */
				percentChange?: number | null;
				/** Latest lower confidence interval bound for percent change when available */
				lowerCI?: number | null;
				/** Latest upper confidence interval bound for percent change when available */
				upperCI?: number | null;
				/** Alert threshold snapshot stored on the latest datum */
				alertThreshold?: number | null;
				/** Warning threshold snapshot stored on the latest datum */
				warningThreshold?: number | null;
			}> | null;
		};
	} | null;
};

export type StatsigExperimentAllVariantPulseResultsDto = {
	/** Date of the loaded results in `YYYY-MM-DD` format. */
	ds?: string | null;
	/** Group used as the control for every comparison. */
	controlGroupID?: string | null;
	/** Results for every non-control group except the synthetic shipped group, in experiment group order. Corrections use the full set of test groups. */
	comparisons?: Array<{
		primaryMetrics?: Array<{
			metricID?: string | null;
			metricName?: string | null;
			/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
			directionality?: string | null;
			/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
			error?: string | null;
			/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
			warnings?: Array<string> | null;
			absoluteChange?: number | null;
			/** Absolute confidence interval delta */
			confidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			confidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentChange?: number | null;
			sequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			sequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentSequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentSequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			testMean?: number | null;
			controlMean?: number | null;
			testStd?: number | null;
			controlStd?: number | null;
			testUnits?: number | null;
			controlUnits?: number | null;
			pValue?: number | null;
			sequentialTestingPValue?: number | null;
			adjustedAlpha?: number | null;
			reversePower?: number | null;
			/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
			percentCredibleInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
			expectedLoss?: number | null;
			/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
			chanceToBeat?: number | null;
			/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
			sequentialTestingLikelihoodRatio?: number | null;
			/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
			sequentialTestingLogLikelihoodRatio?: number | null;
			/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtUpperLimit?: number | null;
			/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLogLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtLogUpperLimit?: number | null;
			/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
			sprtDecision?: string | null;
			/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
			isSprtSignificant?: boolean | null;
			/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
			sprtStatsigness?: string | null;
			absoluteToplineImpact?: number | null;
			absoluteToplineImpactDelta?: number | null;
			relativeToplineImpact?: number | null;
			relativeToplineImpactDelta?: number | null;
			projectedAbsoluteToplineImpact?: number | null;
			projectedAbsoluteToplineImpactDelta?: number | null;
			projectedRelativeToplineImpact?: number | null;
			projectedRelativeToplineImpactDelta?: number | null;
		}> | null;
		secondaryMetrics?: Array<{
			metricID?: string | null;
			metricName?: string | null;
			/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
			directionality?: string | null;
			/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
			error?: string | null;
			/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
			warnings?: Array<string> | null;
			absoluteChange?: number | null;
			/** Absolute confidence interval delta */
			confidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			confidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentChange?: number | null;
			sequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			sequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentSequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentSequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			testMean?: number | null;
			controlMean?: number | null;
			testStd?: number | null;
			controlStd?: number | null;
			testUnits?: number | null;
			controlUnits?: number | null;
			pValue?: number | null;
			sequentialTestingPValue?: number | null;
			adjustedAlpha?: number | null;
			reversePower?: number | null;
			/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
			percentCredibleInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
			expectedLoss?: number | null;
			/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
			chanceToBeat?: number | null;
			/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
			sequentialTestingLikelihoodRatio?: number | null;
			/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
			sequentialTestingLogLikelihoodRatio?: number | null;
			/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtUpperLimit?: number | null;
			/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLogLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtLogUpperLimit?: number | null;
			/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
			sprtDecision?: string | null;
			/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
			isSprtSignificant?: boolean | null;
			/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
			sprtStatsigness?: string | null;
			absoluteToplineImpact?: number | null;
			absoluteToplineImpactDelta?: number | null;
			relativeToplineImpact?: number | null;
			relativeToplineImpactDelta?: number | null;
			projectedAbsoluteToplineImpact?: number | null;
			projectedAbsoluteToplineImpactDelta?: number | null;
			projectedRelativeToplineImpact?: number | null;
			projectedRelativeToplineImpactDelta?: number | null;
		}> | null;
		otherMetrics?: Array<{
			metricID?: string | null;
			metricName?: string | null;
			/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
			directionality?: string | null;
			/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
			error?: string | null;
			/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
			warnings?: Array<string> | null;
			absoluteChange?: number | null;
			/** Absolute confidence interval delta */
			confidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			confidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentChange?: number | null;
			sequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			sequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentSequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentSequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			testMean?: number | null;
			controlMean?: number | null;
			testStd?: number | null;
			controlStd?: number | null;
			testUnits?: number | null;
			controlUnits?: number | null;
			pValue?: number | null;
			sequentialTestingPValue?: number | null;
			adjustedAlpha?: number | null;
			reversePower?: number | null;
			/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
			percentCredibleInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
			expectedLoss?: number | null;
			/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
			chanceToBeat?: number | null;
			/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
			sequentialTestingLikelihoodRatio?: number | null;
			/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
			sequentialTestingLogLikelihoodRatio?: number | null;
			/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtUpperLimit?: number | null;
			/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLogLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtLogUpperLimit?: number | null;
			/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
			sprtDecision?: string | null;
			/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
			isSprtSignificant?: boolean | null;
			/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
			sprtStatsigness?: string | null;
			absoluteToplineImpact?: number | null;
			absoluteToplineImpactDelta?: number | null;
			relativeToplineImpact?: number | null;
			relativeToplineImpactDelta?: number | null;
			projectedAbsoluteToplineImpact?: number | null;
			projectedAbsoluteToplineImpactDelta?: number | null;
			projectedRelativeToplineImpact?: number | null;
			projectedRelativeToplineImpactDelta?: number | null;
		}> | null;
		/** Group compared with `controlGroupID`. */
		testGroupID?: string | null;
	}> | null;
};

export type StatsigExperimentChecksDiagnosticsDto = {
	experimentName?: string | null;
	type?: string | null;
	unit_id_type?: string | null;
	/** Whether the final data point covers a still-filling day. False when the last day is complete, and always false for analysis-only experiments, whose counts come from a daily warehouse export. */
	is_realtime?: boolean | null;
	/** Start date in YYYY-MM-DD format */
	startDate?: string | null;
	/** End date in YYYY-MM-DD format */
	endDate?: string | null;
	data?: Array<{
		/** Date in YYYY-MM-DD format */
		date?: string | null;
		results?: Array<{
			group_name?: string | null;
			group_id?: string | null;
			count?: number | null;
		}> | null;
	}> | null;
};

export type StatsigExperimentContextResponseDto = {
	/** The experiment ID */
	experimentID?: string | null;
	/** AI-ready experiment context */
	context?: string | null;
};

export type StatsigExperimentMetricBackfillsResponseDto = {
	/** Recorded metric backfills for this experiment that you can access. */
	activeMetricBackfills?: Array<{
		/** Metric identifier. */
		metricName?: string | null;
		/** Metric type. */
		metricType?: string | null;
		/** Status reported by the metric backfill job. */
		status?: string | null;
	}> | null;
	/** Accessible metrics requiring a backfill. Empty when metric-backfill requirements are disabled. */
	metricBackfillRequirements?: Array<{
		/** Metric identifier. */
		metricName?: string | null;
		/** Metric type. */
		metricType?: string | null;
	}> | null;
};

export type StatsigExperimentOverridesDto = {
	/** Array of experiment overrides, each specifying type, ID, and group ID. */
	overrides?: Array<{
		type?: string | null;
		/** The id of the segment or gate */
		id?: string | null;
		/** The experiment group which user will be forced into */
		groupID?: string | null;
		/** Optional environment designation (e.g., production, staging) for the experiment. */
		environment?: string | null;
	}> | null;
	/** Array of user ID overrides, specifying which users to force into experiment groups. */
	userIDOverrides?: Array<{
		/** The experiment group the user will be forced into. */
		groupID?: string | null;
		/** Array of user IDs to be assigned to the specified experiment group. */
		ids?: Array<string> | null;
		/** Optional environment designation (e.g., production, staging) for the experiment. */
		environment?: string | null;
		/** Optional type of unit for the experiment, defining the scope of the override. */
		unitType?: string | null;
	}> | null;
};

export type StatsigExperimentPulseMetricResultDto = {
	ds?: string | null;
	dimensionResults?: Array<{
		dimension?: string | null;
		dimension_value?: string | null;
		metric?: {
			metricID?: string | null;
			metricName?: string | null;
			/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
			directionality?: string | null;
			/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
			error?: string | null;
			/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
			warnings?: Array<string> | null;
			absoluteChange?: number | null;
			/** Absolute confidence interval delta */
			confidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			confidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentChange?: number | null;
			sequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			sequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			percentSequentialTestingConfidenceIntervalDelta?: number | null;
			/** Confidence interval bounds */
			percentSequentialTestingConfidenceInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			testMean?: number | null;
			controlMean?: number | null;
			testStd?: number | null;
			controlStd?: number | null;
			testUnits?: number | null;
			controlUnits?: number | null;
			pValue?: number | null;
			sequentialTestingPValue?: number | null;
			adjustedAlpha?: number | null;
			reversePower?: number | null;
			/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
			percentCredibleInterval?: {
				lower?: number | null;
				upper?: number | null;
			} | null;
			/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
			expectedLoss?: number | null;
			/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
			chanceToBeat?: number | null;
			/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
			sequentialTestingLikelihoodRatio?: number | null;
			/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
			sequentialTestingLogLikelihoodRatio?: number | null;
			/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtUpperLimit?: number | null;
			/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
			sprtLogLowerLimit?: number | null;
			/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
			sprtLogUpperLimit?: number | null;
			/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
			sprtDecision?: string | null;
			/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
			isSprtSignificant?: boolean | null;
			/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
			sprtStatsigness?: string | null;
			absoluteToplineImpact?: number | null;
			absoluteToplineImpactDelta?: number | null;
			relativeToplineImpact?: number | null;
			relativeToplineImpactDelta?: number | null;
			projectedAbsoluteToplineImpact?: number | null;
			projectedAbsoluteToplineImpactDelta?: number | null;
			projectedRelativeToplineImpact?: number | null;
			projectedRelativeToplineImpactDelta?: number | null;
		} | null;
	}> | null;
};

export type StatsigExperimentPulseResultsDto = {
	ds?: string | null;
	primaryMetrics?: Array<{
		metricID?: string | null;
		metricName?: string | null;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: string | null;
		/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
		error?: string | null;
		/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
		warnings?: Array<string> | null;
		absoluteChange?: number | null;
		/** Absolute confidence interval delta */
		confidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		confidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentChange?: number | null;
		sequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		sequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentSequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentSequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		testMean?: number | null;
		controlMean?: number | null;
		testStd?: number | null;
		controlStd?: number | null;
		testUnits?: number | null;
		controlUnits?: number | null;
		pValue?: number | null;
		sequentialTestingPValue?: number | null;
		adjustedAlpha?: number | null;
		reversePower?: number | null;
		/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
		percentCredibleInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
		expectedLoss?: number | null;
		/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
		chanceToBeat?: number | null;
		/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
		sequentialTestingLikelihoodRatio?: number | null;
		/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
		sequentialTestingLogLikelihoodRatio?: number | null;
		/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtUpperLimit?: number | null;
		/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLogLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtLogUpperLimit?: number | null;
		/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
		sprtDecision?: string | null;
		/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
		isSprtSignificant?: boolean | null;
		/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
		sprtStatsigness?: string | null;
		absoluteToplineImpact?: number | null;
		absoluteToplineImpactDelta?: number | null;
		relativeToplineImpact?: number | null;
		relativeToplineImpactDelta?: number | null;
		projectedAbsoluteToplineImpact?: number | null;
		projectedAbsoluteToplineImpactDelta?: number | null;
		projectedRelativeToplineImpact?: number | null;
		projectedRelativeToplineImpactDelta?: number | null;
	}> | null;
	secondaryMetrics?: Array<{
		metricID?: string | null;
		metricName?: string | null;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: string | null;
		/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
		error?: string | null;
		/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
		warnings?: Array<string> | null;
		absoluteChange?: number | null;
		/** Absolute confidence interval delta */
		confidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		confidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentChange?: number | null;
		sequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		sequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentSequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentSequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		testMean?: number | null;
		controlMean?: number | null;
		testStd?: number | null;
		controlStd?: number | null;
		testUnits?: number | null;
		controlUnits?: number | null;
		pValue?: number | null;
		sequentialTestingPValue?: number | null;
		adjustedAlpha?: number | null;
		reversePower?: number | null;
		/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
		percentCredibleInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
		expectedLoss?: number | null;
		/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
		chanceToBeat?: number | null;
		/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
		sequentialTestingLikelihoodRatio?: number | null;
		/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
		sequentialTestingLogLikelihoodRatio?: number | null;
		/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtUpperLimit?: number | null;
		/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLogLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtLogUpperLimit?: number | null;
		/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
		sprtDecision?: string | null;
		/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
		isSprtSignificant?: boolean | null;
		/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
		sprtStatsigness?: string | null;
		absoluteToplineImpact?: number | null;
		absoluteToplineImpactDelta?: number | null;
		relativeToplineImpact?: number | null;
		relativeToplineImpactDelta?: number | null;
		projectedAbsoluteToplineImpact?: number | null;
		projectedAbsoluteToplineImpactDelta?: number | null;
		projectedRelativeToplineImpact?: number | null;
		projectedRelativeToplineImpactDelta?: number | null;
	}> | null;
	otherMetrics?: Array<{
		metricID?: string | null;
		metricName?: string | null;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: string | null;
		/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
		error?: string | null;
		/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
		warnings?: Array<string> | null;
		absoluteChange?: number | null;
		/** Absolute confidence interval delta */
		confidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		confidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentChange?: number | null;
		sequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		sequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentSequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentSequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		testMean?: number | null;
		controlMean?: number | null;
		testStd?: number | null;
		controlStd?: number | null;
		testUnits?: number | null;
		controlUnits?: number | null;
		pValue?: number | null;
		sequentialTestingPValue?: number | null;
		adjustedAlpha?: number | null;
		reversePower?: number | null;
		/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
		percentCredibleInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
		expectedLoss?: number | null;
		/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
		chanceToBeat?: number | null;
		/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
		sequentialTestingLikelihoodRatio?: number | null;
		/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
		sequentialTestingLogLikelihoodRatio?: number | null;
		/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtUpperLimit?: number | null;
		/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLogLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtLogUpperLimit?: number | null;
		/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
		sprtDecision?: string | null;
		/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
		isSprtSignificant?: boolean | null;
		/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
		sprtStatsigness?: string | null;
		absoluteToplineImpact?: number | null;
		absoluteToplineImpactDelta?: number | null;
		relativeToplineImpact?: number | null;
		relativeToplineImpactDelta?: number | null;
		projectedAbsoluteToplineImpact?: number | null;
		projectedAbsoluteToplineImpactDelta?: number | null;
		projectedRelativeToplineImpact?: number | null;
		projectedRelativeToplineImpactDelta?: number | null;
	}> | null;
};

export type StatsigExperimentReviewEnvelopeDto = {
	/** Unique ID of the review. */
	review_id?: string | null;
	/** Lifecycle status of the review. */
	status?: string | null;
	/** Kind of change the review proposes. */
	type?: string | null;
	/** The user who created the review. */
	author?: {
		id?: string | null;
		email?: string | null;
	} | null;
	/** Requested reviewers (users and groups). */
	reviewers?: Array<{
		id?: string | null;
		kind?: string | null;
	}> | null;
	/** Human-readable description of the proposed change. */
	description?: string | null;
	/** ISO-8601 timestamp of when the review was created. */
	created_at?: string | null;
	/** The proposed change this review would apply, as `{ current, proposed }` over exactly the fields committing the review would write. `current` is the live value read at request time; where commit treats an unset argument as "leave unchanged", `proposed` repeats the live value rather than a… */
	content?: {
		/** Same value as the envelope `type`, repeated for self-containment. */
		type?: string | null;
		/** The entity's live value at read time, for each field this review type updates. Matches the Console's "Original Version (Before)" column for pending reviews. This is NOT status-dependent: for a committed or rejected review it is still the live entity as it stands now, which for a committed review… */
		current?: Record<string, StatsigJsonValue> | null;
		/** The value this review proposes — what commit will apply. Carries exactly the same keys as `current`. Array-valued fields carry the full array on both sides, never only the changed elements. */
		proposed?: Record<string, StatsigJsonValue> | null;
		/** Present ONLY when the change could not be read back, in which case `current` and `proposed` are both empty objects and carry no meaning. This exists so that "this review type has nothing to propose" (`content: null`) is never confused with "we could not tell you what this review would do".… */
		unavailable_reason?: string | null;
	} | null;
};

export type StatsigExperimentSummaryChartsDto = {
	experimentID?: string | null;
	sections?: Array<{
		sectionLabel?: string | null;
		charts?: Array<{
			chartSource?: string | null;
			message?: string | null;
			control?: string | null;
			test?: string | null;
			display?: string | null;
			cuped?: boolean | null;
			sequentialTesting?: boolean | null;
			metrics?: Array<{
				metricID?: string | null;
				metricName?: string | null;
				/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
				directionality?: string | null;
				/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
				error?: string | null;
				/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
				warnings?: Array<string> | null;
				absoluteChange?: number | null;
				/** Absolute confidence interval delta */
				confidenceIntervalDelta?: number | null;
				/** Confidence interval bounds */
				confidenceInterval?: {
					lower?: number | null;
					upper?: number | null;
				} | null;
				percentChange?: number | null;
				sequentialTestingConfidenceIntervalDelta?: number | null;
				/** Confidence interval bounds */
				sequentialTestingConfidenceInterval?: {
					lower?: number | null;
					upper?: number | null;
				} | null;
				percentConfidenceIntervalDelta?: number | null;
				/** Confidence interval bounds */
				percentConfidenceInterval?: {
					lower?: number | null;
					upper?: number | null;
				} | null;
				percentSequentialTestingConfidenceIntervalDelta?: number | null;
				/** Confidence interval bounds */
				percentSequentialTestingConfidenceInterval?: {
					lower?: number | null;
					upper?: number | null;
				} | null;
				testMean?: number | null;
				controlMean?: number | null;
				testStd?: number | null;
				controlStd?: number | null;
				testUnits?: number | null;
				controlUnits?: number | null;
				pValue?: number | null;
				sequentialTestingPValue?: number | null;
				adjustedAlpha?: number | null;
				reversePower?: number | null;
				/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
				percentCredibleInterval?: {
					lower?: number | null;
					upper?: number | null;
				} | null;
				/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
				expectedLoss?: number | null;
				/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
				chanceToBeat?: number | null;
				/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
				sequentialTestingLikelihoodRatio?: number | null;
				/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
				sequentialTestingLogLikelihoodRatio?: number | null;
				/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
				sprtLowerLimit?: number | null;
				/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
				sprtUpperLimit?: number | null;
				/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
				sprtLogLowerLimit?: number | null;
				/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
				sprtLogUpperLimit?: number | null;
				/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
				sprtDecision?: string | null;
				/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
				isSprtSignificant?: boolean | null;
				/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
				sprtStatsigness?: string | null;
				absoluteToplineImpact?: number | null;
				absoluteToplineImpactDelta?: number | null;
				relativeToplineImpact?: number | null;
				relativeToplineImpactDelta?: number | null;
				projectedAbsoluteToplineImpact?: number | null;
				projectedAbsoluteToplineImpactDelta?: number | null;
				projectedRelativeToplineImpact?: number | null;
				projectedRelativeToplineImpactDelta?: number | null;
				dimensionBreakdown?: Array<{
					metricID?: string | null;
					metricName?: string | null;
					/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
					directionality?: string | null;
					/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
					error?: string | null;
					/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
					warnings?: Array<string> | null;
					absoluteChange?: number | null;
					/** Absolute confidence interval delta */
					confidenceIntervalDelta?: number | null;
					/** Confidence interval bounds */
					confidenceInterval?: {
						lower?: number | null;
						upper?: number | null;
					} | null;
					percentChange?: number | null;
					sequentialTestingConfidenceIntervalDelta?: number | null;
					/** Confidence interval bounds */
					sequentialTestingConfidenceInterval?: {
						lower?: number | null;
						upper?: number | null;
					} | null;
					percentConfidenceIntervalDelta?: number | null;
					/** Confidence interval bounds */
					percentConfidenceInterval?: {
						lower?: number | null;
						upper?: number | null;
					} | null;
					percentSequentialTestingConfidenceIntervalDelta?: number | null;
					/** Confidence interval bounds */
					percentSequentialTestingConfidenceInterval?: {
						lower?: number | null;
						upper?: number | null;
					} | null;
					testMean?: number | null;
					controlMean?: number | null;
					testStd?: number | null;
					controlStd?: number | null;
					testUnits?: number | null;
					controlUnits?: number | null;
					pValue?: number | null;
					sequentialTestingPValue?: number | null;
					adjustedAlpha?: number | null;
					reversePower?: number | null;
					/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
					percentCredibleInterval?: {
						lower?: number | null;
						upper?: number | null;
					} | null;
					/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
					expectedLoss?: number | null;
					/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
					chanceToBeat?: number | null;
					/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
					sequentialTestingLikelihoodRatio?: number | null;
					/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
					sequentialTestingLogLikelihoodRatio?: number | null;
					/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
					sprtLowerLimit?: number | null;
					/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
					sprtUpperLimit?: number | null;
					/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
					sprtLogLowerLimit?: number | null;
					/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
					sprtLogUpperLimit?: number | null;
					/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
					sprtDecision?: string | null;
					/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
					isSprtSignificant?: boolean | null;
					/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
					sprtStatsigness?: string | null;
					absoluteToplineImpact?: number | null;
					absoluteToplineImpactDelta?: number | null;
					relativeToplineImpact?: number | null;
					relativeToplineImpactDelta?: number | null;
					projectedAbsoluteToplineImpact?: number | null;
					projectedAbsoluteToplineImpactDelta?: number | null;
					projectedRelativeToplineImpact?: number | null;
					projectedRelativeToplineImpactDelta?: number | null;
					dimensionKey?: string | null;
					dimensionType?: string | null;
					dimensionValue?: string | null;
				}> | null;
			}> | null;
		}> | null;
	}> | null;
};

export type StatsigExportStatusRowDto = {
	/** Export date stamp (YYYY-MM-DD, UTC). */
	date?: string | null;
	dataset?: string | null;
	destination?: {
		/** Warehouse family derived from the stored integration type (athena-echidna → athena, s3-export → s3). */
		type?: string | null;
	} | null;
	status?: string | null;
	/** Raw pipeline status (ROWS_INSERTED, ERROR, EXPORT_ERROR, …). */
	status_code?: string | null;
	rows_exported?: number | null;
	/** Customer-safe sentence from ExportJobStatusNotificationHandler. Never includes rawMessage. */
	message?: string | null;
	reported_at?: string | null;
};

export type StatsigExposureCountDto = {
	/** ids of gates to query (max 25) */
	gates?: Array<{
		id?: string | null;
		pastDay?: number | null;
		past7Days?: number | null;
	}> | null;
	/** ids of experiments to query (max 25) */
	experiments?: Array<{
		id?: string | null;
		pastDay?: number | null;
		past7Days?: number | null;
	}> | null;
	/** ids of dynamic configs to query (max 25) */
	dynamicConfigs?: Array<{
		id?: string | null;
		pastDay?: number | null;
		past7Days?: number | null;
	}> | null;
};

export type StatsigExternalExperimentDto = {
	reviewSettings?: {
		requiredReview?: boolean | null;
		allowedReviewers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
		}> | null;
	} | null;
	activeReview?: {
		reviewID?: string | null;
		reviewStatus?: string | null;
		description?: string | null;
	} | null;
	/** ID */
	id?: string | null;
	/** The display name of the experiment */
	name?: string | null;
	idType?: string | null;
	/** A helpful summary of what this experiment does */
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** The Statsig ID of the creator of this experiment */
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	/** The email of the creator of this experiment */
	creatorEmail?: string | null;
	tags?: Array<string> | null;
	/** Target apps assigned to this experiment */
	targetApps?: (string | Array<string>) | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** The team name associated with the experiment, Enterprise only. */
	team?: string | null;
	/** The team ID associated with the experiment, Enterprise only. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	/** Filters Warehouse Native experiment exposures by a qualifying event source and criteria. Omit to preserve the association on update. Send `null` to clear it. Reads return `null` when no association is set. */
	qualifyingEvent?: {
		/** The source `id` returned by the qualifying-event endpoints for this project. */
		qualifyingEventID?: string | null;
		/** Criteria applied to the qualifying event source. Use an empty array to include all events. */
		filters?: Array<{
			/** The event field category to filter. */
			type?: string | null;
			/** The column or field to filter. Required unless `condition` is `sql_filter`. */
			key?: string | null;
			/** The comparison to apply to the field. */
			condition?: string | null;
			/** The values to compare, or the SQL expression for `sql_filter`. */
			values?: Array<string> | null;
			/** An optional identifier for this criterion. */
			id?: string | null;
			/** Whether null field values satisfy the criterion. */
			null_vacuous_override?: boolean | null;
		}> | null;
		/** Restricts qualifying events to this window after exposure. */
		withinTime?: {
			/** The unit for the time window. */
			units?: string | null;
			/** The length of the time window after exposure. */
			value?: number | null;
		} | null;
		/** Excludes users who match the qualifying event. */
		isExclusion?: boolean | null;
		/** Uses the qualifying event timestamp as the exposure timestamp. */
		useQualifyingEventTimestamp?: boolean | null;
	} | null;
	/** The secondary ID type for the experiment used in WHN for ID resolution */
	secondaryIDType?: string | null;
	/** The identifier mapping mode for the experiment used in WHN for ID resolution */
	identifierMappingMode?: string | null;
	/** The identity resolution entity property source for the experiment used in WHN for ID resolution */
	identityResolutionSource?: string | null;
	/** A statement that will be tested by this experiment */
	hypothesis?: string | null;
	/** Links to relevant documentation or resources */
	links?: Array<{
		/** The URL of the link */
		url?: string | null;
		/** The title of the link */
		title?: string | null;
	}> | null;
	externalEvents?: Array<{
		name?: string | null;
		timestamp?: number | null;
	}> | null;
	/** The test groups for your experiment */
	groups?: Array<{
		name?: string | null;
		id?: string | null;
		size?: number | null;
		/** A map of parameter name to the value this group serves. Sidecar (Visual Editor) experiments also return `sidecarURLFilters`, `sidecarDisableAutoRun`, `sidecarPrerunScript`, and `sidecarExperimentName` here, copied from the experiment itself on read. Sending them here does nothing; set them as… */
		parameterValues?: Record<string, StatsigJsonValue> | null;
		disabled?: boolean | null;
		description?: string | null;
		foreignGroupID?: string | null;
		/** Marks this experiment group as highlighted in analysis views. Highlighted groups are prioritized (shown first) and can be used to filter. */
		highlighted?: boolean | null;
		/** Whether this group is the experiment's control. Derived from the experiment's `controlGroupID`, so it is always consistent with the `controlGroupID` returned alongside it. Read-only: to change the control group, set `controlGroupID` on the experiment. */
		isControl?: boolean | null;
		/** Whether this group is the one that was shipped. Derived from the experiment's `launchedGroupID`, so it is always consistent with the `launchedGroupID` returned alongside it. Read-only. */
		shipped?: boolean | null;
		/** Names of images attached to this group. */
		images?: Array<string> | null;
		/** Whether `foreignGroupID` has been verified against the external system. Read-only. */
		foreignGroupIDVerified?: boolean | null;
	}> | null;
	/** Optional control group ID */
	controlGroupID?: string | null;
	/** Percent of layer allocated to this experiment */
	allocation?: number | null;
	userBuckets?: Array<number> | null;
	/** Primary metric tags for the experiment */
	primaryMetricTags?: Array<string> | null;
	/** Secondary metric tags for the experiment */
	secondaryMetricTags?: Array<string> | null;
	primaryMetrics?: Array<{
		/** The metric name. */
		name?: string | null;
		/** The metric type. */
		type?: string | null;
		/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
		direction?: string | null;
		/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
		hypothesizedValue?: number | null;
	}> | null;
	secondaryMetrics?: Array<{
		/** The metric name. */
		name?: string | null;
		/** The metric type. */
		type?: string | null;
		/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
		direction?: string | null;
		/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
		hypothesizedValue?: number | null;
	}> | null;
	/** Additional metrics you want to investigate or learn from. The usual corrections applied to Primary and Secondary metrics are not applied to these. */
	otherMetrics?: Array<{
		/** The metric name. */
		name?: string | null;
		/** The metric type. */
		type?: string | null;
		/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
		direction?: string | null;
		/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
		hypothesizedValue?: number | null;
	}> | null;
	/** Expected length of the experiment in days. Create and update accept `duration` or `targetExposures`, not both. On update, sending `duration` clears a stored `targetExposures`. Omit the field to keep the stored value. `null` is not accepted. */
	duration?: number | null;
	/** Exposure count that ends the experiment. On update, sending `targetExposures` clears a stored `duration`. Omit the field to keep the stored value. `null` is not accepted. */
	targetExposures?: number | null;
	/** Restrict your experiment to users passing the selected feature gate */
	targetingGateID?: string | null;
	/** Apply sequential testing? */
	sequentialTesting?: boolean | null;
	/** Is Bonferroni correction applied per variant? */
	bonferroniCorrection?: boolean | null;
	/** Is Bonferroni correction applied per metric? */
	bonferroniCorrectionPerMetric?: boolean | null;
	/** Is Benjamini-Hochberg procedure applied per variant? */
	benjaminiHochbergPerVariant?: boolean | null;
	/** Is Benjamini-Hochberg procedure applied per metric? */
	benjaminiHochbergPerMetric?: boolean | null;
	/** Is Benjamini-Hochberg procedure applied for primary metrics only? */
	benjaminiPrimaryMetricsOnly?: boolean | null;
	/** Default error margin used for results */
	defaultConfidenceInterval?: string | null;
	/** Default rollup window in days for experiment results. Use -1 for cumulative. Only -1, 1, and 7 allowed for cloud experiments. */
	defaultRollupWindow?: number | null;
	/** Default chance-to-beat threshold used for Bayesian results. */
	defaultChanceToBeatThreshold?: number | null;
	/** Bayesian prior settings by metric. */
	bayesianPriors?: Array<{
		metric?: {
			name?: string | null;
			type?: string | null;
		} | null;
		priorMean?: number | null;
		priorStdDev?: number | null;
	}> | null;
	/** Up to 10 manually set quality scores for an experiment. The scores and weights will be added to the existing weights and scores, and then weights will be renormalized to 100. This can be set via the Statsig Console API. If targeting a default check, the weight of the check will be updated, but… */
	manualQualityScores?: Array<{
		criteriaName?: string | null;
		status?: string | null;
		criteriaDescription?: string | null;
		score?: number | null;
		weight?: number | null;
	}> | null;
	/** The current status of the experiment */
	status?: string | null;
	/** ID of the launched group, null otherwise */
	launchedGroupID?: string | null;
	assignmentSourceName?: string | null;
	/** Name of the source experiment for assignment */
	assignmentSourceExperimentName?: string | null;
	isAnalysisOnly?: boolean | null;
	/** Warehouse Native Only - Allocation duration in days */
	allocationDuration?: number | null;
	/** Warehouse Native Only - Cohorted analysis duration in days */
	cohortedAnalysisDuration?: number | null;
	/** Warehouse Native Only - Allow cohort metrics to mature after experiment end */
	cohortedMetricsMatureAfterEnd?: boolean | null;
	/** Warehouse Native Only - Whether to filter to units whose experiment cohort analysis duration is complete, if cohortedAnalysisDuration exists */
	cohortWaitUntilEndToInclude?: boolean | null;
	/** Fixed analysis duration in days */
	fixedAnalysisDuration?: number | null;
	/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
	scheduledReloadHour?: number | null;
	/** Scheduled reload type. */
	scheduledReloadType?: string | null;
	/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
	scheduledReloadDays?: Array<number> | null;
	/** Run scheduled reloads in Turbo mode. */
	turboMode?: boolean | null;
	/** Warehouse Native only - whether to automatically run topline and projected launch impact calculations when reloading experiments. */
	autoLoadToplineImpact?: boolean | null;
	analysisEndTime?: string | null;
	/** Array of criteria for filtering assignment sources. */
	assignmentSourceFilters?: Array<{
		/** Column to filter on. */
		column?: string | null;
		condition?: string | null;
		/** Optional array of values for the criterion to match against. */
		values?: Array<string> | null;
	}> | null;
	analyticsType?: string | null;
	defaultSPRTPowerParam?: number | null;
	defaultSPRTMDE?: number | null;
	sprtBaselineMode?: string | null;
	sprtMDESettings?: Array<{
		metricKey?: string | null;
		groupSettings?: Array<{
			groupKey?: string | null;
			mde?: number | null;
			mean?: number | null;
			stdDev?: number | null;
		}> | null;
	}> | null;
	/** Whether this is a Statsig Sidecar experiment. `sidecarEditorURL`, `sidecarURLFilters`, `sidecarDisableAutoRun`, and `sidecarPrerunScript` are saved only when this is `true`. */
	isSidecar?: boolean | null;
	/** Sidecar (Visual Editor) only: the URL of the page being modified. The Visual Editor cannot open without it, and it must be an `http` or `https` URL. */
	sidecarEditorURL?: string | null;
	/** Sidecar (Visual Editor) only: filters on the current URL used to determine whether the experiment should be applied. Each entry looks like `{ "type": "contains", "value": "/pricing" }`, where `type` is `contains`, `equals`, `regex`, or `path`. Put `type` inside each filter object, not alongside… */
	sidecarURLFilters?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
	/** Sidecar (Visual Editor) only: whether to disable auto-running the experiment on page load. By default the experiment auto runs. */
	sidecarDisableAutoRun?: boolean | null;
	/** Sidecar (Visual Editor) only: a script to run before the experiment starts. Send `null` to clear it. */
	sidecarPrerunScript?: string | null;
	decisionReason?: string | null;
	/** User dimensions that will be computed for every metric in WHN */
	preComputedUserDimensions?: Array<{
		propertySource?: string | null;
		name?: string | null;
	}> | null;
	/** CURE Covariates to use in this experiment */
	cureCovariates?: Array<{
		name?: string | null;
		type?: string | null;
	}> | null;
	/** The stratified sampling settings for the experiment */
	stratifiedSampling?: {
		status?: string | null;
		metric?: {
			name?: string | null;
			type?: string | null;
			startDate?: string | null;
			endDate?: string | null;
		} | null;
		entityPropertySource?: {
			propertySourceName?: string | null;
			column?: string | null;
		} | null;
		csv?: {
			original?: string | null;
			identifier?: string | null;
		} | null;
		/** Whether successful stratified sampling is currently used for experiment assignment. */
		useStratifiedSalt?: boolean | null;
		/** Whether stratified sampling was configured to use allocated units directly. */
		useUnits?: boolean | null;
		/** Observed reduction in delta after running stratified sampling. */
		deltaReduction?: number | null;
		/** Observed reduction in spread after running stratified sampling. */
		spreadReduction?: number | null;
	} | null;
	enabledNonProdEnvironments?: Array<string> | null;
	subtype?: string | null;
	externalExperimentName?: string | null;
	/** Saved gradual-rollout phases. Read-only; configure rollout phases in the Console. */
	rolloutPhaseData?: Array<{
		/** Target rollout percentage for this phase. */
		percentage?: number | null;
		/** Scheduled phase time in Unix milliseconds. */
		time?: number | null;
		/** Display label for the phase time. */
		timeString?: string | null;
		/** Whether this phase has completed. */
		isComplete?: boolean | null;
		/** Duration before the next progressive rollout phase can start, in milliseconds. */
		phaseDurationMs?: number | null;
	}> | null;
	/** ID of the group being rolled out. Omitted when no rollout group is saved. */
	rolloutGroupID?: string | null;
	/** Saved rollout percentage for the selected group. */
	rolloutPercentage?: number | null;
	/** Experiment snapshot ID saved before the rollout started. */
	preRolloutSnapshotID?: string | null;
	/** The salt used to bucket units for this experiment. Read-only; needed to reproduce assignment outside Statsig. */
	salt?: string | null;
	/** Epoch millis at which the experiment is scheduled to start, if a start has been scheduled via `POST /experiments/{id}/schedule_start`. */
	scheduledStartTime?: number | null;
	/** Epoch millis at which a pending scheduled stop will run. Omitted when no stop is scheduled. */
	scheduledStopTime?: number | null;
	/** What the pending scheduled stop does: `pause` stops new assignments (Stop New Assignments); `stop` concludes the experiment and defers the decision (Conclude & Defer Decision). Omitted when no stop is scheduled. */
	scheduledStopActionType?: string | null;
	/** Why the experiment was restarted, if it was restarted as new. Null otherwise. */
	restartReason?: string | null;
	/** The originally configured target duration in days, retained when `duration` is later changed. */
	originalTargetDuration?: number | null;
	/** Whether the experiment was automatically disabled (e.g. by an auto-disable rule) rather than stopped by a user. */
	wasAutoDisabled?: boolean | null;
	/** Whether this experiment is a prompt experiment. */
	isPromptExperiment?: boolean | null;
	/** Whether this experiment is a template that other experiments can be created from. */
	isTemplate?: boolean | null;
	/** Saved notification recipients, identified by `type` and `id`. Read-only. */
	subscribers?: Array<{
		type?: string | null;
		id?: string | null;
	}> | null;
	/** Whether units assigned by an override are included in results. Affects how results should be interpreted. */
	allowOverridesInPulse?: boolean | null;
	/** Whether exposures and events recorded while the experiment was paused are excluded from analysis. */
	excludePausedExposuresAndEvents?: boolean | null;
	/** Multiplier applied to reported impact figures for this experiment. */
	defaultImpactMultiplier?: number | null;
	/** The share of α allocated to primary metrics for the Bonferroni-per-metric correction. Matches the `bonferroniPrimaryMetricWeight` query parameter on the pulse endpoints, which previously accepted this value without exposing the experiment’s configured one. */
	bonferroniPrimaryMetricWeight?: number | null;
	/** Default SPRT test-group delta. */
	defaultSPRTTestDelta?: number | null;
	/** Default SPRT control-group delta. */
	defaultSPRTControlDelta?: number | null;
	/** Whether Impact Bank is enabled for this experiment. */
	isImpactBankEnabled?: boolean | null;
	/** The originally configured target exposures, retained when `targetExposures` is later changed. Counterpart to `originalTargetDuration`. */
	originalTargetExposures?: number | null;
	/** Whether a review requirement is set on this experiment itself, as opposed to being inherited from project or team settings. `reviewSettings.requiredReview` reports the effective requirement. */
	reviewsRequiredLocally?: boolean | null;
	/** Whether this is a pre-existing cloud (non-warehouse-native) experiment inside a warehouse-native project. */
	isHistoricalCloudExperiment?: boolean | null;
	/** The originally configured scheduled reload hour, retained when `scheduledReloadHour` is later changed. */
	originalScheduledReloadHour?: number | null;
	layerID?: string | null;
	startTime?: number | null;
	endTime?: number | null;
	decisionTime?: number | null;
	healthChecks?: Array<{
		name?: string | null;
		description?: string | null;
		status?: string | null;
		metadata?: {
			type?: string | null;
			lastPulseLoadTime?: number | null;
			crossoverPercent?: number | null;
			p_value?: number | null;
			assignmentSourceID?: string | null;
			assignmentSourceName?: string | null;
			foreignExperimentID?: string | null;
			deduplication_rate?: number | null;
			deduplication_rates?: Array<{
				group_id?: string | null;
				rate?: number | null;
				group_name?: string | null;
			}> | null;
			primary_id_type?: string | null;
			secondary_id_type?: string | null;
			missingMetrics?: Array<string> | null;
			metrics?: Array<{
				metric_name?: string | null;
				earliest_date?: string | null;
				latest_date?: string | null;
			}> | null;
			lastUpdatedDs?: string | null;
			groups?: Array<{
				groupID?: string | null;
				groupName?: string | null;
				status?: string | null;
				metrics?: Array<{
					metricKey?: string | null;
					metricTitle?: string | null;
					status?: string | null;
				}> | null;
			}> | null;
			groupBucketInfo?: Array<{
				groupID?: string | null;
				averageBucketSize?: number | null;
			}> | null;
		} | null;
		type?: string | null;
	}> | null;
	/** Overall health check status */
	healthCheckStatus?: string | null;
	/** The type of experiment */
	experimentType?: string | null;
	/** Whether the experiment is considered stale (e.g. in progress or decision-made and not modified in 30+ days). */
	isStale?: boolean | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** A raw JSON string of the inline targeting rules */
	inlineTargetingRulesJSON?: string | null;
	/** A formatted array of the inline targeting rules */
	inlineTargetingRules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue> | null;
		/** Read-only: Automated rollout phases that have already completed. */
		completedAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction?: string | null;
			guardrailAlerts?: Array<string> | null;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: (number | null | number) | null;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	}> | null;
	/** The experiment quality score and per-criterion breakdown. */
	qualityScore?: {
		/** The normalized experiment quality score. */
		score?: number | null;
		/** The per-criterion quality score breakdown. */
		breakdown?: Array<{
			/** The quality score criterion name. */
			criterion?: string | null;
			/** The quality score status for the criterion. */
			status?: string | null;
			/** The passing description for the criterion. */
			passingDescription?: string | null;
			/** The normalized score contribution for this criterion. */
			score?: number | null;
			/** The normalized weight for this criterion. */
			weight?: number | null;
		}> | null;
	} | null;
	summarySections?: Array<{
		name?: string | null;
		content?: string | null;
	}> | null;
	/** A permalink to this experiment in the Statsig Console. */
	permalink?: string | null;
	/** Present when the experiment has been shipped with a holdback group via make_decision (i.e. the winning variant is live for most users but a control slice is held back for ongoing measurement). Absent for experiments that have not been shipped, or that were shipped fully without a holdback. */
	shipWithHoldout?: {
		/** Integer percentage of users held back when the experiment was shipped with holdback. Each non-shipped group receives this percentage of traffic and the shipped group receives the remainder. */
		holdoutPercent?: number | null;
		/** ID of the group that was shipped (i.e. the winning variant). */
		shippedGroupID?: string | null;
		/** Name of the group that was shipped. */
		shippedGroupName?: string | null;
		/** Unix timestamp (ms) at which the experiment was shipped with holdback. */
		shippedWithHoldoutTime?: number | null;
		/** Expected duration of the holdback period in days, if specified when shipping. */
		expectedDuration?: number | null;
	} | null;
	/** The power analyses linked to this experiment. Empty when no power analysis is linked. */
	powerAnalyses?: Array<{
		/** The ID of the linked power analysis report. */
		id?: string | null;
		/** The name of the linked power analysis report. */
		name?: string | null;
		/** The status of the linked power analysis report. */
		status?: string | null;
		/** Whether this is the experiment's primary attached power analysis report. */
		isPrimary?: boolean | null;
	}> | null;
	/** Geo test settings (geo ID type, treatment window, model and design parameters, and the final treatment geos). Present only for geo test experiments. Read-only; configured in the console. */
	geotestData?: {
		geoIDType?: string | null;
		treatmentStartDS?: string | null;
		treatmentEndDS?: string | null;
		preTreatmentDuration?: number | null;
		expectedEffectSize?: number | null;
		oneSidedDirection?: string | null;
		alpha?: number | null;
		model?: string | null;
		method?: string | null;
		budgeting?: {
			totalBudget?: number | null;
			incrementalCost?: number | null;
		} | null;
		conformalGridSize?: number | null;
		includeFixedEffects?: boolean | null;
		conformalType?: string | null;
		iidResamples?: number | null;
		domainSet?: Array<string> | null;
		designStartDS?: string | null;
		designEndDS?: string | null;
		groups?: Array<{
			name?: string | null;
			includedInTreatment?: Array<string> | null;
			excludedFromTreatment?: Array<string> | null;
		}> | null;
		treatmentGeoNumMin?: number | null;
		treatmentGeoNumMax?: number | null;
		rollingLookbackWindows?: number | null;
		includeCorrelations?: boolean | null;
		dynamicTimeWarping?: number | null;
		controlShareBounds?: {
			lowerBound?: number | null;
			upperBound?: number | null;
		} | null;
		finalGroups?: Array<{
			name?: string | null;
			geos?: Array<string> | null;
		}> | null;
	} | null;
	/** Geo test design sets generated for this experiment. Present only for geo test experiments. */
	geotestDesignSets?: Array<{
		id?: string | null;
		name?: string | null;
		state?: string | null;
		creatorName?: string | null;
		/** Unix timestamp (ms) at which the design set was created. */
		createdTime?: number | null;
		/** The geo test settings this design set was run with, including its `designStartDS`/`designEndDS` window. */
		parameters?: {
			geoIDType?: string | null;
			treatmentStartDS?: string | null;
			treatmentEndDS?: string | null;
			preTreatmentDuration?: number | null;
			expectedEffectSize?: number | null;
			oneSidedDirection?: string | null;
			alpha?: number | null;
			model?: string | null;
			method?: string | null;
			budgeting?: {
				totalBudget?: number | null;
				incrementalCost?: number | null;
			} | null;
			conformalGridSize?: number | null;
			includeFixedEffects?: boolean | null;
			conformalType?: string | null;
			iidResamples?: number | null;
			domainSet?: Array<string> | null;
			designStartDS?: string | null;
			designEndDS?: string | null;
			groups?: Array<{
				name?: string | null;
				includedInTreatment?: Array<string> | null;
				excludedFromTreatment?: Array<string> | null;
			}> | null;
			treatmentGeoNumMin?: number | null;
			treatmentGeoNumMax?: number | null;
			rollingLookbackWindows?: number | null;
			includeCorrelations?: boolean | null;
			dynamicTimeWarping?: number | null;
			controlShareBounds?: {
				lowerBound?: number | null;
				upperBound?: number | null;
			} | null;
			finalGroups?: Array<{
				name?: string | null;
				geos?: Array<string> | null;
			}> | null;
		} | null;
		/** Candidate treatment/control geo splits produced by the design run. Empty while the run is loading or if it failed. */
		designOptions?: Array<{
			power?: number | null;
			cost?: number | null;
			percentPerGroup?: Array<number> | null;
			geosInGroup?: Array<Array<string>> | null;
			unusedGeos?: Array<string> | null;
			duration?: number | null;
			effect_size?: number | null;
			avg_scaled_l2_imbalance?: number | null;
			avg_att?: number | null;
			average_mde?: number | null;
			abs_lift_in_zero?: number | null;
			proportion_total_Y?: number | null;
			holdout?: number | null;
			rank?: number | null;
			correlation?: number | null;
		}> | null;
	}> | null;
	/** Grid search settings: the parameters being searched, excluded combinations, and the group bucket and drop mappings. Present only for grid search experiments. Read-only; configured in the console. */
	gridSearchData?: {
		desiredTargetGroups?: number | null;
		parameters?: Array<{
			name?: string | null;
			type?: string | null;
			baseline?: string | null;
			values?: Array<string> | null;
		}> | null;
		exclusions?: Array<{ [key: string]: string }> | null;
		bucketMapping?: { [key: string]: Array<number> } | null;
		dropMapping?: {
			[key: string]: {
				drop_time?: number | null;
				drop_ds?: string | null;
			};
		} | null;
	} | null;
};

export type StatsigExternalGateDto = {
	/** ID */
	id?: string | null;
	/** The gate display name */
	name?: string | null;
	idType?: string | null;
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	creatorEmail?: string | null;
	tags?: Array<string> | null;
	targetApps?: (string | Array<string>) | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	team?: string | null;
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	checksPerHour?: number | null;
	status?: string | null;
	type?: string | null;
	typeReason?: string | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	isTemplate?: boolean | null;
	/** Whether this gate stores 0/100 exposures for monitoring/analysis. */
	store0100Exposures?: boolean | null;
	/** A permalink to this gate in the Statsig Console. */
	permalink?: string | null;
	/** Timestamp (ms) of the most recent archive event when the gate is currently archived; null otherwise. May be null for gates archived before audit logging existed. */
	archivedAt?: number | null;
	/** ID of the user who archived this gate, when known and the gate is currently archived; null otherwise (e.g. automated archives have no user). */
	archivedByID?: string | null;
	/** Name of the user who archived this gate, when known and the gate is currently archived; null otherwise. */
	archivedByName?: string | null;
	/** Email of the user who archived this gate, when known and the gate is currently archived; null otherwise. */
	archivedByEmail?: string | null;
	/** Free-text reason supplied when the gate was most recently archived; null when the gate is not currently archived or no reason was given. */
	archiveReason?: string | null;
	isEnabled?: boolean | null;
	rules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue> | null;
		/** Read-only: Automated rollout phases that have already completed. */
		completedAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number | null;
			passPercent?: number | null;
			phaseDurationMs?: number | null;
		}> | null;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction?: string | null;
			guardrailAlerts?: Array<string> | null;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: (number | null | number) | null;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	}> | null;
	measureMetricLifts?: boolean | null;
	monitoringMetrics?: Array<{
		name?: string | null;
		type?: string | null;
	}> | null;
	reviewSettings?: {
		requiredReview?: boolean | null;
		allowedReviewers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
		}> | null;
	} | null;
	releasePipelineID?: string | null;
	/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
	scheduledReloadHour?: number | null;
	/** Scheduled reload type. */
	scheduledReloadType?: string | null;
	/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
	scheduledReloadDays?: Array<number> | null;
	/** Run scheduled reloads in Turbo mode. */
	turboMode?: boolean | null;
	activeReview?: {
		reviewID?: string | null;
		reviewStatus?: string | null;
		description?: string | null;
	} | null;
};

export type StatsigExternalMetricDefinitionContractDto = {
	/** The name of the metric, serving as its primary identifier. */
	name?: string | null;
	/** The type of the metric, defining its aggregation method and characteristics. */
	type?: string | null;
	/** Marks the metric as verified, indicating trustworthiness within the organization. */
	isVerified?: boolean | null;
	/** Set to true to make the metric definition editable only through the Console API. */
	isReadOnly?: boolean | null;
	/** Array of unit types associated with the metric, such as stableID or userID. */
	unitTypes?: Array<string> | null;
	/** An array of event definitions used to compute the metric. For ratio metrics, each event must use count or count_distinct aggregation. */
	metricEvents?: Array<{
		/** The name of the metric event. */
		name?: string | null;
		/** Aggregation type for the metric event. Allowed values: count, count_distinct, value, metadata. For ratio metrics, only count and count_distinct are valid. Do not confuse with criteria[].type, which is a filter condition type. */
		type?: string | null;
		/** The key for associated metadata, if applicable. */
		metadataKey?: string | null;
		/** Metadata key for the 3-letter ISO currency code on currency sum metrics. */
		currencyCodeKey?: string | null;
		/** Metadata key for the numeric amount on currency sum metrics. */
		currencyValueKey?: string | null;
		/** Target currency to convert all amounts into for currency sum metrics. */
		defaultCurrency?: string | null;
		/** Filtering criteria for the metric event, including conditions and values to refine the event data. */
		criteria?: Array<StatsigMetricEventsCriteriaDto> | null;
	}> | null;
	/** List of input metrics used to calculate the new metric for composite types. */
	metricComponentMetrics?: Array<{
		name?: string | null;
		type?: string | null;
	}> | null;
	/** An optional description providing additional context about the metric. */
	description?: string | null;
	/** Specifies the desired directionality for the metric, indicating whether an increase or decrease is favorable. */
	directionality?: string | null;
	/** Optional tags for categorizing the metric and improving searchability. */
	tags?: Array<string> | null;
	/** Indicates whether the metric is permanent and should not be deleted. */
	isPermanent?: boolean | null;
	/** Time window for the metric rollup. Specify "custom" for a customized time window. */
	rollupTimeWindow?: string | null;
	/** Custom time window start date in days since exposure. */
	customRollUpStart?: number | null;
	/** Custom time window end date in days since exposure. */
	customRollUpEnd?: number | null;
	/** Percentile value for percentile metrics. */
	percentile?: number | null;
	/** List of events used to create funnel metrics. */
	funnelEventList?: Array<{
		/** The name of the funnel event used in the metric. */
		name?: string | null;
		/** The type of funnel event, specifying how the event is tracked. */
		type?: string | null;
	}> | null;
	/** Specifies whether to count events or distinct users for the funnel metric. */
	funnelCountDistinct?: string | null;
	/** Defines warehouse native metrics for advanced configurations. */
	warehouseNative?: {
		/** Allowed: count┃sum┃mean┃daily_participation┃ratio┃funnel┃count_distinct┃percentile┃first_value┃latest_value┃retention┃max┃min┃composite */
		aggregation?: string | null;
		/** Deprecated: use `metricSources` instead. If provided, this will overwrite all metric sources. For Count, Sum, Mean, User Count aggregation types: the name of metric source */
		metricSourceName?: string | null;
		/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Filtering criteria for the metric source */
		criteria?: Array<StatsigMetricEventsCriteriaDto> | null;
		/** List of metric sources for this metric. */
		metricSources?: Array<{
			metricSourceName?: string | null;
			/** Filtering criteria for the metric source */
			criteria?: Array<StatsigMetricEventsCriteriaDto> | null;
			valueColumn?: string | null;
		}> | null;
		waitForCohortWindow?: boolean | null;
		/** Filtering criteria for the denominator metric source for a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
		denominatorCriteria?: Array<StatsigMetricEventsCriteriaDto> | null;
		/** Aggregation for the ratio denominator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
		denominatorAggregation?: string | null;
		/** Custom end window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
		denominatorCustomRollupEnd?: number | null;
		/** Custom start window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
		denominatorCustomRollupStart?: number | null;
		/** Name of the metric source for the denominator of a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
		denominatorMetricSourceName?: string | null;
		/** Rollup-mode for ratio denominator unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
		denominatorRollupTimeWindow?: string | null;
		/** Column name for the denominator’s value. */
		denominatorValueColumn?: string | null;
		/** Duration for counting funnel events in days. */
		funnelCalculationWindow?: number | null;
		/** Allowed: users┃sessions for distinct count method in funnel events. */
		funnelCountDistinct?: string | null;
		/** List of funnel events with associated criteria and identifiers. */
		funnelEvents?: Array<{
			/** Optional array of criteria to filter the funnel events, defined by various types and conditions. */
			criteria?: Array<StatsigMetricEventsCriteriaDto> | null;
			/** Optional name of the metric source associated with the funnel event. */
			metricSourceName?: string | null;
			/** Optional step name for the funnel event, can be null if not specified. */
			name?: string | null;
			/** Name of column which being used as session identifier. Funnel event with the same metric source */
			sessionIdentifierField?: string | null;
		}> | null;
		/** Allowed: start_event┃exposure to determine funnel start criteria. */
		funnelStartCriteria?: string | null;
		/** Specify metadata columns for breaking down metric analysis. */
		metricDimensionColumns?: Array<string> | null;
		/** Per-dimension breakdown limits; values beyond the limit are grouped into OTHER. */
		metricDimensionLimits?: Array<{
			/** Name of the metadata dimension to apply a breakdown limit. */
			name?: string | null;
			/** Maximum number of values to retain for this dimension (0-100). */
			limit?: number | null;
		}> | null;
		/** Number of days for metric baking; specify duration for analysis. */
		metricBakeDays?: number | null;
		/** Lookback window in days for loading metric data. Defaults to 90 days. */
		loadingWindow?: number | null;
		/** Aggregation for the ratio numerator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
		numeratorAggregation?: string | null;
		/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Column name representing the metric’s value. */
		valueColumn?: string | null;
		/** Threshold value for filtering metrics. */
		valueThreshold?: number | null;
		/** Include units which do not have a denominator. Only applicable to ratios. */
		allowNullRatioDenominator?: boolean | null;
		funnelStrictOrdering?: boolean | null;
		funnelUseExposureAsFirstEvent?: boolean | null;
		funnelTimestampAllowanceMs?: number | null;
		funnelTimeToConvert?: boolean | null;
		/** High threshold for winsorization; must be between 0 and 1. */
		winsorizationHigh?: number | null;
		/** Low threshold for winsorization; must be between 0 and 1. */
		winsorizationLow?: number | null;
		winsorizationHighDenominator?: number | null;
		winsorizationLowDenominator?: number | null;
		/** Attribution window for CUPED adjustments in days. */
		cupedAttributionWindow?: number | null;
		/** Rollup-mode for unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
		rollupTimeWindow?: string | null;
		/** Custom start window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
		customRollUpStart?: number | null;
		/** Custom end window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
		customRollUpEnd?: number | null;
		/** Flag to include only users with a conversion event in the metric. */
		onlyIncludeUsersWithConversionEvent?: boolean | null;
		/** Flag to measure the denominator custom rollup window in minutes instead of days. */
		denominatorCustomRollupMeasureInMinutes?: boolean | null;
		/** Flag to measure the custom rollup window in minutes instead of days. */
		customRollupMeasureInMinutes?: boolean | null;
		/** Percentile value for statistical calculations. */
		percentile?: number | null;
		/** Use log transform for the metric. */
		useLogTransform?: boolean | null;
		/** Use a different start and completion event for retention calculations. */
		useSecondaryRetentionEvent?: boolean | null;
		/** Retention end in days. */
		retentionEnd?: number | null;
		/** Retention lookback window in days. */
		retentionLength?: number | null;
		/** Log transform base to be used for the metric. */
		logTransformBase?: number | null;
		/** Maximum cap for metric values. */
		cap?: number | null;
		/** Nonnegative mean squared prediction error used to inflate experiment variance. Supports `latest_value`, `first_value`, and `composite`. For composites, supply the error of the entire formula in squared metric units, accounting for all predictive components. */
		surrogateMetricMSE?: number | null;
		/** Components for composite metrics, defining each component of the formula */
		components?: Array<{
			/** Operator for this component */
			operator?: string | null;
			/** Aggregation type for this component */
			aggregation?: string | null;
			/** Metric source name for this component */
			metricSourceName?: string | null;
			/** Optional name for this component */
			name?: string | null;
			/** Optional filtering criteria for this component */
			criteria?: Array<StatsigMetricEventsCriteriaDto> | null;
			/** Value column for this component */
			valueColumn?: string | null;
		}> | null;
	} | null;
	/** The team associated with the metric, applicable for enterprise environments. */
	team?: string | null;
	/** The team ID associated with the metric, applicable for enterprise environments. */
	teamID?: string | null;
	/** Attaches the new metric to an experiment or gate as a local metric. Statsig stores the name as `<configName>:<name>` unless `name` already starts with that prefix. Dimension filters and breakdown columns go on `warehouseNative.criteria` and `warehouseNative.metricDimensionColumns`. */
	localMetric?: {
		/** Name of the experiment or gate that owns this local metric. */
		configName?: string | null;
		/** Scorecard section that receives the metric. Use `primary`, `secondary`, or `other` on an experiment. Use `monitoring` on a gate. `other` requires an Other Metrics scorecard section on the experiment. */
		section?: string | null;
		/** Unit type for cluster analysis. `userID` is stored as `user_id` and `stableID` is stored as `stable_id`. When `unitTypes` is set, this must be one of those values. */
		clusterUnitType?: string | null;
	} | null;
	/** Skips persisting the metric (used to validate that inputs are correct) */
	dryRun?: boolean | null;
	/** Unique identifier for the metric, used for referencing within the system. */
	id?: string | null;
	/** Indicates if the metric is hidden from the user interface. */
	isHidden?: boolean | null;
	lineage?: {
		/** List of event names that contribute to the metric’s calculation. */
		events?: Array<string> | null;
		/** List of metric names that are part of this metric’s lineage. */
		metrics?: Array<string> | null;
	} | null;
	/** Name of the person who created the metric, if available. */
	creatorName?: string | null;
	/** Email address of the metric creator for contact purposes. */
	creatorEmail?: string | null;
	/** Timestamp indicating when the metric was created. */
	createdTime?: number | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification to this metric. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** Warehouse Native only - UTC hour at which to run scheduled metric reloads. */
	scheduledReloadHour?: number | null;
	/** Warehouse Native only - days on which to run scheduled metric reloads from 0 to 6, 0 meaning Sunday. Null to run reloads on all days. */
	scheduledReloadDays?: Array<number> | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** A permalink to this metric in the Statsig Console. */
	permalink?: string | null;
};

export type StatsigExternalProjectDto = {
	id?: string | null;
};

export type StatsigExternalPromptDto = {
	/** ID */
	id?: string | null;
	/** The gate display name */
	name?: string | null;
	idType?: string | null;
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	creatorEmail?: string | null;
	tags?: Array<string> | null;
	/** List of target applications associated with this configuration. */
	targetApps?: Array<string> | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	team?: string | null;
	teamID?: string | null;
	/** Version number */
	version?: number | null;
};

export type StatsigExternalPromptVersionDto = {
	id?: string | null;
	name?: string | null;
	/** Live is served to users; Candidate is served to code for shadow runs; Draft and Archive are not served. */
	type?: string | null;
	version?: number | null;
	prompts?: Array<{
		role?: string | null;
		content?: string | null;
	}> | null;
	model?: string | null;
	provider?: string | null;
	eval_model?: string | null;
	temperature?: number | null;
	top_p?: number | null;
	max_tokens?: number | null;
	frequency_penalty?: number | null;
	presence_penalty?: number | null;
	/** `text` returns plain text, `json_object` returns any JSON object, and `json_schema` returns JSON that matches `structured_output_schema`. */
	output_format?: string | null;
	/** Structured output schema as an object with `name`, `schema` and optional `strict` and `description`. Null when none is set. */
	structured_output_schema?: Record<string, StatsigJsonValue> | null;
	workflow_url?: string | null;
	workflow_body?: {
		type?: string | null;
		value?: string | null;
	} | null;
	workflow_headers?: Array<{
		name?: string | null;
		value?: string | null;
	}> | null;
	/** Names of the secret workflow headers. Values are not returned. */
	auth_workflow_header_names?: Array<string> | null;
	/** JSON path to the completion in the workflow response. */
	workflow_output_json_field?: string | null;
	workflow_input_tokens_json_field?: string | null;
	workflow_output_tokens_json_field?: string | null;
	workflow_batch_size?: number | null;
	createdTime?: number | null;
	lastModifiedTime?: number | null;
	/** Set only by Start Prompt Version Evaluation Job: the eval run it started. Poll it with List Prompt Version Eval Runs. */
	eval_run_id?: string | null;
};

export type StatsigGateChecksDto = {
	has_production_checks_in_last_7_days?: boolean | null;
};

export type StatsigGatePulseResultsDto = {
	ds?: string | null;
	monitoringMetrics?: Array<{
		metricID?: string | null;
		metricName?: string | null;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: string | null;
		/** Machine-readable reason when pulse statistics are unavailable. Common values include no_data (insufficient data), echidna_unripe (not yet loaded), and setup_incomplete (misconfigured metric source). Additional string values may appear for cohort/bake windows or other load failures. */
		error?: string | null;
		/** Human-readable warnings about metric data quality, load state, or partial pipeline failures. */
		warnings?: Array<string> | null;
		absoluteChange?: number | null;
		/** Absolute confidence interval delta */
		confidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		confidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentChange?: number | null;
		sequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		sequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		percentSequentialTestingConfidenceIntervalDelta?: number | null;
		/** Confidence interval bounds */
		percentSequentialTestingConfidenceInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		testMean?: number | null;
		controlMean?: number | null;
		testStd?: number | null;
		controlStd?: number | null;
		testUnits?: number | null;
		controlUnits?: number | null;
		pValue?: number | null;
		sequentialTestingPValue?: number | null;
		adjustedAlpha?: number | null;
		reversePower?: number | null;
		/** Bayesian credible interval for the percent change. Only returned when results are computed with Bayesian analysis. */
		percentCredibleInterval?: {
			lower?: number | null;
			upper?: number | null;
		} | null;
		/** Bayesian expected loss. Only returned when results are computed with Bayesian analysis. */
		expectedLoss?: number | null;
		/** Bayesian probability that the test beats the control. Only returned when results are computed with Bayesian analysis. */
		chanceToBeat?: number | null;
		/** SPRT likelihood ratio of the observed data under the alternative vs the null. This is the same value Pulse uses. */
		sequentialTestingLikelihoodRatio?: number | null;
		/** Natural log of the SPRT likelihood ratio Pulse uses. Compare this to `sprtLogLowerLimit` and `sprtLogUpperLimit`. */
		sequentialTestingLogLikelihoodRatio?: number | null;
		/** Lower SPRT decision boundary on the likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtUpperLimit?: number | null;
		/** Lower SPRT decision boundary on the log-likelihood-ratio scale. Crossing below this accepts the null. */
		sprtLogLowerLimit?: number | null;
		/** Upper SPRT decision boundary on the log-likelihood-ratio scale. Crossing above this accepts the alternative. */
		sprtLogUpperLimit?: number | null;
		/** SPRT decision from the log likelihood ratio. `alternative` accepts H1, `null` accepts H0, and `continue` means the ratio is still between the boundaries. */
		sprtDecision?: string | null;
		/** True when the SPRT decision is `alternative`, meaning the result is statistically significant. */
		isSprtSignificant?: boolean | null;
		/** Direction of the SPRT decision relative to the metric's desired direction. `neutral` when the test has not accepted the alternative. */
		sprtStatsigness?: string | null;
		absoluteToplineImpact?: number | null;
		absoluteToplineImpactDelta?: number | null;
		relativeToplineImpact?: number | null;
		relativeToplineImpactDelta?: number | null;
		projectedAbsoluteToplineImpact?: number | null;
		projectedAbsoluteToplineImpactDelta?: number | null;
		projectedRelativeToplineImpact?: number | null;
		projectedRelativeToplineImpactDelta?: number | null;
	}> | null;
};

export type StatsigGateRulesDto = {
	/** Gate Rules */
	rules?: Array<Record<string, StatsigJsonValue>> | null;
};

export type StatsigHoldoutDto = {
	/** ID */
	id?: string | null;
	/** Optional name for the configuration. */
	name?: string | null;
	/** type of id */
	idType?: string | null;
	/** brief summary of what the holdout is being used for */
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** ID of the user who created the entity. */
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	/** Email of the creator. */
	creatorEmail?: string | null;
	/** Optional tags for categorization. */
	tags?: Array<string> | null;
	/** List of target applications associated with this configuration. */
	targetApps?: Array<string> | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** Optional name for the responsible team. */
	team?: string | null;
	/** Optional ID of the responsible team. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	/** A permalink to this holdout in the Statsig Console. */
	permalink?: string | null;
	/** enable or disable the holdout */
	isEnabled?: boolean | null;
	/** percentage of users between 0-10% to pass through the holdout. For a three-group holdout, this is the total, between 0-66.6% in steps of 0.2%, split evenly between its status quo and shipped groups */
	passPercentage?: number | null;
	/** an array of gate IDs which this holdout is applied to */
	gateIDs?: Array<string> | null;
	/** an array of experiment IDs which this holdout is applied to */
	experimentIDs?: Array<string> | null;
	/** an array of layer IDs which this holdout is applied to */
	layerIDs?: Array<string> | null;
	/** whether the holdout is being applied to all new gates */
	isGlobal?: boolean | null;
	/** the internal ID of the gate that the holdout is targeting; null or empty when unset */
	targetingGateID?: string | null;
	monitoringMetrics?: Array<{
		name?: string | null;
		type?: string | null;
	}> | null;
	/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
	scheduledReloadHour?: number | null;
	/** Scheduled reload type. */
	scheduledReloadType?: string | null;
	/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
	scheduledReloadDays?: Array<number> | null;
	/** Run scheduled reloads in Turbo mode. */
	turboMode?: boolean | null;
};

/** Schema for a list of IDs with a name and count */
export type StatsigIDListDto = {
	/** The name associated with the list of IDs */
	name?: string | null;
	/** The count of IDs in the list */
	count?: number | null;
	/** True when count is an estimate; do not use it to determine emptiness or the last page */
	countIsEstimate?: boolean | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
	/** The array of IDs */
	ids?: Array<string> | null;
};

export type StatsigIDListMetadataDto = {
	/** The current version of the ID list */
	currentVersion?: number | null;
	/** If the ID list is currently being updated */
	isUpdating?: boolean | null;
};

export type StatsigIDListOperationStatusDto = {
	operationID?: string | null;
	state?: string | null;
	phase?: string | null;
	chunks?: number | null;
	completedChunks?: number | null;
	processedRows?: number | null;
	error?: string | null;
};

export type StatsigIngestionBackfillDataDto = {
	runID?: string | null;
};

export type StatsigIngestionDto = {
	id?: string | null;
	type?: string | null;
	enabled?: boolean | null;
	data?: Record<string, StatsigJsonValue> | null;
};

export type StatsigIngestionEventCountResponseDto =
	| Array<{
			date?: string | null;
			event?: string | null;
			count?: number | null;
			last_updated_time?: string | null;
	  }>
	| Array<{
			date?: string | null;
			events?: Array<{
				event?: string | null;
				count?: number | null;
				last_updated_time?: string | null;
			}> | null;
	  }>;

export type StatsigIngestionEventDeltaResponseDto =
	| Array<{
			date?: string | null;
			source?: string | null;
			event?: string | null;
			internal_count?: number | null;
			external_count?: number | null;
			has_diff?: boolean | null;
			threshold?: number | null;
			last_updated_time?: string | null;
	  }>
	| Array<{
			date?: string | null;
			events?: Array<{
				source?: string | null;
				event?: string | null;
				internal_count?: number | null;
				external_count?: number | null;
				has_diff?: boolean | null;
				threshold?: number | null;
				last_updated_time?: string | null;
			}> | null;
	  }>;

export type StatsigIngestionRunDataContractDto = {
	runID?: string | null;
	latestStatus?: string | null;
	lastUpdatedAt?: string | null;
	createdAt?: string | null;
	trigger?: string | null;
	sources?: Array<string> | null;
	dateStamps?: Array<string> | null;
	runHistory?: Array<{
		statusTimestamp?: string | null;
		status?: string | null;
	}> | null;
	granularHistory?: Array<{
		source?: string | null;
		latestSourceStatus?: string | null;
		statusByDate?: Array<{
			dateStamp?: string | null;
			statuses?: Array<{
				statusTimestamp?: string | null;
				status?: string | null;
			}> | null;
		}> | null;
	}> | null;
};

export type StatsigIngestionScheduleDto = {
	dataset?: string | null;
	scheduled_hour_pst?: number | null;
};

export type StatsigIngestionStatusDto = {
	ds?: string | null;
	ingestion_dataset?: string | null;
	ingestion_source?: string | null;
	source_name?: string | null;
	message?: string | null;
	error_message?: string | null;
	status?: string | null;
	rowCount?: number | null;
	metricCount?: number | null;
	timestamp?: string | null;
};

export type StatsigKeyDto = {
	key?: string | null;
	type?: string | null;
	description?: string | null;
	scopes?: Array<string> | null;
	environments?: Array<string> | null;
	primaryTargetApp?: string | null;
	targetAppID?: string | null;
	secondaryTargetApps?: Array<string> | null;
	secondaryTargetAppIDs?: Array<string> | null;
	status?: string | null;
	lastUsed?: string | null;
};

export type StatsigLayerContractDto = {
	/** ID */
	id?: string | null;
	/** Optional name for the configuration. */
	name?: string | null;
	/** The ID type used for this layer, important for validation. */
	idType?: string | null;
	/** A detailed description of the layer, explaining its purpose and functionality. */
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** ID of the user who created the entity. */
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	/** Email of the creator. */
	creatorEmail?: string | null;
	/** Optional tags for categorization. */
	tags?: Array<string> | null;
	/** List of target applications that this layer is intended for. */
	targetApps?: (string | Array<string>) | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** Optional name for the responsible team. */
	team?: string | null;
	/** Optional ID of the responsible team. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
	/** Indicates if the layer was automatically created by Statsig during experiment creation. */
	isImplicitLayer?: boolean | null;
	/** An array of parameters associated with the layer, each defining specific attributes. */
	parameters?: Array<{
		/** The name of this parameter, used for identification within the layer. */
		name?: string | null;
		/** The data type that this parameter returns. Allowed types include: string, boolean, number, object, and array. */
		type?: string | null;
		/** The default value for this parameter, which must match the specified type. */
		defaultValue?:
			| (
					| string
					| number
					| boolean
					| Record<string, StatsigJsonValue>
					| Array<string | number | boolean | Record<string, StatsigJsonValue>>
			  )
			| null;
		/** An optional helpful description of what this layer parameter does, providing context for its purpose. */
		description?: string | null;
		/** Optional JSON schema for object parameters. If provided, defaultValue must satisfy the schema. */
		schema?: string | null;
	}> | null;
	/** Parameter values returned when a targeting gate passes during ship-with-targeting. */
	targeting_gate_parameter_values?: Array<{
		/** The name of the targeting gate for these shipped values. */
		targetingGateName?: string | null;
		/** Layer parameter values returned when the targeting gate passes. */
		parameters?: {
			[key: string]:
				| string
				| number
				| boolean
				| Record<string, StatsigJsonValue>
				| Array<string | number | boolean | Record<string, StatsigJsonValue>>;
		} | null;
	}> | null;
	/** Holdout-specific parameter values for this layer. */
	holdout_parameter_values?: Array<{
		/** The ID of the holdout for these layer parameter values. */
		holdoutID?: string | null;
		/** Layer parameter values returned when the holdout gate passes. */
		parameters?: {
			[key: string]:
				| string
				| number
				| boolean
				| Record<string, StatsigJsonValue>
				| Array<string | number | boolean | Record<string, StatsigJsonValue>>;
		} | null;
		/** Whether newly added layer parameters should be excluded from this holdout edge. */
		excludeNewParams?: boolean | null;
	}> | null;
	/** A permalink to this layer in the Statsig Console. */
	permalink?: string | null;
};

export type StatsigLayerOverridesDto = {
	conditionalOverrides?: Array<{
		/** Describes whether layer override is segment or gate */
		type?: string | null;
		/** Name of override entity */
		name?: string | null;
		experimentName?: string | null;
		groupName?: string | null;
		/** Optional environment scope (e.g. production, staging). Omit or pass null to target the all-environments bucket. */
		environment?: string | null;
	}> | null;
	idOverrides?: Array<{
		/** Group that ID is overriden into */
		groupName?: string | null;
		/** ID being overriden into a particular group */
		ids?: Array<string> | null;
		idType?: string | null;
		environment?: string | null;
		experimentName?: string | null;
	}> | null;
};

export type StatsigLogEntryDto = {
	/** Stable identifier for the event. Used internally to derive pagination cursors. */
	id?: string | null;
	/** When the event occurred (ISO 8601). Null when unavailable. */
	timestamp?: string | null;
	/** Name of the event, e.g. "add_to_cart". */
	event_name?: string | null;
	/** User ID associated with the event, when present. */
	user_id?: string | null;
	/** Free-form value attached to the event. */
	value?: string | null;
	/** SDK that emitted the event, e.g. "javascript-client". */
	sdk_type?: string | null;
	/** SDK version string. */
	sdk_version?: string | null;
	/** Present when the `columns` query param is set. Maps each requested column id to its string value. */
	fields?: { [key: string]: string | null } | null;
};

export type StatsigLoggedEventDto = {
	/** The timestamp when the event occurred, represented as a string. */
	timestamp?: string | null;
	/** The name of the event (e.g., "add_to_cart"). */
	name?: string | null;
	/** The source of the event, indicating where it was triggered from. */
	source?: string | null;
	/** The value associated with the event, providing additional context. */
	value?: string | null;
	/** The ID of the user who triggered the event. */
	userID?: string | null;
};

/** Array of event criteria for defining filtering conditions in metrics analysis. */
export type StatsigMetricEventsCriteriaDto = {
	/** Type of event criterion for filtering metrics. Options include `value`, `metadata`, `user`, and `user_custom`; in Warehouse Native, this should always be `metadata`. */
	type?: string | null;
	/** Optional column specifying which data attribute to filter on. */
	column?: string | null;
	/** sql_filter, starts_with, ends_with, after_exposure, and before_exposure are only applicable in Warehouse Native */
	condition?: string | null;
	/** Optional array of values for the criterion to match against. */
	values?: Array<string> | null;
	/** If true, overrides null values in criterion evaluation. */
	nullVacuousOverride?: boolean | null;
};

export type StatsigMetricSQLDto = Array<{
	/** The ID type the SQL is being generated for */
	idType?: string | null;
	/** The SQL query for the metric */
	sql?: string | null;
}>;

export type StatsigMetricSourceReadContractDto = {
	/** The name of the source, serving as its primary identifier. */
	name?: string | null;
	/** A detailed description of the source, providing context and usage information. */
	description?: string | null;
	/** Optional tags for categorizing the source and improving searchability. */
	tags?: Array<string> | null;
	/** The SQL query or statement used to extract data from the source. */
	sql?: string | null;
	/** The name of the column containing timestamp data for the source. */
	timestampColumn?: string | null;
	/** Indicates whether the timestamp should be treated as a day-level granularity. */
	timestampAsDay?: boolean | null;
	/** Array defining the mapping between Statsig unit IDs and their respective source columns. */
	idTypeMapping?: Array<{
		/** The identifier mapping for Statsig units. */
		statsigUnitID?: string | null;
		/** The corresponding column name in the source that relates to the Statsig unit ID. */
		column?: string | null;
	}> | null;
	/** The type of source, indicating whether it is a database table or a custom query. */
	sourceType?: string | null;
	/** The name of the database table if the source type is "table". */
	tableName?: string | null;
	/** The name of the date partition column if the source type is "table". Can be undefined. */
	datePartitionColumn?: string | null;
	/** Optional array defining mappings for custom fields using specific formulas. */
	customFieldMapping?: Array<{
		/** The identifier for the custom field mapping. */
		key?: string | null;
		/** The formula or expression used to compute the custom field value. */
		formula?: string | null;
	}> | null;
	/** Specifies if the source can only be edited via the Console API. */
	isReadOnly?: boolean | null;
	/** Marks the metric source as verified, indicating trustworthiness within the organization. */
	isVerified?: boolean | null;
	/** Disable CURE for all metrics built from this metric source */
	disableCURE?: boolean | null;
	/** Schema for owner data including ID, type, name. */
	owner?: {
		/** ID of the owner */
		ownerID?: string | null;
		/** Type of the owner (e.g., SDK_KEY or USER) */
		ownerType?: string | null;
		/** The name of the owner. This field is optional. */
		ownerName?: string | null;
		/** The email of the owner. This field is optional. */
		ownerEmail?: string | null;
	} | null;
	/** Optional field indicating the team name responsible for the metric source, aiding in accountability and management. */
	team?: string | null;
	/** Optional field indicating the team ID responsible for the metric source, aiding in accountability and management. */
	teamID?: string | null;
	/** Unique identifier for the metric source. */
	id?: string | null;
};

export type StatsigMetricValueDto = {
	value?: number | null;
	unitType?: string | null;
	numerator?: number | null;
	denominator?: number | null;
	inputRows?: number | null;
	metricName?: string | null;
	metricType?: string | null;
	displayName?: string | null;
};

export type StatsigMetricValuesDto = {
	/** Metric value for the given unit_type */
	value?: number | null;
	/** Unit of the metric: stableID, userID, and other custom ids */
	unit_type?: string | null;
	/** Row count for imported metric, optional */
	row_count?: number | null;
	/** Numerator of a ratio metric, optional */
	numerator?: number | null;
	/** Denominator of a ratio metric, optional */
	denominator?: number | null;
};

/** Contract for overrides */
export type StatsigOverrideDto = {
	/** List of user IDs */
	passingUserIDs?: Array<string> | null;
	/** List of user IDs */
	failingUserIDs?: Array<string> | null;
	/** Optional list of custom IDs */
	passingCustomIDs?: Array<string> | null;
	/** Optional list of custom IDs */
	failingCustomIDs?: Array<string> | null;
	environmentOverrides?: Array<{
		/** Environment */
		environment?: string | null;
		/** Unit ID */
		unitID?: string | null;
		/** List of passing IDs */
		passingIDs?: Array<string> | null;
		/** List of failing IDs */
		failingIDs?: Array<string> | null;
	}> | null;
};

/** Overrides grouped by entity type. Each section only lists entities that have (matching) overrides. */
export type StatsigOverridesAuditDto = {
	/** Feature gates with matching overrides. */
	gates?: Array<{
		/** Entity identifier (name) */
		id?: string | null;
		/** Entity display name */
		name?: string | null;
		/** List of user IDs */
		passingUserIDs?: Array<string> | null;
		/** List of user IDs */
		failingUserIDs?: Array<string> | null;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string> | null;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string> | null;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID?: string | null;
			/** List of passing IDs */
			passingIDs?: Array<string> | null;
			/** List of failing IDs */
			failingIDs?: Array<string> | null;
		}> | null;
	}> | null;
	/** Holdouts with matching overrides. */
	holdouts?: Array<{
		/** Entity identifier (name) */
		id?: string | null;
		/** Entity display name */
		name?: string | null;
		/** List of user IDs */
		passingUserIDs?: Array<string> | null;
		/** List of user IDs */
		failingUserIDs?: Array<string> | null;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string> | null;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string> | null;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID?: string | null;
			/** List of passing IDs */
			passingIDs?: Array<string> | null;
			/** List of failing IDs */
			failingIDs?: Array<string> | null;
		}> | null;
	}> | null;
	/** Experiments with matching overrides. */
	experiments?: Array<{
		/** Entity identifier (name) */
		id?: string | null;
		/** Entity display name */
		name?: string | null;
		/** Array of experiment overrides, each specifying type, ID, and group ID. */
		overrides?: Array<{
			type?: string | null;
			/** The id of the segment or gate */
			id?: string | null;
			/** The experiment group which user will be forced into */
			groupID?: string | null;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
		}> | null;
		/** Array of user ID overrides, specifying which users to force into experiment groups. */
		userIDOverrides?: Array<{
			/** The experiment group the user will be forced into. */
			groupID?: string | null;
			/** Array of user IDs to be assigned to the specified experiment group. */
			ids?: Array<string> | null;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
			/** Optional type of unit for the experiment, defining the scope of the override. */
			unitType?: string | null;
		}> | null;
	}> | null;
	/** Autotunes with matching overrides. */
	autotunes?: Array<{
		/** Entity identifier (name) */
		id?: string | null;
		/** Entity display name */
		name?: string | null;
		/** Array of experiment overrides, each specifying type, ID, and group ID. */
		overrides?: Array<{
			type?: string | null;
			/** The id of the segment or gate */
			id?: string | null;
			/** The experiment group which user will be forced into */
			groupID?: string | null;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
		}> | null;
		/** Array of user ID overrides, specifying which users to force into experiment groups. */
		userIDOverrides?: Array<{
			/** The experiment group the user will be forced into. */
			groupID?: string | null;
			/** Array of user IDs to be assigned to the specified experiment group. */
			ids?: Array<string> | null;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
			/** Optional type of unit for the experiment, defining the scope of the override. */
			unitType?: string | null;
		}> | null;
	}> | null;
	/** Layers with matching overrides. */
	layers?: Array<{
		/** Entity identifier (name) */
		id?: string | null;
		/** Entity display name */
		name?: string | null;
		conditionalOverrides?: Array<{
			/** Describes whether layer override is segment or gate */
			type?: string | null;
			/** Name of override entity */
			name?: string | null;
			experimentName?: string | null;
			groupName?: string | null;
			/** Optional environment scope (e.g. production, staging). Omit or pass null to target the all-environments bucket. */
			environment?: string | null;
		}> | null;
		idOverrides?: Array<{
			/** Group that ID is overriden into */
			groupName?: string | null;
			/** ID being overriden into a particular group */
			ids?: Array<string> | null;
			idType?: string | null;
			environment?: string | null;
			experimentName?: string | null;
		}> | null;
	}> | null;
};

export type StatsigPaginationResponseMetadataDto = {
	itemsPerPage?: number | null;
	pageNumber?: number | null;
	nextPage?: string | null;
	previousPage?: string | null;
	totalItems?: number | null;
	all?: string | null;
};

export type StatsigPaginationResponseWithMessage = {
	/** A simple string explaining the result of the operation. */
	message?: string | null;
	/** Array of results returned by pagination limit. */
	data?: Array<Record<string, StatsigJsonValue>> | null;
	/** Pagination metadata for checking if there is next page for example. */
	pagination?: StatsigPaginationResponseMetadataDto | null;
};

export type StatsigParamStoreDto = {
	/** Param Store ID */
	id?: string | null;
	/** Param Store Name */
	name?: string | null;
	/** Param Store Display Name */
	displayName?: string | null;
	/** Param Store Description */
	description?: string | null;
	/** Param Store Creation Time */
	createdTime?: number | null;
	/** Creator ID */
	creatorID?: string | null;
	/** Last Modifier ID */
	lastModifierID?: string | null;
	/** Team Name */
	team?: string | null;
	/** Team ID */
	teamID?: string | null;
	/** Names of tags attached to the parameter store. */
	tags?: Array<string> | null;
	/** List of Parameters */
	parameters?: Array<
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				param_type?: string | null;
				value?: boolean | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				param_type?: string | null;
				value?: number | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				param_type?: string | null;
				value?: string | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				param_type?: string | null;
				value?: Record<string, StatsigJsonValue> | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				param_type?: string | null;
				value?: Array<StatsigJsonValue> | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Gate Name */
				gate_name?: string | null;
				param_type?: string | null;
				pass_value?: boolean | null;
				fail_value?: boolean | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Gate Name */
				gate_name?: string | null;
				param_type?: string | null;
				pass_value?: number | null;
				fail_value?: number | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Gate Name */
				gate_name?: string | null;
				param_type?: string | null;
				pass_value?: string | null;
				fail_value?: string | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Gate Name */
				gate_name?: string | null;
				param_type?: string | null;
				pass_value?: Record<string, StatsigJsonValue> | null;
				fail_value?: Record<string, StatsigJsonValue> | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Gate Name */
				gate_name?: string | null;
				param_type?: string | null;
				pass_value?: Array<StatsigJsonValue> | null;
				fail_value?: Array<StatsigJsonValue> | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Parameter Type */
				param_type?: string | null;
				/** Layer Name */
				layer_name?: string | null;
				/** Parameter Name in Layer */
				param_name?: string | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Parameter Type */
				param_type?: string | null;
				/** Dynamic Config Name */
				config_name?: string | null;
				/** Parameter Name in Config */
				param_name?: string | null;
		  }
		| {
				ref_type?: string | null;
				/** Parameter Name */
				name?: string | null;
				/** Parameter Type */
				param_type?: string | null;
				/** Experiment Name */
				experiment_name?: string | null;
				/** Parameter Name in Experiment */
				param_name?: string | null;
		  }
	> | null;
};

export type StatsigPromptVersionEvalRunDto = {
	id?: string | null;
	status?: string | null;
	createdTime?: number | null;
	finishTime?: number | null;
	runTime?: number | null;
	model?: string | null;
	provider?: string | null;
	/** Version of the dataset the run scored. */
	datasetVersion?: number | null;
	errorReason?: string | null;
	progress?: {
		completedRows?: number | null;
		totalRows?: number | null;
	} | null;
};

export type StatsigPulseLoadHistoryDetailsDto = {
	dagID?: string | null;
	jobs?: Array<{
		/** The Echidna job type. */
		jobType?: string | null;
		/** Warehouse execution IDs for this job. */
		jobIDs?: Array<string> | null;
		/** Unix timestamp in milliseconds when this job started. */
		startTime?: number | null;
		/** Unix timestamp in milliseconds when this job ended, when available. */
		endTime?: number | null;
		/** The SQL executed for this job. */
		sql?: string | null;
		/** Present for user-metrics style jobs and names the metric source used by the job. */
		metricSourceName?: string | null;
		/** Present for pulse-style jobs and indicates the rollup used for the calculation. */
		rollup?: string | null;
	}> | null;
};

export type StatsigPulseLoadHistoryDto = {
	creatorName?: string | null;
	createdTime?: number | null;
	finishedTime?: number | null;
	finishedState?: string | null;
	startDs?: string | null;
	endDs?: string | null;
	reloadType?: string | null;
	turboMode?: boolean | null;
	dagID?: string | null;
};

export type StatsigReleasePipelineDto = {
	/** Pipeline ID */
	id?: string | null;
	/** Pipeline Name */
	name?: string | null;
	/** Pipeline Creator ID */
	creatorID?: string | null;
	/** Pipeline Creation Time */
	createdTime?: number | null;
	/** Last Modifier ID */
	lastModifierID?: string | null;
	/** Last Modification Time */
	lastModifiedTime?: number | null;
	/** Phases of the release pipeline that will be executed in order. */
	phases?: Array<{
		/** Phase ID */
		id?: string | null;
		/** Phase Name */
		name?: string | null;
		/** Time interval in milliseconds for this phase */
		timeIntervalMs?: number | null;
		/** Whether this phase requires review to proceed */
		requiredReview?: boolean | null;
		/** Rules to apply in this phase */
		rules?: Array<{
			/** The Statsig ID of this rule. */
			id?: string | null;
			/** The name of this rule. */
			name?: string | null;
			/** An array of Condition objects. */
			conditions?: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?: string | null;
				field?: string | null;
				customID?: string | null;
				type?: string | null;
			}> | null;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
		}> | null;
	}> | null;
	/** A notice that will be displayed to the user on the config page when the release pipeline is triggered */
	triggerNotice?: string | null;
};

export type StatsigReleasePipelineTriggerResponseDto = {
	/** Trigger ID */
	id?: string | null;
	/** Release Pipeline ID */
	releasePipelineID?: string | null;
	/** Actions */
	actions?: Array<{
		type?: string | null;
		timeMs?: number | null;
		phaseID?: string | null;
		actorID?: string | null;
		actorName?: string | null;
	}> | null;
	/** Trigger Creator ID */
	creatorID?: string | null;
	/** Trigger Creation Time */
	createdTime?: number | null;
	/** Optional description for this trigger */
	description?: string | null;
	/** Gate ID */
	gateID?: string | null;
	/** Dynamic Config ID */
	dynamicConfigID?: string | null;
	/** Last modifier ID */
	lastModifierID?: string | null;
	/** Last modifier name */
	lastModifierName?: string | null;
	/** The snapshot of the config that this trigger is releasing */
	configSnapshotID?: string | null;
	/** Pipeline status with this trigger */
	status?: string | null;
	/** Current phase */
	currentPhase?: string | null;
	/** Current phase ID */
	currentPhaseID?: string | null;
	/** Current phase end time */
	currentPhaseEndTime?: number | null;
};

export type StatsigReloadScheduleDto = {
	/** Type of the entity, matching the `entityType` you requested. */
	entityType?: string | null;
	/** ID to use with `/console/v1/experiments/{id}`, `/console/v1/gates/{id}` or `/console/v1/holdouts/{id}`. */
	id?: string | null;
	/** Display name. */
	name?: string | null;
	/** UTC hour, from 0 to 23, at which scheduled reloads start. */
	scheduledReloadHour?: number | null;
	/** Days of the week with scheduled reloads, from 0 to 6, where 0 is Sunday. `null` means every day. An empty list means no day, so the entity never reloads (`no_days`). */
	scheduledReloadDays?: Array<number> | null;
	/** Reload type for scheduled reloads. An unset type reads as `incremental`. */
	scheduledReloadType?: string | null;
	/** Whether scheduled reloads use Turbo mode. `null` means unset, so scheduled reloads keep the latest reload's setting. For experiments, an organization that enforces Turbo mode overrides this value. */
	turboMode?: boolean | null;
	/** `true` when the scheduler's rules select this entity, so `skipReasons` is empty. The scheduler can still skip it at run time. */
	eligible?: boolean | null;
	/** Each scheduler rule this entity fails. Every type: `no_days` (`scheduledReloadDays` is an empty list). Gates and holdouts: `disabled`, `archived`, `no_partial_rollout` (no rule passes between 0% and 100%). Experiments: `not_started`, `launched`, `analysis_ended` (the analysis end time has… */
	skipReasons?: Array<string> | null;
};

export type StatsigReportDto = {
	/** URL to the report */
	url?: string | null;
};

export type StatsigResolveGuardrailAlertResponseDto = {
	/** Timestamp when alert was resolved */
	resolvedAt?: number | null;
};

export type StatsigReviewEnvelopeDto = {
	/** Unique ID of the review. */
	review_id?: string | null;
	/** Lifecycle status of the review. */
	status?: string | null;
	/** Kind of change the review proposes. */
	type?: string | null;
	/** The user who created the review. */
	author?: {
		id?: string | null;
		email?: string | null;
	} | null;
	/** Requested reviewers (users and groups). */
	reviewers?: Array<{
		id?: string | null;
		kind?: string | null;
	}> | null;
	/** Human-readable description of the proposed change. */
	description?: string | null;
	/** ISO-8601 timestamp of when the review was created. */
	created_at?: string | null;
	/** The proposed change, as a `current` / `proposed` pair over only the fields this review type updates. `null` means — and only ever means — that this review type carries no proposed value (`delete`, `resalt`, `disable_reviews_locally`); those are fully described by `type`. When the change exists… */
	content?: {
		/** Same value as the envelope `type`, repeated for self-containment. */
		type?: string | null;
		/** The entity's live value at read time, for each field this review type updates. Matches the Console's "Original Version (Before)" column for pending reviews. This is NOT status-dependent: for a committed or rejected review it is still the live entity as it stands now, which for a committed review… */
		current?: {
			/** The FULL rule array for this side, not just the rules that changed — commit replaces the array wholesale and rule order is evaluation-significant. Rules are serialized exactly as the entity's own read endpoint returns them, so this can be diffed against it with no translation: gates match `GET… */
			rules?: Array<{
				/** The name of this rule. */
				name?: string | null;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage?: number | null;
				/** An array of Condition objects. */
				conditions?: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?: string | null;
					field?: string | null;
					customID?: string | null;
					type?: string | null;
				}> | null;
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string | null;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string | null;
				returnValue?: Record<string, StatsigJsonValue> | null;
				/** Read-only: Automated rollout phases that have already completed. */
				completedAutomatedRollouts?: Array<{
					time?: number | null;
					passPercent?: number | null;
					phaseDurationMs?: number | null;
				}> | null;
				/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
				pendingAutomatedRollouts?: Array<{
					time?: number | null;
					passPercent?: number | null;
					phaseDurationMs?: number | null;
				}> | null;
				/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
				safeguard?: {
					alertAction?: string | null;
					guardrailAlerts?: Array<string> | null;
					toplineAlerts?: Array<string> | null;
					toplineEvaluationPeriodInMs?: (number | null | number) | null;
					manualEvaluationRenewalTimeInMs?: number | null;
				} | null;
				returnValueJson5?: string | null;
				variants?: Array<{
					id?: string | null;
					name?: string | null;
					passPercentage?: number | null;
					returnValue?: Record<string, StatsigJsonValue> | null;
					returnValueJson5?: string | null;
				}> | null;
			}> | null;
			is_enabled?: boolean | null;
			/** The config's default value. Parsed JSON when parseable, otherwise the raw stored string. For a gate this is the launch flag: `true` means "launched" (serve the gate to everyone), `false` means plain enabled/disabled. */
			default_value?: StatsigJsonValue | null;
			/** Dynamic configs only. Whether the config is serving its launched payload to every user, bypassing rules. Derived: a dynamic config is launched when it is disabled AND has a launched payload. This is the dynamic-config equivalent of a gate's `default_value: true`, and it is what a dynamic config… */
			is_launched?: boolean | null;
			/** Dynamic configs only. The value served to every user while the config is launched; `null` when it is not launched. Parsed JSON when parseable. Omitted entirely for secret dynamic configs — unlike `default_value`, the launched payload has no ciphertext-preserving accessor, so surfacing it would… */
			launched_payload?: StatsigJsonValue | null;
			/** Dynamic configs only. The in-progress partial rollout of a new default value, or `null` when there is none. Omitted for secret dynamic configs: the target value is stored unencrypted inside the snapshot, so it is suppressed for the same reason as `launched_payload`. */
			default_value_gradual_rollout?: {
				id?: string | null;
				target_value?: StatsigJsonValue | null;
				percentage_pass?: number | null;
				salt?: string | null;
				rollouts?: Array<{
					time?: number | null;
					pass_percent?: number | null;
					is_complete?: boolean | null;
				}> | null;
			} | null;
			/** The bucketing salt. Present when committing would change it — which re-buckets every user in every percentage rollout on this config, even though no rule text moved. A `restore` review that reverts past a resalt is the case to watch for. */
			salt?: string | null;
			description?: string | null;
			show_dev_rules?: boolean | null;
			show_staging_rules?: boolean | null;
			/** Who is notified about alerts on this config (users, teams, Slack channels, PagerDuty on-calls). */
			subscribers?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			analytics_enabled?: boolean | null;
			/** Gates only. The DWH-native scheduled-reload settings, which commit writes as a unit. Absent on non-warehouse-native projects, where none of it is set on either side. */
			scheduled_reload?: {
				hour?: number | null;
				days?: Array<number> | null;
				reload_type?: string | null;
				turbo_mode?: boolean | null;
			} | null;
			/** Present on `archive` reviews. Archive and unarchive share the external type `archive`, so this field is what distinguishes them. */
			is_archived?: boolean | null;
			id_type?: string | null;
			secondary_id_type?: string | null;
			identity_resolution_source_id?: string | null;
			target_app_ids?: Array<string> | null;
			owners?: Array<{
				owner_id?: string | null;
				owner_type?: string | null;
			}> | null;
			team_id?: string | null;
			allow_self_approval?: boolean | null;
			release_pipeline_id?: string | null;
			/** Who may approve reviews on this config. Carried by `allowed_reviewers` reviews, which set it outright, and ALSO by `update_team` reviews, which can widen it as a side effect: moving a config onto a team whose review-approval mode is `admin_only` appends that team's admins to `user_ids`, and… */
			allowed_reviewers?: {
				user_ids?: Array<string> | null;
				group_ids?: Array<string> | null;
			} | null;
			schema?: string | null;
			monitoring_metrics?: Array<{
				name?: string | null;
				type?: string | null;
			}> | null;
			monitoring_metric_tags?: Array<{
				id?: string | null;
			}> | null;
			real_time_metrics?: Array<{
				name?: string | null;
				type?: string | null;
			}> | null;
			overrides?: {
				id_overrides?: Array<{
					ids?: Array<string> | null;
					groupID?: string | null;
					environment?: string | null;
					unitID?: string | null;
				}> | null;
				custom_id_overrides?: Array<{
					ids?: Array<string> | null;
					groupID?: string | null;
					environment?: string | null;
					unitID?: string | null;
				}> | null;
			} | null;
		} | null;
		/** The value this review proposes — what commit will apply. Carries exactly the same keys as `current`. Array-valued fields carry the full array on both sides, never only the changed elements. */
		proposed?: {
			/** The FULL rule array for this side, not just the rules that changed — commit replaces the array wholesale and rule order is evaluation-significant. Rules are serialized exactly as the entity's own read endpoint returns them, so this can be diffed against it with no translation: gates match `GET… */
			rules?: Array<{
				/** The name of this rule. */
				name?: string | null;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage?: number | null;
				/** An array of Condition objects. */
				conditions?: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?: string | null;
					field?: string | null;
					customID?: string | null;
					type?: string | null;
				}> | null;
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string | null;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string | null;
				returnValue?: Record<string, StatsigJsonValue> | null;
				/** Read-only: Automated rollout phases that have already completed. */
				completedAutomatedRollouts?: Array<{
					time?: number | null;
					passPercent?: number | null;
					phaseDurationMs?: number | null;
				}> | null;
				/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
				pendingAutomatedRollouts?: Array<{
					time?: number | null;
					passPercent?: number | null;
					phaseDurationMs?: number | null;
				}> | null;
				/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
				safeguard?: {
					alertAction?: string | null;
					guardrailAlerts?: Array<string> | null;
					toplineAlerts?: Array<string> | null;
					toplineEvaluationPeriodInMs?: (number | null | number) | null;
					manualEvaluationRenewalTimeInMs?: number | null;
				} | null;
				returnValueJson5?: string | null;
				variants?: Array<{
					id?: string | null;
					name?: string | null;
					passPercentage?: number | null;
					returnValue?: Record<string, StatsigJsonValue> | null;
					returnValueJson5?: string | null;
				}> | null;
			}> | null;
			is_enabled?: boolean | null;
			/** The config's default value. Parsed JSON when parseable, otherwise the raw stored string. For a gate this is the launch flag: `true` means "launched" (serve the gate to everyone), `false` means plain enabled/disabled. */
			default_value?: StatsigJsonValue | null;
			/** Dynamic configs only. Whether the config is serving its launched payload to every user, bypassing rules. Derived: a dynamic config is launched when it is disabled AND has a launched payload. This is the dynamic-config equivalent of a gate's `default_value: true`, and it is what a dynamic config… */
			is_launched?: boolean | null;
			/** Dynamic configs only. The value served to every user while the config is launched; `null` when it is not launched. Parsed JSON when parseable. Omitted entirely for secret dynamic configs — unlike `default_value`, the launched payload has no ciphertext-preserving accessor, so surfacing it would… */
			launched_payload?: StatsigJsonValue | null;
			/** Dynamic configs only. The in-progress partial rollout of a new default value, or `null` when there is none. Omitted for secret dynamic configs: the target value is stored unencrypted inside the snapshot, so it is suppressed for the same reason as `launched_payload`. */
			default_value_gradual_rollout?: {
				id?: string | null;
				target_value?: StatsigJsonValue | null;
				percentage_pass?: number | null;
				salt?: string | null;
				rollouts?: Array<{
					time?: number | null;
					pass_percent?: number | null;
					is_complete?: boolean | null;
				}> | null;
			} | null;
			/** The bucketing salt. Present when committing would change it — which re-buckets every user in every percentage rollout on this config, even though no rule text moved. A `restore` review that reverts past a resalt is the case to watch for. */
			salt?: string | null;
			description?: string | null;
			show_dev_rules?: boolean | null;
			show_staging_rules?: boolean | null;
			/** Who is notified about alerts on this config (users, teams, Slack channels, PagerDuty on-calls). */
			subscribers?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
			analytics_enabled?: boolean | null;
			/** Gates only. The DWH-native scheduled-reload settings, which commit writes as a unit. Absent on non-warehouse-native projects, where none of it is set on either side. */
			scheduled_reload?: {
				hour?: number | null;
				days?: Array<number> | null;
				reload_type?: string | null;
				turbo_mode?: boolean | null;
			} | null;
			/** Present on `archive` reviews. Archive and unarchive share the external type `archive`, so this field is what distinguishes them. */
			is_archived?: boolean | null;
			id_type?: string | null;
			secondary_id_type?: string | null;
			identity_resolution_source_id?: string | null;
			target_app_ids?: Array<string> | null;
			owners?: Array<{
				owner_id?: string | null;
				owner_type?: string | null;
			}> | null;
			team_id?: string | null;
			allow_self_approval?: boolean | null;
			release_pipeline_id?: string | null;
			/** Who may approve reviews on this config. Carried by `allowed_reviewers` reviews, which set it outright, and ALSO by `update_team` reviews, which can widen it as a side effect: moving a config onto a team whose review-approval mode is `admin_only` appends that team's admins to `user_ids`, and… */
			allowed_reviewers?: {
				user_ids?: Array<string> | null;
				group_ids?: Array<string> | null;
			} | null;
			schema?: string | null;
			monitoring_metrics?: Array<{
				name?: string | null;
				type?: string | null;
			}> | null;
			monitoring_metric_tags?: Array<{
				id?: string | null;
			}> | null;
			real_time_metrics?: Array<{
				name?: string | null;
				type?: string | null;
			}> | null;
			overrides?: {
				id_overrides?: Array<{
					ids?: Array<string> | null;
					groupID?: string | null;
					environment?: string | null;
					unitID?: string | null;
				}> | null;
				custom_id_overrides?: Array<{
					ids?: Array<string> | null;
					groupID?: string | null;
					environment?: string | null;
					unitID?: string | null;
				}> | null;
			} | null;
		} | null;
		/** Present ONLY when the change could not be read back, in which case `current` and `proposed` are both empty objects and carry no meaning. This exists so that "this review type has nothing to propose" (`content: null`) is never confused with "we could not tell you what this review would do".… */
		unavailable_reason?: string | null;
	} | null;
};

export type StatsigRoleContractDto = {
	/** The name of the role. */
	name?: string | null;
	/** The permissions of the role. */
	permissions?: {
		invitation_access?: boolean | null;
		create_configs?: boolean | null;
		edit_or_delete_configs?: boolean | null;
		delete_configs?: boolean | null;
		launch_to_production?: boolean | null;
		launch_or_disable_configs?: boolean | null;
		start_experiments?: boolean | null;
		create_or_edit_templates?: boolean | null;
		create_or_edit_dashboards?: boolean | null;
		create_teams?: boolean | null;
		edit_dynamic_config_schemas?: boolean | null;
		create_release_pipelines?: boolean | null;
		approve_required_review_release_pipeline_phase?: boolean | null;
		self_approve_review?: boolean | null;
		approve_reviews?: boolean | null;
		bypass_reviews_for_overrides?: boolean | null;
		bypass_precommit_webhook?: boolean | null;
		metric_management?: boolean | null;
		event_dimensions_access?: boolean | null;
		verify_metrics?: boolean | null;
		use_metrics_explorer?: boolean | null;
		local_metrics?: boolean | null;
		manage_alerts?: boolean | null;
		integrations_edit_access?: boolean | null;
		source_connection_and_creation?: boolean | null;
		whn_connection?: boolean | null;
		data_warehouse_ingestion_and_exports_edit_access?: boolean | null;
		edit_and_tag_configs_with_core_tag?: boolean | null;
		reset_experiments?: boolean | null;
		manual_whn_reload?: boolean | null;
	} | null;
};

export type StatsigSegmentDto = {
	/** Is the segment enabled. */
	isEnabled?: boolean | null;
	type?: string | null;
	/** For id_list segments: the length of the ID list */
	count?: number | null;
	/** Rule Object */
	rules?: Array<{
		/** The name of this rule. */
		name?: string | null;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number | null;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?: string | null;
			field?: string | null;
			customID?: string | null;
			type?: string | null;
		}> | null;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The Statsig ID of this rule. */
		id?: string | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string | null;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue> | null;
	}> | null;
	/** Optional tags for categorization. */
	tags?: Array<string> | null;
	/** ID */
	id?: string | null;
	/** Optional name for the configuration. */
	name?: string | null;
	/** Type of ID */
	idType?: string | null;
	/** Detailed description of the configuration’s purpose. */
	description?: string | null;
	/** ID of the last modifier. */
	lastModifierID?: string | null;
	/** Time of the last modification. */
	lastModifiedTime?: number | null;
	/** Email of the last modifier. */
	lastModifierEmail?: string | null;
	/** Name of the last modifier. */
	lastModifierName?: string | null;
	/** ID of the user who created the entity. */
	creatorID?: string | null;
	/** Timestamp when the entity was created. */
	createdTime?: number | null;
	/** Name of the creator. */
	creatorName?: string | null;
	/** Email of the creator. */
	creatorEmail?: string | null;
	/** List of target applications associated with this configuration. */
	targetApps?: Array<string> | null;
	/** Holdouts applied to this configuration. */
	holdoutIDs?: Array<string> | null;
	/** Optional name for the responsible team. */
	team?: string | null;
	/** Optional ID of the responsible team. */
	teamID?: string | null;
	/** Version number */
	version?: number | null;
};

export type StatsigSettingsProjectContractDto = {
	/** The name of the project. */
	name?: string | null;
	/** The visibility type of the project. */
	visibility?: string | null;
	/** The default unit ID type of the project for newly created gates, experiments, and metrics. If not provided, there will be no default unit type. */
	default_unit_type?: string | null;
};

export type StatsigSettingsReviewsContractDto = {
	/** Whether config reviews are required. */
	is_config_review_required?: boolean | null;
	/** Whether metric reviews are required. */
	is_metric_review_required?: boolean | null;
	/** Whether metric reviews are only required for verified metrics. */
	is_metric_review_required_on_verified_only?: boolean | null;
	/** Whether analysis-only experiment reviews are required. Only applicable to WHN projects. */
	is_whn_analysis_only_review_required?: boolean | null;
	/** Whether metric/assignment/entity property source reviews are required. Only applicable to WHN projects. */
	is_whn_source_review_required?: boolean | null;
};

export type StatsigSettingsRolesContractDto = {
	/** The name of the default project role. This is the role that will be initially assigned to new users joining the project. */
	default_project_role?: string | null;
};

export type StatsigSettingsTeamsContractDto = {
	/** Whether a team is required on each new config. */
	require_teams_on_configs?: boolean | null;
};

export type StatsigSingleDataResponse = {
	/** A simple string explaining the result of the operation. */
	message?: string | null;
	/** A single result. */
	data?: Record<string, StatsigJsonValue> | null;
};

export type StatsigTagDto = {
	/** id of the tag */
	id?: string | null;
	/** name of the tag */
	name?: string | null;
	/** description of the tag */
	description?: string | null;
	/** is this a core tag */
	isCore?: boolean | null;
};

export type StatsigTargetAppDto = {
	/** id of target app */
	id?: string | null;
	/** name of the target app */
	name?: string | null;
};

export type StatsigTeamDto = {
	/** The name of the team. */
	name?: string | null;
	/** Description of the team. */
	description?: string | null;
	/** The ID of the team. */
	id?: string | null;
	/** Default gate metrics for the team. */
	defaultGateMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default primary metrics for experiments in the team. */
	defaultExperimentPrimaryMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default secondary metrics for experiments in the team. */
	defaultExperimentSecondaryMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default holdout metrics for the team. */
	defaultHoldoutMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Who can change team configurations: "anyone" or "team_only". */
	changeTeamConfigs?: string | null;
	/** Who can review and approve changes: "anyone", "team_only", or "admin_only". */
	reviewApproval?: string | null;
	/** Default target applications for the team. */
	defaultTargetApplications?: Array<string> | null;
	/** Default holdout ID for the team, if applicable. */
	defaultHoldoutID?: string | null;
	/** Whether reviews are required for changes, if applicable. */
	requireReviews?: boolean | null;
	/** Whether gate templates are required for the team, if applicable. */
	requireGateTemplates?: boolean | null;
	/** Whether experiment templates are required for the team, if applicable. */
	requireExperimentTemplates?: boolean | null;
	/** Whether dynamic config templates are required for the team, if applicable. */
	requireDynamicConfigTemplates?: boolean | null;
	members?: Array<{
		/** The user's unique ID. */
		userID?: string | null;
		/** The email address of the user. */
		email?: string | null;
		/** The user's first name. */
		firstName?: string | null;
		/** The user's last name. */
		lastName?: string | null;
		/** The user's role, which can be 'Admin', 'Read Only', 'Member', or any custom role name. */
		role?: string | null;
	}> | null;
	admins?: Array<{
		/** The user's unique ID. */
		userID?: string | null;
		/** The email address of the user. */
		email?: string | null;
		/** The user's first name. */
		firstName?: string | null;
		/** The user's last name. */
		lastName?: string | null;
		/** The user's role, which can be 'Admin', 'Read Only', 'Member', or any custom role name. */
		role?: string | null;
	}> | null;
};

export type StatsigTeamDtoWithoutMembersDto = {
	/** The name of the team. */
	name?: string | null;
	/** Description of the team. */
	description?: string | null;
	/** The ID of the team. */
	id?: string | null;
	/** Default gate metrics for the team. */
	defaultGateMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default primary metrics for experiments in the team. */
	defaultExperimentPrimaryMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default secondary metrics for experiments in the team. */
	defaultExperimentSecondaryMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Default holdout metrics for the team. */
	defaultHoldoutMetrics?: Array<{
		/** The name of the metric. */
		name?: string | null;
		/** The type of the metric. */
		type?: string | null;
	}> | null;
	/** Who can change team configurations: "anyone" or "team_only". */
	changeTeamConfigs?: string | null;
	/** Who can review and approve changes: "anyone", "team_only", or "admin_only". */
	reviewApproval?: string | null;
	/** Default target applications for the team. */
	defaultTargetApplications?: Array<string> | null;
	/** Default holdout ID for the team, if applicable. */
	defaultHoldoutID?: string | null;
	/** Whether reviews are required for changes, if applicable. */
	requireReviews?: boolean | null;
	/** Whether gate templates are required for the team, if applicable. */
	requireGateTemplates?: boolean | null;
	/** Whether experiment templates are required for the team, if applicable. */
	requireExperimentTemplates?: boolean | null;
	/** Whether dynamic config templates are required for the team, if applicable. */
	requireDynamicConfigTemplates?: boolean | null;
};

export type StatsigUnitIdTypeContractDto = {
	/** The name of the unit id type. */
	name?: string | null;
	/** The description of the unit id type. */
	description?: string | null;
};

export type StatsigUserContractDto = {
	/** The user's unique ID. */
	userID?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** The user's first name. */
	firstName?: string | null;
	/** The user's last name. */
	lastName?: string | null;
	/** The user's role, which can be 'Admin', 'Read Only', 'Member', or any custom role name. */
	role?: string | null;
};

export type StatsigOperationInputs = {
	'alerts.create': {
		/** Name of the alert (4-100 characters) */
		name: string;
		/** Alert message shown when the alert fires */
		message?: string;
		/** ID of the team that owns this alert */
		teamID?: string;
		/** Formula expression combining the alert metrics */
		formula?: string;
		/** JSON-encoded metric definitions evaluated by the alert. Each entry is a stringified ToplineAlertMExDefinitionOrUnresolved. */
		definitionMetricsJson?: Array<string>;
		/** Properties to group the alert metrics by */
		groupBys?: Array<{
			/** Property column to group by */
			column: string;
			/** Property key to group by */
			key: string;
		}>;
		/** Tags to attach to the alert on creation */
		tags?: Array<{
			/** ID of the tag */
			id: string;
			/** Name of the tag */
			name: string;
		}>;
	};
	'alerts.delete': {
		/** id */
		id: string;
	};
	'alerts.events.get': {
		/** id */
		id: string;
		/** alert event id */
		eventId: string;
	};
	'alerts.events.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'alerts.get': {
		/** id */
		id: string;
	};
	'alerts.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'alerts.mute.create': {
		/** id */
		id: string;
		/** Mute the alert indefinitely until manually unmuted */
		indefinite?: boolean;
		/** Mute duration in whole seconds */
		durationSeconds?: number;
		/** Mute only alert evaluations matching these group-by values. Omit to mute the entire alert. */
		groupBys?: Array<{
			/** Group-by property key */
			key: string;
			/** Group-by value to mute */
			value: string;
		}>;
		/** Existing mute schedule to replace. Omit to update a mute that matches groupBys; use GET /alerts/:id activeMuteSchedules to discover values. */
		currentSchedule?: {
			/** Start timestamp in seconds for the schedule being replaced (matches GraphQL mute schedule format) */
			start: number;
			/** End timestamp in seconds for the schedule being replaced (0 means indefinite) */
			end: number;
			/** Group-by values for the schedule being replaced (required to update a grouped mute) */
			groupBys: Array<{
				/** Group-by property key */
				key: string;
				/** Group-by value to mute */
				value: string;
			}>;
		} | null;
	};
	'alerts.unmute.create': {
		/** id */
		id: string;
		/** Unmute only alert evaluations matching these group-by values. Omit to unmute the entire alert. */
		groupBys?: Array<{
			/** Group-by property key */
			key: string;
			/** Group-by value to mute */
			value: string;
		}>;
		/** Existing mute schedule to clear. Omit to clear a mute that matches groupBys; use GET /alerts/:id activeMuteSchedules to discover values. */
		currentSchedule?: {
			/** Start timestamp in seconds for the schedule being replaced (matches GraphQL mute schedule format) */
			start: number;
			/** End timestamp in seconds for the schedule being replaced (0 means indefinite) */
			end: number;
			/** Group-by values for the schedule being replaced (required to update a grouped mute) */
			groupBys: Array<{
				/** Group-by property key */
				key: string;
				/** Group-by value to mute */
				value: string;
			}>;
		} | null;
	};
	'alerts.update': {
		/** id */
		id: string;
		/** Name of the alert (4-100 characters) */
		name?: string;
		/** Alert message shown when the alert fires */
		message?: string;
		/** Threshold value that triggers the alert */
		alertThreshold?: number;
		/** Optional warning threshold value. Pass null to clear. */
		warningThreshold?: number | null;
		/** Formula expression. Pass null to clear. */
		formula?: string | null;
		/** How far back and how frequently a metric should be checked, in milliseconds. Must be between 60_000 and 30 days. */
		windowMs?: number;
		/** Condition under which a metric change triggers an alert */
		condition?:
			| 'greater'
			| 'greater_or_equal'
			| 'less'
			| 'less_or_equal'
			| 'equal'
			| 'not_equal';
		/** Alert priority */
		priority?: 'P1' | 'P2' | 'P3' | 'P4';
		/** Conditions under which a re-notification is sent. Pass null to clear. */
		renotificationConditions?: Array<'raise' | 'warn' | 'no-data'> | null;
		/** How long to wait before re-notifying, in ms */
		renotificationWindowMs?: number;
		/** Delay before evaluating metrics, in milliseconds. Pass 0 to clear. */
		evaluationDelayMs?: number;
		/** Re-notification message */
		renotificationMessage?: string;
		/** ID of the team that owns this alert. Pass null to clear. */
		teamID?: string | null;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** JSON-encoded metric definitions evaluated by the alert. Each entry is a stringified ToplineAlertMExDefinitionOrUnresolved. When omitted, existing definitions are preserved. Pass an empty array to clear all metrics. */
		definitionMetricsJson?: Array<string>;
		/** Properties to group the alert metrics by. When omitted, existing group-bys are preserved. Pass an empty array to clear all group-bys. */
		groupBys?: Array<{
			/** Property column to group by */
			column: string;
			/** Property key to group by */
			key: string;
		}>;
		/** Tags to attach to the alert. When omitted, existing tags are preserved. Pass an empty array to clear all tags. */
		tags?: Array<string>;
		/** Replace typed subscribersV2 targets (Slack/PagerDuty). When omitted, existing typed subscribers are preserved. Pass an empty array to clear. Does not modify the legacy member-subscriber edge. */
		subscribers?: Array<{
			/** Typed integration subscriber kind (entity subscribersV2). pagerDutyService ids come from the company PagerDuty integration. pagerDutyOncall is legacy/inert. type=user here is a typed row only — it is not the legacy member email/Slack-DM subscriber edge. */
			type: 'user' | 'slackChannel' | 'pagerDutyOncall' | 'pagerDutyService';
			/** Subscriber id (user id, Slack channel id, or PagerDuty service id). For pagerDutyService this is the integration services[].id, not a routing key. */
			id: string;
		}>;
	};
	'auditLogs.list': {
		id?: string;
		sortKey?:
			| 'id'
			| 'name'
			| 'changeLog'
			| 'actionType'
			| 'date'
			| 'time'
			| 'updatedBy'
			| 'updatedByUserID';
		sortOrder?: 'asc' | 'desc';
		latestID?: string;
		tags?: string | Array<string>;
		actionType?:
			| 'remove_shared_control'
			| 'update_shared_control'
			| 'create_shared_control_treatment'
			| 'setup_shared_control'
			| 'mcp_ema_sign_in'
			| 'mcp_oauth_connection_authorize'
			| 'mcp_oauth_connection_revoke'
			| 'delete_sandbox_profile_build'
			| 'delete_sandbox_profile'
			| 'save_and_build_sandbox_profile'
			| 'set_company_api_review_bypass'
			| 'set_company_mcp_access'
			| 'delete_scim_group_alias'
			| 'create_scim_group_alias'
			| 'create_amplitude_web_experiment'
			| 'set_amplitude_experiment_config'
			| 'create_metric_source_import_job'
			| 'setup_databricks_script_job_integration'
			| 'stop_partial_pause_experiment'
			| 'partial_pause_experiment'
			| 'change_cloud_paired_experiment_hidden_state'
			| 'cancel_mex_query'
			| 'bulk_add_remove_configs_from_tag'
			| 'create_paired_experiment'
			| 'delete_dashboard_subscription'
			| 'update_dashboard_subscriptions'
			| 'add_dashboard_page'
			| 'generate_dashboard_screenshot_url'
			| 'delete_echidna_table_config'
			| 'update_default_company_metrics'
			| 'rate_sidekick_message'
			| 'rename_offline_aa_report'
			| 'rate_investigation_response'
			| 'set_ai_dataset_global'
			| 'set_ai_scheduled_runs'
			| 'load_power_analysis_results_whn'
			| 'create_offline_aa_report'
			| 'set_warehouse_metadata_indexing_enabled'
			| 'update_primary_attached_report'
			| 'delete_ai_eval'
			| 'delete_ai_dataset'
			| 'upsert_traces_tag'
			| 'create_traces_tag'
			| 'upsert_traces_metadata'
			| 'delete_ai_eval_run'
			| 'create_ai_eval_run'
			| 'create_ai_eval'
			| 'refresh_warehouse_explorer_table_info'
			| 'edit_experiment_scheduled_start'
			| 'edit_experiment_scheduled_stop'
			| 'edit_ai_config_agent_version'
			| 'update_ai_dataset'
			| 'upload_ai_config_dataset_csv'
			| 'resalt_experiment'
			| 'run_eval_from_traces'
			| 'edit_ai_config_auto_eval_state'
			| 'edit_ai_config_eval_settings'
			| 'update_grader_advisor_cache'
			| 'set_ai_grader_global'
			| 'edit_ai_playground'
			| 'save_ai_playground_results'
			| 'delete_ai_config'
			| 'set_suggest_cure_covariates'
			| 'edit_ai_playground_setup'
			| 'start_ai_config_version_evaluation_job'
			| 'start_ai_playground_completion_job'
			| 'stop_ai_playground_completion_job'
			| 'stop_ai_config_version_evaluation_job'
			| 'clone_ai_config'
			| 'edit_ai_config_version'
			| 'delete_ai_config_version'
			| 'delete_ai_config_versions'
			| 'clone_ai_config_version'
			| 'ai_config_create'
			| 'create_ai_config_experiment'
			| 'ai_playground_create'
			| 'create_ai_dataset'
			| 'create_ai_config_version'
			| 'create_ai_config_agent_version'
			| 'upsert_ai_config_version'
			| 'create_ai_config_eval_grader'
			| 'edit_ai_config_eval_grader'
			| 'delete_ai_config_eval_grader'
			| 'set_enable_id_resolution_toggle'
			| 'dynamic_config_create'
			| 'dynamic_config_template_create'
			| 'dynamic_config_update_owners'
			| 'gate_overrides_update'
			| 'gate_template_create'
			| 'gate_create'
			| 'gate_update'
			| 'set_user_sampling_rate_for_gate'
			| 'gate_update_owners'
			| 'update_store_0_100_exposures'
			| 'update_gate_analytics_enabled'
			| 'update_gate_display_name'
			| 'release_pipeline_create'
			| 'release_pipeline_update'
			| 'release_pipeline_delete'
			| 'update_config_release_pipeline'
			| 'release_pipeline_trigger_create'
			| 'release_pipeline_trigger_paused'
			| 'release_pipeline_trigger_unpaused'
			| 'release_pipeline_trigger_approved'
			| 'release_pipeline_trigger_aborted'
			| 'release_pipeline_trigger_phase_skipped'
			| 'apply_experiment_review'
			| 'apply_autotune_review'
			| 'extend_experiment_pulse_end_date'
			| 'restart_experiment_pulse'
			| 'autotune_experiment_create'
			| 'autotune_experiment_delete'
			| 'autotune_experiment_snapshot_delete'
			| 'autotune_experiment_edit'
			| 'autotune_experiment_update_target_apps'
			| 'autotune_experiment_update_pulse_paused'
			| 'autotune_overrides_edit'
			| 'autotune_reviews_on'
			| 'autotune_allowed_reviewers_update'
			| 'autotune_update_owners'
			| 'autotune_review_create'
			| 'autotune_review_reject'
			| 'autotune_review_accept'
			| 'autotune_review_delete'
			| 'autotune_review_info_update'
			| 'autotune_review_update_team'
			| 'autotune_review_update_owners'
			| 'experiment_data_report_delete'
			| 'offline_aa_report_delete'
			| 'experiment_discussion_post_create'
			| 'experiment_discussion_post_delete'
			| 'experiment_abandon'
			| 'experiment_pause_assignment'
			| 'experiment_stopped'
			| 'experiment_review_accept'
			| 'experiment_review_reject'
			| 'experiment_template_create'
			| 'update_template_decision_framework'
			| 'update_experiment_echidna_assignment_source'
			| 'remove_template_decision_framework'
			| 'experiment_create'
			| 'experiment_review_create'
			| 'experiment_delete'
			| 'experiment_review_delete'
			| 'experiment_review_update_team'
			| 'experiment_snapshot_delete'
			| 'experiment_group_disable'
			| 'experiment_description_edit'
			| 'experiment_display_name_edit'
			| 'experiment_edit'
			| 'experiment_overrides_edit'
			| 'hypothesis_edit'
			| 'key_experiment_metrics_edit'
			| 'experiment_advanced_settings_edit'
			| 'set_experiment_default_impact_multiplier'
			| 'experiment_decision_make'
			| 'experiment_restart'
			| 'experiment_restart_as_new'
			| 'experiment_rollout'
			| 'experiment_schedule_rollout'
			| 'experiment_reviews_on'
			| 'experiment_start'
			| 'schedule_experiment_start'
			| 'schedule_experiment_stop'
			| 'set_experiment_schedule'
			| 'schedule_autotune_start'
			| 'experiment_follow_toggle'
			| 'experiment_allowed_reviewers_update'
			| 'experiment_review_info_update'
			| 'update_experiment_enabled_non_prod_environments'
			| 'archive_experiment'
			| 'unarchive_experiment'
			| 'experiment_update_owners'
			| 'update_echidna_subtype'
			| 'setup_stratified_sampling'
			| 'experiment_update_target_apps'
			| 'experiment_update_subdimension_filter'
			| 'experiment_review_update_overrides'
			| 'experiment_review_update_owners'
			| 'experiment_update_decision_note'
			| 'experiment_update_summary_sections'
			| 'unattach_experiment_to_power_analysis_report'
			| 'attach_experiment_to_power_analysis_report'
			| 'pin_chart_to_summary'
			| 'set_geotest_design'
			| 'delete_geotest_design'
			| 'create_geotest_design'
			| 'experiment_assigned_to_layer'
			| 'holdout_create'
			| 'holdout_delete'
			| 'holdout_layer_parameter_values_update'
			| 'holdout_update'
			| 'holdout_update_owners'
			| 'metric_edit_definition'
			| 'metric_edit_description'
			| 'metric_add_tag'
			| 'metric_remove_tag'
			| 'schedule_delete_metric'
			| 'schedule_archive_metric'
			| 'update_metric_is_permanent'
			| 'update_metric_is_verified'
			| 'metric_reviews_on'
			| 'metric_disable_reviews_locally'
			| 'custom_metric_definition_edit'
			| 'custom_metric_definition_create'
			| 'custom_metric_definition_delete'
			| 'custom_metric_update_owners'
			| 'tag_metrics_bulk'
			| 'tag_create'
			| 'tag_delete'
			| 'tag_edit'
			| 'segment_create'
			| 'segment_update_owners'
			| 'layer_update_owners'
			| 'layer_review_commit'
			| 'layer_review_accept'
			| 'layer_parameter_add'
			| 'layer_create'
			| 'layer_review_create'
			| 'layer_review_delete'
			| 'layer_delete'
			| 'layer_snapshot_delete'
			| 'layer_description_edit'
			| 'layer_edit'
			| 'layer_overrides_edit'
			| 'layer_parameters_edit'
			| 'layer_review_reject'
			| 'layer_allowed_reviewers_update'
			| 'layer_review_info_update'
			| 'layer_update_target_apps'
			| 'delete_layer_parameter'
			| 'update_layer_parameter'
			| 'config_review_accept'
			| 'config_review_commit'
			| 'config_review_create'
			| 'config_delete'
			| 'config_review_delete'
			| 'config_reviews_disable'
			| 'config_review_reject'
			| 'config_resalt'
			| 'config_revert'
			| 'config_require_reviews'
			| 'config_state_toggle'
			| 'config_allowed_reviewers_update'
			| 'config_conditions_update'
			| 'config_default_value_update'
			| 'config_description_update'
			| 'config_display_name_update'
			| 'config_environments_update'
			| 'config_review_info_update'
			| 'config_review_update'
			| 'config_review_required_update'
			| 'config_add_tag'
			| 'config_edit_tags'
			| 'config_remove_tag'
			| 'config_monitoring_metrics_update'
			| 'config_edit_target_apps'
			| 'update_config_analytics_enabled'
			| 'set_self_approvals_blocked'
			| 'release_pipeline_completed'
			| 'release_pipeline_waiting_for_review'
			| 'pin_dashboard_for_company'
			| 'add_dashboard_widget'
			| 'create_dashboard'
			| 'delete_dashboard_widget'
			| 'edit_dashboard_widget'
			| 'delete_dashboard'
			| 'edit_dashboard_description'
			| 'edit_dashboard_name'
			| 'restore_dashboard'
			| 'update_dashboard_widgets_from_generated_tags'
			| 'dashboard_update_owners'
			| 'update_dashboard_settings'
			| 'create_topline_alert'
			| 'update_topline_alert'
			| 'delete_topline_alert'
			| 'topline_alert_update_owners'
			| 'active_user_definition_update'
			| 'company_create'
			| 'company_metric_management_update'
			| 'metric_allowed_reviewers_update'
			| 'metric_review_commit'
			| 'metric_review_create'
			| 'metric_review_info_update'
			| 'set_metric_directionality'
			| 'set_metric_default_impact_multiplier'
			| 'custom_metric_edit'
			| 'custom_metric_name_edit'
			| 'custom_metric_review_accept'
			| 'custom_metric_review_delete'
			| 'custom_metric_review_reject'
			| 'delete_metric'
			| 'archive_metric'
			| 'unarchive_metric'
			| 'cancel_delete_metric'
			| 'cancel_archive_metric'
			| 'edit_guardrail_metric_alert'
			| 'create_guardrail_metric_alert'
			| 'delete_guardrail_metric_alert'
			| 'resolve_guardrail_metric_alert'
			| 'unsnooze_guardrail_metric_alert'
			| 'update_echidna_metric_loading_window'
			| 'update_metric_review_required'
			| 'layer_reviews_on'
			| 'set_layer_self_approvals_blocked'
			| 'delete_tag'
			| 'ID_list_update'
			| 'update_gate_is_permanent'
			| 'update_dynamic_config_is_permanent'
			| 'set_config_auto_archive_state'
			| 'load_echidna_metric'
			| 'batch_load_echidna_topline_impact'
			| 'load_echidna_metric_async_batch'
			| 'update_server_sdk_configuration_rollback'
			| 'company_ID_type_add'
			| 'organization_user_invite'
			| 'join_org_project'
			| 'request_join_org_project'
			| 'join_org_project_scim'
			| 'company_user_invite'
			| 'update_echidna_source_review_required'
			| 'AWS_marketplace_account_delete'
			| 'batch_cancel_company_invites'
			| 'company_invite_accept'
			| 'batch_user_role_update'
			| 'company_invite_decline'
			| 'company_basic_info_edit'
			| 'company_delete'
			| 'company_email_domain_config_delete'
			| 'company_environments_edit'
			| 'add_geo_type'
			| 'delete_geo_type'
			| 'company_ID_type_delete'
			| 'company_ID_type_edit'
			| 'company_invite_access_update'
			| 'update_entities_require_teams'
			| 'update_company_user_store_enabled'
			| 'company_member_remove'
			| 'company_metric_delete'
			| 'company_snapshot_delete'
			| 'config_id_type_update'
			| 'config_update_owners'
			| 'create_customer_app'
			| 'edit_target_app'
			| 'delete_target_app'
			| 'source_allowed_reviewers_update'
			| 'create_echidna_assignment_source'
			| 'create_echidna_entity_property_source'
			| 'create_echidna_metric_source'
			| 'create_echidna_data_quality_checks'
			| 'create_echidna_source_review'
			| 'accept_echidna_source_review'
			| 'commit_echidna_source_review'
			| 'reject_echidna_source_review'
			| 'update_echidna_source_review'
			| 'delete_echidna_source_review'
			| 'create_power_analysis_gate_query'
			| 'create_power_analysis_custom_query'
			| 'custom_pulse_query_create'
			| 'custom_pulse_query_delete'
			| 'custom_pulse_query_name_edit'
			| 'custom_query_toggle_favorite'
			| 'custom_sankey_delete'
			| 'delete_echidna_assignment_source'
			| 'delete_echidna_entity_property_source'
			| 'delete_echidna_metric_source'
			| 'archive_echidna_metric_source'
			| 'unarchive_echidna_metric_source'
			| 'delete_payment_method'
			| 'tag_update_owners'
			| 'modify_override_config'
			| 'modify_overrides'
			| 'remove_override_config'
			| 'scheduled_custom_pulse_query_create'
			| 'integration_delete'
			| 'integration_create'
			| 'integration_requested'
			| 'integration_update'
			| 'scheduled_pulse_custom_query_delete'
			| 'scheduled_pulse_query_name_edit'
			| 'user_data_load'
			| 'organization_member_remove'
			| 'shared_report_link_upsert'
			| 'scheduled_pulse_rollups_update'
			| 'OIDC_configuration_delete'
			| 'project_review_group_delete'
			| 'SSO_disable'
			| 'project_description_edit'
			| 'project_owner_set'
			| 'user_role_update'
			| 'OIDC_configuration_upsert'
			| 'payment_entitlements_upsert'
			| 'project_review_group_upsert'
			| 'project_review_group_remove'
			| 'update_team_settings'
			| 'update_team_admins'
			| 'update_team_name'
			| 'update_team_description'
			| 'update_team'
			| 'shared_report_link_delete'
			| 'experiment_data_report_rename'
			| 'experiment_data_report_update_parameters'
			| 'event_dimension_update'
			| 'integration_set_enabled'
			| 'integration_update_disabled_events'
			| 'integration_update_outgoing_config'
			| 'integration_update_rate_limits'
			| 'integration_upsert'
			| 'ingestion_source_delete'
			| 'tag_configs_bulk'
			| 'org_api_key_create'
			| 'set_personal_api_key_access'
			| 'sdk_key_create'
			| 'sdk_key_rotate'
			| 'sdk_key_deactivate'
			| 'sdk_key_delete'
			| 'secret_key_regenerate'
			| 'sdk_key_update_description'
			| 'set_api_share_key_access'
			| 'set_plan_type'
			| 'generate_integration_webhook_secret'
			| 'set_default_payment_method'
			| 'set_user_sampling_rate'
			| 'sdk_key_update_environments'
			| 'upsert_trigger_integration'
			| 'delete_trigger_integration'
			| 'regenerate_trigger_integration_secret'
			| 'dismiss_runaway_entity'
			| 'update_echidna_metric_source'
			| 'update_echidna_metric_source_name'
			| 'update_echidna_metric_tag_or_description'
			| 'update_echidna_assignment_source'
			| 'update_echidna_assignment_source_name'
			| 'update_echidna_assignment_source_loading_window'
			| 'update_echidna_entity_property_source'
			| 'update_echidna_entity_property_source_name'
			| 'update_echidna_source_owner'
			| 'update_precommit_hook'
			| 'load_echidna_pulse'
			| 'load_echidna_autotune_pulse'
			| 'load_echidna_assignment_source'
			| 'set_echidna_schedule_hour'
			| 'echidna_drop_tables'
			| 'upsert_user_role'
			| 'delete_user_role'
			| 'sdk_key_update_target_app'
			| 'set_gate_analytics_enabled_by_default'
			| 'set_dynamic_config_analytics_enabled_by_default'
			| 'set_gate_analytics_0_100_exposures_enabled'
			| 'update_bv3_subscription'
			| 'upsert_experiment_settings'
			| 'upsert_gate_settings'
			| 'sdk_key_update_review_bypass'
			| 'sdk_key_update_scopes'
			| 'user_login'
			| 'param_store_create'
			| 'param_store_update'
			| 'set_bv3_plan_type'
			| 'set_echidna_project_pulse_schedule'
			| 'set_echidna_project_metric_schedule'
			| 'set_company_default_user_role'
			| 'set_company_session_replay_sampling_rate'
			| 'set_company_session_replay_settings'
			| 'cancel_echidna_dag'
			| 'set_require_target_app_for_new_entity'
			| 'set_default_target_apps_for_new_entity'
			| 'add_segments_of_interest_property'
			| 'delete_segments_of_interest_property'
			| 'add_srm_debugger_custom_dimension'
			| 'delete_srm_debugger_custom_dimension'
			| 'param_store_delete'
			| 'param_store_update_owners'
			| 'create_statsig_proxy'
			| 'update_echidna_assignment_source_is_verified'
			| 'update_echidna_metric_source_is_verified'
			| 'update_echidna_entity_property_source_is_verified'
			| 'update_echidna_source_is_verified'
			| 'set_automated_bot_removals'
			| 'pulse_results_export'
			| 'update_company_auto_capture_settings'
			| 'update_company_experiment_exclusion_segment'
			| 'set_stop_new_assignment_toggle'
			| 'set_stop_experiment_enabled'
			| 'update_company_remove_default_gates_setting'
			| 'set_whn_results_export_setting'
			| 'set_exposure_logging_setting'
			| 'update_experiment_quality_score_settings'
			| 'update_default_bayesian_prior_settings'
			| 'update_experiment_salt'
			| 'update_precommit_webhook_key'
			| 'set_whn_table_ttls'
			| 'set_id_resolution_inferred_id'
			| 'set_id_resolution_labeled_id'
			| 'add_session_recordings_to_playlist'
			| 'delete_session_recordings_from_playlist'
			| 'delete_session_replay_playlist'
			| 'backfill_metric_results'
			| 'cancel_metric_backfills'
			| 'configure_organization_mcp_ema'
			| 'archive_org_project'
			| 'update_ai_assistance_enabled'
			| 'update_ai_business_context'
			| 'org_api_key_regenerate'
			| 'org_api_key_activate'
			| 'org_api_key_deactivate'
			| 'update_experiment_ai_settings'
			| 'update_experiment_ai_advisor_settings'
			| 'update_ai_config_ai_advisor_settings'
			| 'upsert_ai_config_eval_groups'
			| 'edit_ai_config_targeting_rules'
			| 'upsert_user_store_client_targeting_properties'
			| 'set_ai_config_baseline_version'
			| 'verify_dashboard'
			| 'set_first_exposure_user_store_default'
			| 'scheduled_rollout_template_create'
			| 'scheduled_rollout_template_update'
			| 'scheduled_rollout_template_delete'
			| 'set_ai_provider_api_keys'
			| 'experiment_schedule_allocation_change'
			| 'experiment_rollout_allocation_change'
			| 'gate_stale_status_update'
			| 'dynamic_config_stale_status_update'
			| 'rollout_plan_create'
			| 'rollout_plan_update'
			| 'rollout_plan_delete'
			| 'experiment_partial_pause_assignment'
			| 'experiment_stop_partial_pause_assignment'
			| 'experiment_update_partial_pause_assignment'
			| 'update_experiment_quality_score_criteria'
			| 'setup_external_opt_in';
		actionTypes?:
			| 'remove_shared_control'
			| 'update_shared_control'
			| 'create_shared_control_treatment'
			| 'setup_shared_control'
			| 'mcp_ema_sign_in'
			| 'mcp_oauth_connection_authorize'
			| 'mcp_oauth_connection_revoke'
			| 'delete_sandbox_profile_build'
			| 'delete_sandbox_profile'
			| 'save_and_build_sandbox_profile'
			| 'set_company_api_review_bypass'
			| 'set_company_mcp_access'
			| 'delete_scim_group_alias'
			| 'create_scim_group_alias'
			| 'create_amplitude_web_experiment'
			| 'set_amplitude_experiment_config'
			| 'create_metric_source_import_job'
			| 'setup_databricks_script_job_integration'
			| 'stop_partial_pause_experiment'
			| 'partial_pause_experiment'
			| 'change_cloud_paired_experiment_hidden_state'
			| 'cancel_mex_query'
			| 'bulk_add_remove_configs_from_tag'
			| 'create_paired_experiment'
			| 'delete_dashboard_subscription'
			| 'update_dashboard_subscriptions'
			| 'add_dashboard_page'
			| 'generate_dashboard_screenshot_url'
			| 'delete_echidna_table_config'
			| 'update_default_company_metrics'
			| 'rate_sidekick_message'
			| 'rename_offline_aa_report'
			| 'rate_investigation_response'
			| 'set_ai_dataset_global'
			| 'set_ai_scheduled_runs'
			| 'load_power_analysis_results_whn'
			| 'create_offline_aa_report'
			| 'set_warehouse_metadata_indexing_enabled'
			| 'update_primary_attached_report'
			| 'delete_ai_eval'
			| 'delete_ai_dataset'
			| 'upsert_traces_tag'
			| 'create_traces_tag'
			| 'upsert_traces_metadata'
			| 'delete_ai_eval_run'
			| 'create_ai_eval_run'
			| 'create_ai_eval'
			| 'refresh_warehouse_explorer_table_info'
			| 'edit_experiment_scheduled_start'
			| 'edit_experiment_scheduled_stop'
			| 'edit_ai_config_agent_version'
			| 'update_ai_dataset'
			| 'upload_ai_config_dataset_csv'
			| 'resalt_experiment'
			| 'run_eval_from_traces'
			| 'edit_ai_config_auto_eval_state'
			| 'edit_ai_config_eval_settings'
			| 'update_grader_advisor_cache'
			| 'set_ai_grader_global'
			| 'edit_ai_playground'
			| 'save_ai_playground_results'
			| 'delete_ai_config'
			| 'set_suggest_cure_covariates'
			| 'edit_ai_playground_setup'
			| 'start_ai_config_version_evaluation_job'
			| 'start_ai_playground_completion_job'
			| 'stop_ai_playground_completion_job'
			| 'stop_ai_config_version_evaluation_job'
			| 'clone_ai_config'
			| 'edit_ai_config_version'
			| 'delete_ai_config_version'
			| 'delete_ai_config_versions'
			| 'clone_ai_config_version'
			| 'ai_config_create'
			| 'create_ai_config_experiment'
			| 'ai_playground_create'
			| 'create_ai_dataset'
			| 'create_ai_config_version'
			| 'create_ai_config_agent_version'
			| 'upsert_ai_config_version'
			| 'create_ai_config_eval_grader'
			| 'edit_ai_config_eval_grader'
			| 'delete_ai_config_eval_grader'
			| 'set_enable_id_resolution_toggle'
			| 'dynamic_config_create'
			| 'dynamic_config_template_create'
			| 'dynamic_config_update_owners'
			| 'gate_overrides_update'
			| 'gate_template_create'
			| 'gate_create'
			| 'gate_update'
			| 'set_user_sampling_rate_for_gate'
			| 'gate_update_owners'
			| 'update_store_0_100_exposures'
			| 'update_gate_analytics_enabled'
			| 'update_gate_display_name'
			| 'release_pipeline_create'
			| 'release_pipeline_update'
			| 'release_pipeline_delete'
			| 'update_config_release_pipeline'
			| 'release_pipeline_trigger_create'
			| 'release_pipeline_trigger_paused'
			| 'release_pipeline_trigger_unpaused'
			| 'release_pipeline_trigger_approved'
			| 'release_pipeline_trigger_aborted'
			| 'release_pipeline_trigger_phase_skipped'
			| 'apply_experiment_review'
			| 'apply_autotune_review'
			| 'extend_experiment_pulse_end_date'
			| 'restart_experiment_pulse'
			| 'autotune_experiment_create'
			| 'autotune_experiment_delete'
			| 'autotune_experiment_snapshot_delete'
			| 'autotune_experiment_edit'
			| 'autotune_experiment_update_target_apps'
			| 'autotune_experiment_update_pulse_paused'
			| 'autotune_overrides_edit'
			| 'autotune_reviews_on'
			| 'autotune_allowed_reviewers_update'
			| 'autotune_update_owners'
			| 'autotune_review_create'
			| 'autotune_review_reject'
			| 'autotune_review_accept'
			| 'autotune_review_delete'
			| 'autotune_review_info_update'
			| 'autotune_review_update_team'
			| 'autotune_review_update_owners'
			| 'experiment_data_report_delete'
			| 'offline_aa_report_delete'
			| 'experiment_discussion_post_create'
			| 'experiment_discussion_post_delete'
			| 'experiment_abandon'
			| 'experiment_pause_assignment'
			| 'experiment_stopped'
			| 'experiment_review_accept'
			| 'experiment_review_reject'
			| 'experiment_template_create'
			| 'update_template_decision_framework'
			| 'update_experiment_echidna_assignment_source'
			| 'remove_template_decision_framework'
			| 'experiment_create'
			| 'experiment_review_create'
			| 'experiment_delete'
			| 'experiment_review_delete'
			| 'experiment_review_update_team'
			| 'experiment_snapshot_delete'
			| 'experiment_group_disable'
			| 'experiment_description_edit'
			| 'experiment_display_name_edit'
			| 'experiment_edit'
			| 'experiment_overrides_edit'
			| 'hypothesis_edit'
			| 'key_experiment_metrics_edit'
			| 'experiment_advanced_settings_edit'
			| 'set_experiment_default_impact_multiplier'
			| 'experiment_decision_make'
			| 'experiment_restart'
			| 'experiment_restart_as_new'
			| 'experiment_rollout'
			| 'experiment_schedule_rollout'
			| 'experiment_reviews_on'
			| 'experiment_start'
			| 'schedule_experiment_start'
			| 'schedule_experiment_stop'
			| 'set_experiment_schedule'
			| 'schedule_autotune_start'
			| 'experiment_follow_toggle'
			| 'experiment_allowed_reviewers_update'
			| 'experiment_review_info_update'
			| 'update_experiment_enabled_non_prod_environments'
			| 'archive_experiment'
			| 'unarchive_experiment'
			| 'experiment_update_owners'
			| 'update_echidna_subtype'
			| 'setup_stratified_sampling'
			| 'experiment_update_target_apps'
			| 'experiment_update_subdimension_filter'
			| 'experiment_review_update_overrides'
			| 'experiment_review_update_owners'
			| 'experiment_update_decision_note'
			| 'experiment_update_summary_sections'
			| 'unattach_experiment_to_power_analysis_report'
			| 'attach_experiment_to_power_analysis_report'
			| 'pin_chart_to_summary'
			| 'set_geotest_design'
			| 'delete_geotest_design'
			| 'create_geotest_design'
			| 'experiment_assigned_to_layer'
			| 'holdout_create'
			| 'holdout_delete'
			| 'holdout_layer_parameter_values_update'
			| 'holdout_update'
			| 'holdout_update_owners'
			| 'metric_edit_definition'
			| 'metric_edit_description'
			| 'metric_add_tag'
			| 'metric_remove_tag'
			| 'schedule_delete_metric'
			| 'schedule_archive_metric'
			| 'update_metric_is_permanent'
			| 'update_metric_is_verified'
			| 'metric_reviews_on'
			| 'metric_disable_reviews_locally'
			| 'custom_metric_definition_edit'
			| 'custom_metric_definition_create'
			| 'custom_metric_definition_delete'
			| 'custom_metric_update_owners'
			| 'tag_metrics_bulk'
			| 'tag_create'
			| 'tag_delete'
			| 'tag_edit'
			| 'segment_create'
			| 'segment_update_owners'
			| 'layer_update_owners'
			| 'layer_review_commit'
			| 'layer_review_accept'
			| 'layer_parameter_add'
			| 'layer_create'
			| 'layer_review_create'
			| 'layer_review_delete'
			| 'layer_delete'
			| 'layer_snapshot_delete'
			| 'layer_description_edit'
			| 'layer_edit'
			| 'layer_overrides_edit'
			| 'layer_parameters_edit'
			| 'layer_review_reject'
			| 'layer_allowed_reviewers_update'
			| 'layer_review_info_update'
			| 'layer_update_target_apps'
			| 'delete_layer_parameter'
			| 'update_layer_parameter'
			| 'config_review_accept'
			| 'config_review_commit'
			| 'config_review_create'
			| 'config_delete'
			| 'config_review_delete'
			| 'config_reviews_disable'
			| 'config_review_reject'
			| 'config_resalt'
			| 'config_revert'
			| 'config_require_reviews'
			| 'config_state_toggle'
			| 'config_allowed_reviewers_update'
			| 'config_conditions_update'
			| 'config_default_value_update'
			| 'config_description_update'
			| 'config_display_name_update'
			| 'config_environments_update'
			| 'config_review_info_update'
			| 'config_review_update'
			| 'config_review_required_update'
			| 'config_add_tag'
			| 'config_edit_tags'
			| 'config_remove_tag'
			| 'config_monitoring_metrics_update'
			| 'config_edit_target_apps'
			| 'update_config_analytics_enabled'
			| 'set_self_approvals_blocked'
			| 'release_pipeline_completed'
			| 'release_pipeline_waiting_for_review'
			| 'pin_dashboard_for_company'
			| 'add_dashboard_widget'
			| 'create_dashboard'
			| 'delete_dashboard_widget'
			| 'edit_dashboard_widget'
			| 'delete_dashboard'
			| 'edit_dashboard_description'
			| 'edit_dashboard_name'
			| 'restore_dashboard'
			| 'update_dashboard_widgets_from_generated_tags'
			| 'dashboard_update_owners'
			| 'update_dashboard_settings'
			| 'create_topline_alert'
			| 'update_topline_alert'
			| 'delete_topline_alert'
			| 'topline_alert_update_owners'
			| 'active_user_definition_update'
			| 'company_create'
			| 'company_metric_management_update'
			| 'metric_allowed_reviewers_update'
			| 'metric_review_commit'
			| 'metric_review_create'
			| 'metric_review_info_update'
			| 'set_metric_directionality'
			| 'set_metric_default_impact_multiplier'
			| 'custom_metric_edit'
			| 'custom_metric_name_edit'
			| 'custom_metric_review_accept'
			| 'custom_metric_review_delete'
			| 'custom_metric_review_reject'
			| 'delete_metric'
			| 'archive_metric'
			| 'unarchive_metric'
			| 'cancel_delete_metric'
			| 'cancel_archive_metric'
			| 'edit_guardrail_metric_alert'
			| 'create_guardrail_metric_alert'
			| 'delete_guardrail_metric_alert'
			| 'resolve_guardrail_metric_alert'
			| 'unsnooze_guardrail_metric_alert'
			| 'update_echidna_metric_loading_window'
			| 'update_metric_review_required'
			| 'layer_reviews_on'
			| 'set_layer_self_approvals_blocked'
			| 'delete_tag'
			| 'ID_list_update'
			| 'update_gate_is_permanent'
			| 'update_dynamic_config_is_permanent'
			| 'set_config_auto_archive_state'
			| 'load_echidna_metric'
			| 'batch_load_echidna_topline_impact'
			| 'load_echidna_metric_async_batch'
			| 'update_server_sdk_configuration_rollback'
			| 'company_ID_type_add'
			| 'organization_user_invite'
			| 'join_org_project'
			| 'request_join_org_project'
			| 'join_org_project_scim'
			| 'company_user_invite'
			| 'update_echidna_source_review_required'
			| 'AWS_marketplace_account_delete'
			| 'batch_cancel_company_invites'
			| 'company_invite_accept'
			| 'batch_user_role_update'
			| 'company_invite_decline'
			| 'company_basic_info_edit'
			| 'company_delete'
			| 'company_email_domain_config_delete'
			| 'company_environments_edit'
			| 'add_geo_type'
			| 'delete_geo_type'
			| 'company_ID_type_delete'
			| 'company_ID_type_edit'
			| 'company_invite_access_update'
			| 'update_entities_require_teams'
			| 'update_company_user_store_enabled'
			| 'company_member_remove'
			| 'company_metric_delete'
			| 'company_snapshot_delete'
			| 'config_id_type_update'
			| 'config_update_owners'
			| 'create_customer_app'
			| 'edit_target_app'
			| 'delete_target_app'
			| 'source_allowed_reviewers_update'
			| 'create_echidna_assignment_source'
			| 'create_echidna_entity_property_source'
			| 'create_echidna_metric_source'
			| 'create_echidna_data_quality_checks'
			| 'create_echidna_source_review'
			| 'accept_echidna_source_review'
			| 'commit_echidna_source_review'
			| 'reject_echidna_source_review'
			| 'update_echidna_source_review'
			| 'delete_echidna_source_review'
			| 'create_power_analysis_gate_query'
			| 'create_power_analysis_custom_query'
			| 'custom_pulse_query_create'
			| 'custom_pulse_query_delete'
			| 'custom_pulse_query_name_edit'
			| 'custom_query_toggle_favorite'
			| 'custom_sankey_delete'
			| 'delete_echidna_assignment_source'
			| 'delete_echidna_entity_property_source'
			| 'delete_echidna_metric_source'
			| 'archive_echidna_metric_source'
			| 'unarchive_echidna_metric_source'
			| 'delete_payment_method'
			| 'tag_update_owners'
			| 'modify_override_config'
			| 'modify_overrides'
			| 'remove_override_config'
			| 'scheduled_custom_pulse_query_create'
			| 'integration_delete'
			| 'integration_create'
			| 'integration_requested'
			| 'integration_update'
			| 'scheduled_pulse_custom_query_delete'
			| 'scheduled_pulse_query_name_edit'
			| 'user_data_load'
			| 'organization_member_remove'
			| 'shared_report_link_upsert'
			| 'scheduled_pulse_rollups_update'
			| 'OIDC_configuration_delete'
			| 'project_review_group_delete'
			| 'SSO_disable'
			| 'project_description_edit'
			| 'project_owner_set'
			| 'user_role_update'
			| 'OIDC_configuration_upsert'
			| 'payment_entitlements_upsert'
			| 'project_review_group_upsert'
			| 'project_review_group_remove'
			| 'update_team_settings'
			| 'update_team_admins'
			| 'update_team_name'
			| 'update_team_description'
			| 'update_team'
			| 'shared_report_link_delete'
			| 'experiment_data_report_rename'
			| 'experiment_data_report_update_parameters'
			| 'event_dimension_update'
			| 'integration_set_enabled'
			| 'integration_update_disabled_events'
			| 'integration_update_outgoing_config'
			| 'integration_update_rate_limits'
			| 'integration_upsert'
			| 'ingestion_source_delete'
			| 'tag_configs_bulk'
			| 'org_api_key_create'
			| 'set_personal_api_key_access'
			| 'sdk_key_create'
			| 'sdk_key_rotate'
			| 'sdk_key_deactivate'
			| 'sdk_key_delete'
			| 'secret_key_regenerate'
			| 'sdk_key_update_description'
			| 'set_api_share_key_access'
			| 'set_plan_type'
			| 'generate_integration_webhook_secret'
			| 'set_default_payment_method'
			| 'set_user_sampling_rate'
			| 'sdk_key_update_environments'
			| 'upsert_trigger_integration'
			| 'delete_trigger_integration'
			| 'regenerate_trigger_integration_secret'
			| 'dismiss_runaway_entity'
			| 'update_echidna_metric_source'
			| 'update_echidna_metric_source_name'
			| 'update_echidna_metric_tag_or_description'
			| 'update_echidna_assignment_source'
			| 'update_echidna_assignment_source_name'
			| 'update_echidna_assignment_source_loading_window'
			| 'update_echidna_entity_property_source'
			| 'update_echidna_entity_property_source_name'
			| 'update_echidna_source_owner'
			| 'update_precommit_hook'
			| 'load_echidna_pulse'
			| 'load_echidna_autotune_pulse'
			| 'load_echidna_assignment_source'
			| 'set_echidna_schedule_hour'
			| 'echidna_drop_tables'
			| 'upsert_user_role'
			| 'delete_user_role'
			| 'sdk_key_update_target_app'
			| 'set_gate_analytics_enabled_by_default'
			| 'set_dynamic_config_analytics_enabled_by_default'
			| 'set_gate_analytics_0_100_exposures_enabled'
			| 'update_bv3_subscription'
			| 'upsert_experiment_settings'
			| 'upsert_gate_settings'
			| 'sdk_key_update_review_bypass'
			| 'sdk_key_update_scopes'
			| 'user_login'
			| 'param_store_create'
			| 'param_store_update'
			| 'set_bv3_plan_type'
			| 'set_echidna_project_pulse_schedule'
			| 'set_echidna_project_metric_schedule'
			| 'set_company_default_user_role'
			| 'set_company_session_replay_sampling_rate'
			| 'set_company_session_replay_settings'
			| 'cancel_echidna_dag'
			| 'set_require_target_app_for_new_entity'
			| 'set_default_target_apps_for_new_entity'
			| 'add_segments_of_interest_property'
			| 'delete_segments_of_interest_property'
			| 'add_srm_debugger_custom_dimension'
			| 'delete_srm_debugger_custom_dimension'
			| 'param_store_delete'
			| 'param_store_update_owners'
			| 'create_statsig_proxy'
			| 'update_echidna_assignment_source_is_verified'
			| 'update_echidna_metric_source_is_verified'
			| 'update_echidna_entity_property_source_is_verified'
			| 'update_echidna_source_is_verified'
			| 'set_automated_bot_removals'
			| 'pulse_results_export'
			| 'update_company_auto_capture_settings'
			| 'update_company_experiment_exclusion_segment'
			| 'set_stop_new_assignment_toggle'
			| 'set_stop_experiment_enabled'
			| 'update_company_remove_default_gates_setting'
			| 'set_whn_results_export_setting'
			| 'set_exposure_logging_setting'
			| 'update_experiment_quality_score_settings'
			| 'update_default_bayesian_prior_settings'
			| 'update_experiment_salt'
			| 'update_precommit_webhook_key'
			| 'set_whn_table_ttls'
			| 'set_id_resolution_inferred_id'
			| 'set_id_resolution_labeled_id'
			| 'add_session_recordings_to_playlist'
			| 'delete_session_recordings_from_playlist'
			| 'delete_session_replay_playlist'
			| 'backfill_metric_results'
			| 'cancel_metric_backfills'
			| 'configure_organization_mcp_ema'
			| 'archive_org_project'
			| 'update_ai_assistance_enabled'
			| 'update_ai_business_context'
			| 'org_api_key_regenerate'
			| 'org_api_key_activate'
			| 'org_api_key_deactivate'
			| 'update_experiment_ai_settings'
			| 'update_experiment_ai_advisor_settings'
			| 'update_ai_config_ai_advisor_settings'
			| 'upsert_ai_config_eval_groups'
			| 'edit_ai_config_targeting_rules'
			| 'upsert_user_store_client_targeting_properties'
			| 'set_ai_config_baseline_version'
			| 'verify_dashboard'
			| 'set_first_exposure_user_store_default'
			| 'scheduled_rollout_template_create'
			| 'scheduled_rollout_template_update'
			| 'scheduled_rollout_template_delete'
			| 'set_ai_provider_api_keys'
			| 'experiment_schedule_allocation_change'
			| 'experiment_rollout_allocation_change'
			| 'gate_stale_status_update'
			| 'dynamic_config_stale_status_update'
			| 'rollout_plan_create'
			| 'rollout_plan_update'
			| 'rollout_plan_delete'
			| 'experiment_partial_pause_assignment'
			| 'experiment_stop_partial_pause_assignment'
			| 'experiment_update_partial_pause_assignment'
			| 'update_experiment_quality_score_criteria'
			| 'setup_external_opt_in'
			| Array<
					| 'remove_shared_control'
					| 'update_shared_control'
					| 'create_shared_control_treatment'
					| 'setup_shared_control'
					| 'mcp_ema_sign_in'
					| 'mcp_oauth_connection_authorize'
					| 'mcp_oauth_connection_revoke'
					| 'delete_sandbox_profile_build'
					| 'delete_sandbox_profile'
					| 'save_and_build_sandbox_profile'
					| 'set_company_api_review_bypass'
					| 'set_company_mcp_access'
					| 'delete_scim_group_alias'
					| 'create_scim_group_alias'
					| 'create_amplitude_web_experiment'
					| 'set_amplitude_experiment_config'
					| 'create_metric_source_import_job'
					| 'setup_databricks_script_job_integration'
					| 'stop_partial_pause_experiment'
					| 'partial_pause_experiment'
					| 'change_cloud_paired_experiment_hidden_state'
					| 'cancel_mex_query'
					| 'bulk_add_remove_configs_from_tag'
					| 'create_paired_experiment'
					| 'delete_dashboard_subscription'
					| 'update_dashboard_subscriptions'
					| 'add_dashboard_page'
					| 'generate_dashboard_screenshot_url'
					| 'delete_echidna_table_config'
					| 'update_default_company_metrics'
					| 'rate_sidekick_message'
					| 'rename_offline_aa_report'
					| 'rate_investigation_response'
					| 'set_ai_dataset_global'
					| 'set_ai_scheduled_runs'
					| 'load_power_analysis_results_whn'
					| 'create_offline_aa_report'
					| 'set_warehouse_metadata_indexing_enabled'
					| 'update_primary_attached_report'
					| 'delete_ai_eval'
					| 'delete_ai_dataset'
					| 'upsert_traces_tag'
					| 'create_traces_tag'
					| 'upsert_traces_metadata'
					| 'delete_ai_eval_run'
					| 'create_ai_eval_run'
					| 'create_ai_eval'
					| 'refresh_warehouse_explorer_table_info'
					| 'edit_experiment_scheduled_start'
					| 'edit_experiment_scheduled_stop'
					| 'edit_ai_config_agent_version'
					| 'update_ai_dataset'
					| 'upload_ai_config_dataset_csv'
					| 'resalt_experiment'
					| 'run_eval_from_traces'
					| 'edit_ai_config_auto_eval_state'
					| 'edit_ai_config_eval_settings'
					| 'update_grader_advisor_cache'
					| 'set_ai_grader_global'
					| 'edit_ai_playground'
					| 'save_ai_playground_results'
					| 'delete_ai_config'
					| 'set_suggest_cure_covariates'
					| 'edit_ai_playground_setup'
					| 'start_ai_config_version_evaluation_job'
					| 'start_ai_playground_completion_job'
					| 'stop_ai_playground_completion_job'
					| 'stop_ai_config_version_evaluation_job'
					| 'clone_ai_config'
					| 'edit_ai_config_version'
					| 'delete_ai_config_version'
					| 'delete_ai_config_versions'
					| 'clone_ai_config_version'
					| 'ai_config_create'
					| 'create_ai_config_experiment'
					| 'ai_playground_create'
					| 'create_ai_dataset'
					| 'create_ai_config_version'
					| 'create_ai_config_agent_version'
					| 'upsert_ai_config_version'
					| 'create_ai_config_eval_grader'
					| 'edit_ai_config_eval_grader'
					| 'delete_ai_config_eval_grader'
					| 'set_enable_id_resolution_toggle'
					| 'dynamic_config_create'
					| 'dynamic_config_template_create'
					| 'dynamic_config_update_owners'
					| 'gate_overrides_update'
					| 'gate_template_create'
					| 'gate_create'
					| 'gate_update'
					| 'set_user_sampling_rate_for_gate'
					| 'gate_update_owners'
					| 'update_store_0_100_exposures'
					| 'update_gate_analytics_enabled'
					| 'update_gate_display_name'
					| 'release_pipeline_create'
					| 'release_pipeline_update'
					| 'release_pipeline_delete'
					| 'update_config_release_pipeline'
					| 'release_pipeline_trigger_create'
					| 'release_pipeline_trigger_paused'
					| 'release_pipeline_trigger_unpaused'
					| 'release_pipeline_trigger_approved'
					| 'release_pipeline_trigger_aborted'
					| 'release_pipeline_trigger_phase_skipped'
					| 'apply_experiment_review'
					| 'apply_autotune_review'
					| 'extend_experiment_pulse_end_date'
					| 'restart_experiment_pulse'
					| 'autotune_experiment_create'
					| 'autotune_experiment_delete'
					| 'autotune_experiment_snapshot_delete'
					| 'autotune_experiment_edit'
					| 'autotune_experiment_update_target_apps'
					| 'autotune_experiment_update_pulse_paused'
					| 'autotune_overrides_edit'
					| 'autotune_reviews_on'
					| 'autotune_allowed_reviewers_update'
					| 'autotune_update_owners'
					| 'autotune_review_create'
					| 'autotune_review_reject'
					| 'autotune_review_accept'
					| 'autotune_review_delete'
					| 'autotune_review_info_update'
					| 'autotune_review_update_team'
					| 'autotune_review_update_owners'
					| 'experiment_data_report_delete'
					| 'offline_aa_report_delete'
					| 'experiment_discussion_post_create'
					| 'experiment_discussion_post_delete'
					| 'experiment_abandon'
					| 'experiment_pause_assignment'
					| 'experiment_stopped'
					| 'experiment_review_accept'
					| 'experiment_review_reject'
					| 'experiment_template_create'
					| 'update_template_decision_framework'
					| 'update_experiment_echidna_assignment_source'
					| 'remove_template_decision_framework'
					| 'experiment_create'
					| 'experiment_review_create'
					| 'experiment_delete'
					| 'experiment_review_delete'
					| 'experiment_review_update_team'
					| 'experiment_snapshot_delete'
					| 'experiment_group_disable'
					| 'experiment_description_edit'
					| 'experiment_display_name_edit'
					| 'experiment_edit'
					| 'experiment_overrides_edit'
					| 'hypothesis_edit'
					| 'key_experiment_metrics_edit'
					| 'experiment_advanced_settings_edit'
					| 'set_experiment_default_impact_multiplier'
					| 'experiment_decision_make'
					| 'experiment_restart'
					| 'experiment_restart_as_new'
					| 'experiment_rollout'
					| 'experiment_schedule_rollout'
					| 'experiment_reviews_on'
					| 'experiment_start'
					| 'schedule_experiment_start'
					| 'schedule_experiment_stop'
					| 'set_experiment_schedule'
					| 'schedule_autotune_start'
					| 'experiment_follow_toggle'
					| 'experiment_allowed_reviewers_update'
					| 'experiment_review_info_update'
					| 'update_experiment_enabled_non_prod_environments'
					| 'archive_experiment'
					| 'unarchive_experiment'
					| 'experiment_update_owners'
					| 'update_echidna_subtype'
					| 'setup_stratified_sampling'
					| 'experiment_update_target_apps'
					| 'experiment_update_subdimension_filter'
					| 'experiment_review_update_overrides'
					| 'experiment_review_update_owners'
					| 'experiment_update_decision_note'
					| 'experiment_update_summary_sections'
					| 'unattach_experiment_to_power_analysis_report'
					| 'attach_experiment_to_power_analysis_report'
					| 'pin_chart_to_summary'
					| 'set_geotest_design'
					| 'delete_geotest_design'
					| 'create_geotest_design'
					| 'experiment_assigned_to_layer'
					| 'holdout_create'
					| 'holdout_delete'
					| 'holdout_layer_parameter_values_update'
					| 'holdout_update'
					| 'holdout_update_owners'
					| 'metric_edit_definition'
					| 'metric_edit_description'
					| 'metric_add_tag'
					| 'metric_remove_tag'
					| 'schedule_delete_metric'
					| 'schedule_archive_metric'
					| 'update_metric_is_permanent'
					| 'update_metric_is_verified'
					| 'metric_reviews_on'
					| 'metric_disable_reviews_locally'
					| 'custom_metric_definition_edit'
					| 'custom_metric_definition_create'
					| 'custom_metric_definition_delete'
					| 'custom_metric_update_owners'
					| 'tag_metrics_bulk'
					| 'tag_create'
					| 'tag_delete'
					| 'tag_edit'
					| 'segment_create'
					| 'segment_update_owners'
					| 'layer_update_owners'
					| 'layer_review_commit'
					| 'layer_review_accept'
					| 'layer_parameter_add'
					| 'layer_create'
					| 'layer_review_create'
					| 'layer_review_delete'
					| 'layer_delete'
					| 'layer_snapshot_delete'
					| 'layer_description_edit'
					| 'layer_edit'
					| 'layer_overrides_edit'
					| 'layer_parameters_edit'
					| 'layer_review_reject'
					| 'layer_allowed_reviewers_update'
					| 'layer_review_info_update'
					| 'layer_update_target_apps'
					| 'delete_layer_parameter'
					| 'update_layer_parameter'
					| 'config_review_accept'
					| 'config_review_commit'
					| 'config_review_create'
					| 'config_delete'
					| 'config_review_delete'
					| 'config_reviews_disable'
					| 'config_review_reject'
					| 'config_resalt'
					| 'config_revert'
					| 'config_require_reviews'
					| 'config_state_toggle'
					| 'config_allowed_reviewers_update'
					| 'config_conditions_update'
					| 'config_default_value_update'
					| 'config_description_update'
					| 'config_display_name_update'
					| 'config_environments_update'
					| 'config_review_info_update'
					| 'config_review_update'
					| 'config_review_required_update'
					| 'config_add_tag'
					| 'config_edit_tags'
					| 'config_remove_tag'
					| 'config_monitoring_metrics_update'
					| 'config_edit_target_apps'
					| 'update_config_analytics_enabled'
					| 'set_self_approvals_blocked'
					| 'release_pipeline_completed'
					| 'release_pipeline_waiting_for_review'
					| 'pin_dashboard_for_company'
					| 'add_dashboard_widget'
					| 'create_dashboard'
					| 'delete_dashboard_widget'
					| 'edit_dashboard_widget'
					| 'delete_dashboard'
					| 'edit_dashboard_description'
					| 'edit_dashboard_name'
					| 'restore_dashboard'
					| 'update_dashboard_widgets_from_generated_tags'
					| 'dashboard_update_owners'
					| 'update_dashboard_settings'
					| 'create_topline_alert'
					| 'update_topline_alert'
					| 'delete_topline_alert'
					| 'topline_alert_update_owners'
					| 'active_user_definition_update'
					| 'company_create'
					| 'company_metric_management_update'
					| 'metric_allowed_reviewers_update'
					| 'metric_review_commit'
					| 'metric_review_create'
					| 'metric_review_info_update'
					| 'set_metric_directionality'
					| 'set_metric_default_impact_multiplier'
					| 'custom_metric_edit'
					| 'custom_metric_name_edit'
					| 'custom_metric_review_accept'
					| 'custom_metric_review_delete'
					| 'custom_metric_review_reject'
					| 'delete_metric'
					| 'archive_metric'
					| 'unarchive_metric'
					| 'cancel_delete_metric'
					| 'cancel_archive_metric'
					| 'edit_guardrail_metric_alert'
					| 'create_guardrail_metric_alert'
					| 'delete_guardrail_metric_alert'
					| 'resolve_guardrail_metric_alert'
					| 'unsnooze_guardrail_metric_alert'
					| 'update_echidna_metric_loading_window'
					| 'update_metric_review_required'
					| 'layer_reviews_on'
					| 'set_layer_self_approvals_blocked'
					| 'delete_tag'
					| 'ID_list_update'
					| 'update_gate_is_permanent'
					| 'update_dynamic_config_is_permanent'
					| 'set_config_auto_archive_state'
					| 'load_echidna_metric'
					| 'batch_load_echidna_topline_impact'
					| 'load_echidna_metric_async_batch'
					| 'update_server_sdk_configuration_rollback'
					| 'company_ID_type_add'
					| 'organization_user_invite'
					| 'join_org_project'
					| 'request_join_org_project'
					| 'join_org_project_scim'
					| 'company_user_invite'
					| 'update_echidna_source_review_required'
					| 'AWS_marketplace_account_delete'
					| 'batch_cancel_company_invites'
					| 'company_invite_accept'
					| 'batch_user_role_update'
					| 'company_invite_decline'
					| 'company_basic_info_edit'
					| 'company_delete'
					| 'company_email_domain_config_delete'
					| 'company_environments_edit'
					| 'add_geo_type'
					| 'delete_geo_type'
					| 'company_ID_type_delete'
					| 'company_ID_type_edit'
					| 'company_invite_access_update'
					| 'update_entities_require_teams'
					| 'update_company_user_store_enabled'
					| 'company_member_remove'
					| 'company_metric_delete'
					| 'company_snapshot_delete'
					| 'config_id_type_update'
					| 'config_update_owners'
					| 'create_customer_app'
					| 'edit_target_app'
					| 'delete_target_app'
					| 'source_allowed_reviewers_update'
					| 'create_echidna_assignment_source'
					| 'create_echidna_entity_property_source'
					| 'create_echidna_metric_source'
					| 'create_echidna_data_quality_checks'
					| 'create_echidna_source_review'
					| 'accept_echidna_source_review'
					| 'commit_echidna_source_review'
					| 'reject_echidna_source_review'
					| 'update_echidna_source_review'
					| 'delete_echidna_source_review'
					| 'create_power_analysis_gate_query'
					| 'create_power_analysis_custom_query'
					| 'custom_pulse_query_create'
					| 'custom_pulse_query_delete'
					| 'custom_pulse_query_name_edit'
					| 'custom_query_toggle_favorite'
					| 'custom_sankey_delete'
					| 'delete_echidna_assignment_source'
					| 'delete_echidna_entity_property_source'
					| 'delete_echidna_metric_source'
					| 'archive_echidna_metric_source'
					| 'unarchive_echidna_metric_source'
					| 'delete_payment_method'
					| 'tag_update_owners'
					| 'modify_override_config'
					| 'modify_overrides'
					| 'remove_override_config'
					| 'scheduled_custom_pulse_query_create'
					| 'integration_delete'
					| 'integration_create'
					| 'integration_requested'
					| 'integration_update'
					| 'scheduled_pulse_custom_query_delete'
					| 'scheduled_pulse_query_name_edit'
					| 'user_data_load'
					| 'organization_member_remove'
					| 'shared_report_link_upsert'
					| 'scheduled_pulse_rollups_update'
					| 'OIDC_configuration_delete'
					| 'project_review_group_delete'
					| 'SSO_disable'
					| 'project_description_edit'
					| 'project_owner_set'
					| 'user_role_update'
					| 'OIDC_configuration_upsert'
					| 'payment_entitlements_upsert'
					| 'project_review_group_upsert'
					| 'project_review_group_remove'
					| 'update_team_settings'
					| 'update_team_admins'
					| 'update_team_name'
					| 'update_team_description'
					| 'update_team'
					| 'shared_report_link_delete'
					| 'experiment_data_report_rename'
					| 'experiment_data_report_update_parameters'
					| 'event_dimension_update'
					| 'integration_set_enabled'
					| 'integration_update_disabled_events'
					| 'integration_update_outgoing_config'
					| 'integration_update_rate_limits'
					| 'integration_upsert'
					| 'ingestion_source_delete'
					| 'tag_configs_bulk'
					| 'org_api_key_create'
					| 'set_personal_api_key_access'
					| 'sdk_key_create'
					| 'sdk_key_rotate'
					| 'sdk_key_deactivate'
					| 'sdk_key_delete'
					| 'secret_key_regenerate'
					| 'sdk_key_update_description'
					| 'set_api_share_key_access'
					| 'set_plan_type'
					| 'generate_integration_webhook_secret'
					| 'set_default_payment_method'
					| 'set_user_sampling_rate'
					| 'sdk_key_update_environments'
					| 'upsert_trigger_integration'
					| 'delete_trigger_integration'
					| 'regenerate_trigger_integration_secret'
					| 'dismiss_runaway_entity'
					| 'update_echidna_metric_source'
					| 'update_echidna_metric_source_name'
					| 'update_echidna_metric_tag_or_description'
					| 'update_echidna_assignment_source'
					| 'update_echidna_assignment_source_name'
					| 'update_echidna_assignment_source_loading_window'
					| 'update_echidna_entity_property_source'
					| 'update_echidna_entity_property_source_name'
					| 'update_echidna_source_owner'
					| 'update_precommit_hook'
					| 'load_echidna_pulse'
					| 'load_echidna_autotune_pulse'
					| 'load_echidna_assignment_source'
					| 'set_echidna_schedule_hour'
					| 'echidna_drop_tables'
					| 'upsert_user_role'
					| 'delete_user_role'
					| 'sdk_key_update_target_app'
					| 'set_gate_analytics_enabled_by_default'
					| 'set_dynamic_config_analytics_enabled_by_default'
					| 'set_gate_analytics_0_100_exposures_enabled'
					| 'update_bv3_subscription'
					| 'upsert_experiment_settings'
					| 'upsert_gate_settings'
					| 'sdk_key_update_review_bypass'
					| 'sdk_key_update_scopes'
					| 'user_login'
					| 'param_store_create'
					| 'param_store_update'
					| 'set_bv3_plan_type'
					| 'set_echidna_project_pulse_schedule'
					| 'set_echidna_project_metric_schedule'
					| 'set_company_default_user_role'
					| 'set_company_session_replay_sampling_rate'
					| 'set_company_session_replay_settings'
					| 'cancel_echidna_dag'
					| 'set_require_target_app_for_new_entity'
					| 'set_default_target_apps_for_new_entity'
					| 'add_segments_of_interest_property'
					| 'delete_segments_of_interest_property'
					| 'add_srm_debugger_custom_dimension'
					| 'delete_srm_debugger_custom_dimension'
					| 'param_store_delete'
					| 'param_store_update_owners'
					| 'create_statsig_proxy'
					| 'update_echidna_assignment_source_is_verified'
					| 'update_echidna_metric_source_is_verified'
					| 'update_echidna_entity_property_source_is_verified'
					| 'update_echidna_source_is_verified'
					| 'set_automated_bot_removals'
					| 'pulse_results_export'
					| 'update_company_auto_capture_settings'
					| 'update_company_experiment_exclusion_segment'
					| 'set_stop_new_assignment_toggle'
					| 'set_stop_experiment_enabled'
					| 'update_company_remove_default_gates_setting'
					| 'set_whn_results_export_setting'
					| 'set_exposure_logging_setting'
					| 'update_experiment_quality_score_settings'
					| 'update_default_bayesian_prior_settings'
					| 'update_experiment_salt'
					| 'update_precommit_webhook_key'
					| 'set_whn_table_ttls'
					| 'set_id_resolution_inferred_id'
					| 'set_id_resolution_labeled_id'
					| 'add_session_recordings_to_playlist'
					| 'delete_session_recordings_from_playlist'
					| 'delete_session_replay_playlist'
					| 'backfill_metric_results'
					| 'cancel_metric_backfills'
					| 'configure_organization_mcp_ema'
					| 'archive_org_project'
					| 'update_ai_assistance_enabled'
					| 'update_ai_business_context'
					| 'org_api_key_regenerate'
					| 'org_api_key_activate'
					| 'org_api_key_deactivate'
					| 'update_experiment_ai_settings'
					| 'update_experiment_ai_advisor_settings'
					| 'update_ai_config_ai_advisor_settings'
					| 'upsert_ai_config_eval_groups'
					| 'edit_ai_config_targeting_rules'
					| 'upsert_user_store_client_targeting_properties'
					| 'set_ai_config_baseline_version'
					| 'verify_dashboard'
					| 'set_first_exposure_user_store_default'
					| 'scheduled_rollout_template_create'
					| 'scheduled_rollout_template_update'
					| 'scheduled_rollout_template_delete'
					| 'set_ai_provider_api_keys'
					| 'experiment_schedule_allocation_change'
					| 'experiment_rollout_allocation_change'
					| 'gate_stale_status_update'
					| 'dynamic_config_stale_status_update'
					| 'rollout_plan_create'
					| 'rollout_plan_update'
					| 'rollout_plan_delete'
					| 'experiment_partial_pause_assignment'
					| 'experiment_stop_partial_pause_assignment'
					| 'experiment_update_partial_pause_assignment'
					| 'update_experiment_quality_score_criteria'
					| 'setup_external_opt_in'
			  >;
		/** Expected valid date in the form of YYYY-MM-DD. Defaults to 90 days before endDate. If both dates are omitted, the endpoint searches the last 90 days. */
		startDate?: string;
		/** Expected valid date in the form of YYYY-MM-DD. Defaults to today. If both dates are omitted, the endpoint searches the last 90 days. */
		endDate?: string;
		/** Expected Unix timestamp in milliseconds. Searches within the provided date range, or the endpoint default date range when no date range is specified, and further filters to the specified time range. When both startTime and endTime are provided, the time range must be less than 7 days. Useful for… */
		startTime?: string | number;
		/** Expected Unix timestamp in milliseconds. Searches within the provided date range, or the endpoint default date range when no date range is specified, and further filters to the specified time range. When both startTime and endTime are provided, the time range must be less than 7 days. Useful for… */
		endTime?: string | number;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'autotunes.create': {
		/** A brief summary of what the autotune is being used for. */
		description?: string;
		/** An array of Variant objects. */
		variants: Array<{
			/** Variant name */
			name: string;
			/** Variant JSON data */
			json: StatsigJsonValue;
			/** Percent of traffic for this variant. Omit `size` and Autotune allocates traffic. Sending `size` returns 401 unless custom group sizes are enabled for the project. */
			size?: number;
		}>;
		/** The event you are trying to optimize for. */
		successEvent: string;
		/** The value that should come with the event for it to be considered successful. */
		successEventValue?: string;
		/** The initial time period where Autotune will equally split the traffic. */
		explorationWindow:
			| '1hr'
			| '24hr'
			| '48hr'
			| '168hr'
			| '336hr'
			| '1'
			| '24'
			| '48'
			| '168'
			| '336'
			| '1hrs'
			| '24hrs'
			| '48hrs'
			| '168hrs'
			| '336hrs';
		/** The maximum duration between the exposure and success event that counts as a success. */
		attributionWindow:
			| '1hr'
			| '2hr'
			| '4hr'
			| '24hr'
			| '1hrs'
			| '2hrs'
			| '4hrs'
			| '24hrs'
			| '1'
			| '2'
			| '4'
			| '24';
		/** Time unit of attribution window */
		attributionWindowUnit?: 'min' | 'hour' | 'day';
		/** Exploration window rate */
		explorationWindowRate?: number;
		/** Long term exploration allocation */
		longtermExplorationAllocation?: number;
		/** The "probability of best" threshold a variant needs to achieve for Autotune to declare it the winner, stop collecting data, and direct all traffic. */
		winnerThreshold: '80%' | '90%' | '95%' | '98%' | '99%';
		/** Metadata field containing the numeric value to optimize for. If this field is null, autotune optimizes for the existence of a follow-up event. This is only used for contextual autotunes. */
		metadataField?: string;
		/** Whether to optimize for an increase or decrease in the metadata field value. Default is true. This is only used for contextual autotunes. */
		higherIsBetter?: boolean;
		/** Makes this autotune contextual */
		isContextual?: boolean;
		/** Warehouse-native metric source that supplies success data. Accepts the source `id` or `name`. The response returns the source `id`. */
		metricSourceID?: string;
		/** Linked experiment to measure the success of the Autotune */
		linkedExperimentName?: string;
		/** Autotune goal */
		goalRichText?: string;
		/** Optimize for event occurrence vs value */
		optimizationParameter?: 'occurrence' | 'value';
		/** Metric source column to optimize for */
		valueColumn?: string;
		/** List of features that should be included in the analysis */
		featureList?: Array<string>;
		/** Features to exclude from contextual Autotune analysis, even if included in `featureList`. Omit to leave unchanged on update, or send `[]` to clear the list. */
		excludedFeatureList?: Array<string>;
		/** The name that was originally given to the autotune on creation but formatted as an ID ("A Autotune" -> "a_autotune"). */
		name: string;
		/** idType of the autotune (userID, stableID, or a customID). Defaults to userID if not provided */
		idType?: string;
	};
	'autotunes.delete': {
		/** id */
		id: string;
	};
	'autotunes.get': {
		/** id */
		id: string;
	};
	'autotunes.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'autotunes.makeDecision.replace': {
		/** id */
		id: string;
		/** The reason for making the decision to update the experiment status */
		decisionReason: string;
		/** Indicates whether to remove targeting from the experiment */
		removeTargeting?: boolean;
		/** Integer percentage of users to hold back when shipping with holdback. Must be an integer between 0 and 50 (inclusive): the launched group size is computed as 100 - holdout * 2, so values above 50 would produce a negative-sized launched group. When set, the experiment remains live with a holdback… */
		holdout?: number;
	};
	'autotunes.overrides.create': {
		/** id */
		id: string;
		/** Array of autotune overrides, each specifying type, ID, and variant ID. */
		overrides: Array<{
			type: 'gate' | 'segment';
			/** The id of the segment or gate */
			id: string;
			/** The autotune variant which user will be forced into */
			groupID: string;
			/** Optional environment designation (e.g., production, staging) for the autotune. */
			environment?: string | null;
		}>;
		/** Array of user ID overrides, specifying which users to force into autotune variants. */
		userIDOverrides: Array<{
			/** The autotune variant the user will be forced into. */
			groupID: string;
			/** Array of user IDs to be assigned to the specified autotune variant. */
			ids: Array<string>;
			/** Optional environment designation (e.g., production, staging) for the autotune. */
			environment?: string | null;
			/** Optional type of unit for the autotune, defining the scope of the override. */
			unitType?: string | null;
		}>;
	};
	'autotunes.overrides.delete': {
		/** id */
		id: string;
	};
	'autotunes.overrides.get': {
		/** id */
		id: string;
	};
	'autotunes.overrides.update': {
		/** id */
		id: string;
		/** Array of autotune overrides, each specifying type, ID, and variant ID. */
		overrides: Array<{
			type: 'gate' | 'segment';
			/** The id of the segment or gate */
			id: string;
			/** The autotune variant which user will be forced into */
			groupID: string;
			/** Optional environment designation (e.g., production, staging) for the autotune. */
			environment?: string | null;
		}>;
		/** Array of user ID overrides, specifying which users to force into autotune variants. */
		userIDOverrides: Array<{
			/** The autotune variant the user will be forced into. */
			groupID: string;
			/** Array of user IDs to be assigned to the specified autotune variant. */
			ids: Array<string>;
			/** Optional environment designation (e.g., production, staging) for the autotune. */
			environment?: string | null;
			/** Optional type of unit for the autotune, defining the scope of the override. */
			unitType?: string | null;
		}>;
	};
	'autotunes.overridesConditional.delete': {
		/** Autotune name */
		id: string;
		/** Override type */
		type: 'gate' | 'segment';
		/** Name of the gate or segment being overridden */
		name: string;
		/** The autotune variant name the override targets */
		groupID: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'autotunes.overridesUserID.delete': {
		/** Autotune name */
		id: string;
		/** User ID to remove from the override */
		userID: string;
		/** The autotune variant name the override targets */
		groupID: string;
		/** The unit type of the override. Defaults to the autotune unit type when omitted. */
		unitType?: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'autotunes.replace': {
		/** id */
		id: string;
		/** A brief summary of what the autotune is being used for. */
		description?: string;
		/** An array of Variant objects. */
		variants: Array<{
			/** Variant name */
			name: string;
			/** Variant JSON data */
			json: StatsigJsonValue;
			/** Percent of traffic for this variant. Omit `size` and Autotune allocates traffic. Sending `size` returns 401 unless custom group sizes are enabled for the project. */
			size?: number;
		}>;
		/** The event you are trying to optimize for. */
		successEvent: string;
		/** The value that should come with the event for it to be considered successful. */
		successEventValue?: string;
		/** The initial time period where Autotune will equally split the traffic. */
		explorationWindow:
			| '1hr'
			| '24hr'
			| '48hr'
			| '168hr'
			| '336hr'
			| '1'
			| '24'
			| '48'
			| '168'
			| '336'
			| '1hrs'
			| '24hrs'
			| '48hrs'
			| '168hrs'
			| '336hrs';
		/** The maximum duration between the exposure and success event that counts as a success. */
		attributionWindow:
			| '1hr'
			| '2hr'
			| '4hr'
			| '24hr'
			| '1hrs'
			| '2hrs'
			| '4hrs'
			| '24hrs'
			| '1'
			| '2'
			| '4'
			| '24';
		/** Time unit of attribution window */
		attributionWindowUnit?: 'min' | 'hour' | 'day';
		/** Exploration window rate */
		explorationWindowRate?: number;
		/** Long term exploration allocation */
		longtermExplorationAllocation?: number;
		/** The "probability of best" threshold a variant needs to achieve for Autotune to declare it the winner, stop collecting data, and direct all traffic. */
		winnerThreshold: '80%' | '90%' | '95%' | '98%' | '99%';
		/** Metadata field containing the numeric value to optimize for. If this field is null, autotune optimizes for the existence of a follow-up event. This is only used for contextual autotunes. */
		metadataField?: string;
		/** Whether to optimize for an increase or decrease in the metadata field value. Default is true. This is only used for contextual autotunes. */
		higherIsBetter?: boolean;
		/** Whether this is a contextual autotune */
		isContextual?: boolean;
		/** Warehouse-native metric source that supplies success data. Accepts the source `id` or `name`. The response returns the source `id`. */
		metricSourceID?: string;
		/** Linked experiment to measure the success of the Autotune */
		linkedExperimentName?: string;
		/** Autotune goal */
		goalRichText?: string;
		/** Optimize for event occurrence vs value */
		optimizationParameter?: 'occurrence' | 'value';
		/** Metric source column to optimize for */
		valueColumn?: string;
		/** List of features that should be included in the analysis */
		featureList?: Array<string>;
		/** Features to exclude from contextual Autotune analysis, even if included in `featureList`. Omit to leave unchanged on update, or send `[]` to clear the list. */
		excludedFeatureList?: Array<string>;
	};
	'autotunes.reset': {
		/** id */
		id: string;
	};
	'autotunes.reviews.create': {
		id: string;
		/** The kind of autotune change the review proposes. */
		type:
			| 'start'
			| 'scheduled_start'
			| 'scheduled_start_edit'
			| 'reallocate'
			| 'make_decision'
			| 'delete'
			| 'disable_reviews_locally';
		/** Human-readable description of the proposed change. Optional; recorded empty when omitted. */
		description?: string;
		/** User IDs to request review from. */
		reviewer_ids?: Array<string>;
		/** Reviewer group IDs to request review from. */
		reviewer_group_ids?: Array<string>;
		/** Optional reason recorded with the change, applied when committed (e.g. reset / decision reason). */
		reason?: string;
		/** For `make_decision`: the group to ship. Required. */
		winning_group_id?: string;
		/** For `make_decision`: drop targeting on ship (default false). */
		remove_targeting?: boolean;
		/** For `make_decision`: drop overrides on ship (default false). */
		remove_overrides?: boolean;
		/** For `start`: optional scheduled start date. */
		start_date?: string;
		/** For `scheduled_start`: epoch-ms time to schedule the start. Required. */
		start_time?: number;
		/** For `scheduled_start_edit`: epoch-ms time to reschedule the start to. Required. */
		new_time?: number;
	};
	'autotunes.reviews.delete': {
		id: string;
		reviewID: string;
	};
	'autotunes.reviews.get': {
		id: string;
		reviewID: string;
	};
	'autotunes.reviews.list': {
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'autotunes.reviews.replace': {
		id: string;
		reviewID: string;
		/** New description. Omit to keep the current value. */
		description?: string;
		/** Replacement reviewer user IDs. Omit to keep the current set. */
		reviewer_ids?: Array<string>;
		/** Replacement reviewer group IDs. Omit to keep the current set. */
		reviewer_group_ids?: Array<string>;
	};
	'autotunes.reviewsApprove.replace': {
		id: string;
		reviewID: string;
		/** Optional comment recorded with the approval. */
		reason?: string;
	};
	'autotunes.reviewsCommit.replace': {
		id: string;
		reviewID: string;
	};
	'autotunes.reviewsReject.replace': {
		id: string;
		reviewID: string;
		/** Required reason for rejecting the review. */
		reason: string;
	};
	'autotunes.scheduleStart.create': {
		/** id */
		id: string;
		/** Unix timestamp (in milliseconds) to schedule the experiment to start */
		scheduledTime: number;
	};
	'autotunes.start': {
		/** id */
		id: string;
	};
	'autotunes.team.replace': {
		id: string;
		/** Assigns an existing team in your project. Set `null` to remove the team, unless your project requires teams. */
		teamID: string | null;
	};
	'autotunes.update': {
		/** id */
		id: string;
		/** A brief summary of what the autotune is being used for. */
		description?: string;
		/** An array of Variant objects. */
		variants?: Array<{
			/** Variant name */
			name: string;
			/** Variant JSON data */
			json: StatsigJsonValue;
			/** Percent of traffic for this variant. Omit `size` and Autotune allocates traffic. Sending `size` returns 401 unless custom group sizes are enabled for the project. */
			size?: number;
		}>;
		/** The event you are trying to optimize for. */
		successEvent?: string;
		/** The value that should come with the event for it to be considered successful. */
		successEventValue?: string;
		/** The initial time period where Autotune will equally split the traffic. */
		explorationWindow?:
			| '1hr'
			| '24hr'
			| '48hr'
			| '168hr'
			| '336hr'
			| '1'
			| '24'
			| '48'
			| '168'
			| '336'
			| '1hrs'
			| '24hrs'
			| '48hrs'
			| '168hrs'
			| '336hrs';
		/** The maximum duration between the exposure and success event that counts as a success. */
		attributionWindow?:
			| '1hr'
			| '2hr'
			| '4hr'
			| '24hr'
			| '1hrs'
			| '2hrs'
			| '4hrs'
			| '24hrs'
			| '1'
			| '2'
			| '4'
			| '24';
		/** Time unit of attribution window */
		attributionWindowUnit?: 'min' | 'hour' | 'day';
		/** Exploration window rate */
		explorationWindowRate?: number;
		/** Long term exploration allocation */
		longtermExplorationAllocation?: number;
		/** The "probability of best" threshold a variant needs to achieve for Autotune to declare it the winner, stop collecting data, and direct all traffic. */
		winnerThreshold?: '80%' | '90%' | '95%' | '98%' | '99%';
		/** Metadata field containing the numeric value to optimize for. If this field is null, autotune optimizes for the existence of a follow-up event. This is only used for contextual autotunes. */
		metadataField?: string;
		/** Whether to optimize for an increase or decrease in the metadata field value. Default is true. This is only used for contextual autotunes. */
		higherIsBetter?: boolean;
		/** Whether this is a contextual autotune */
		isContextual?: boolean;
		/** Warehouse-native metric source that supplies success data. Accepts the source `id` or `name`. The response returns the source `id`. */
		metricSourceID?: string;
		/** Linked experiment to measure the success of the Autotune */
		linkedExperimentName?: string;
		/** Autotune goal */
		goalRichText?: string;
		/** Optimize for event occurrence vs value */
		optimizationParameter?: 'occurrence' | 'value';
		/** Metric source column to optimize for */
		valueColumn?: string;
		/** List of features that should be included in the analysis */
		featureList?: Array<string>;
		/** Features to exclude from contextual Autotune analysis, even if included in `featureList`. Omit to leave unchanged on update, or send `[]` to clear the list. */
		excludedFeatureList?: Array<string>;
	};
	'changeValidation.create': {
		reviewID: string;
		creationValidationAttemptID?: string;
		validated: boolean;
		message?: string;
		debugLinks?: Array<{
			title: string;
			url: string;
		}>;
		releasePipelineIDForCommit?: string | null;
	};
	'changeValidation.message.update': {
		reviewID: string;
		creationValidationAttemptID?: string;
		message?: string;
	};
	'company.list': Record<string, never>;
	'dashboards.create': {
		name: string;
		description?: string;
		defaults?: {
			date?: StatsigDashboardSharedSchema10Input;
			granularity?: 'auto' | 'daily' | 'weekly' | 'monthly';
		} | null;
		widgets?: Array<StatsigDashboardSharedSchema1Input>;
	};
	'dashboards.get': {
		/** id */
		id: string;
		view?: 'legacy' | 'editable' | 'references';
		widget_id?: string;
		revision?: string;
		cursor?: string;
		limit?: number;
	};
	'dashboards.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Filter dashboards by name using a partial match. */
		search?: string;
	};
	'dashboards.update': {
		/** id */
		id: string;
		/** Include the `revision` returned by an editable or references read. Read the dashboard again after a revision conflict. */
		revision: string;
		name?: string;
		/** Set an empty string to clear the dashboard description. */
		description?: string;
		/** Update only the supplied defaults. Set `null` to reset to 30 days and daily granularity. */
		defaults?: {
			date?: StatsigDashboardSharedSchema10Input;
			granularity?: 'auto' | 'daily' | 'weekly' | 'monthly';
		} | null;
	};
	'dashboards.widgets.create': {
		/** id */
		id: string;
		widgets: Array<StatsigDashboardSharedSchema1Input>;
		/** Reject the append if this revision no longer matches the dashboard. */
		revision?: string;
		defaults?: {
			date?: StatsigDashboardSharedSchema10Input;
			granularity?: 'auto' | 'daily' | 'weekly' | 'monthly';
		} | null;
		max_cols?: number;
	};
	'dashboards.widgets.delete': {
		/** dashboard id */
		id: string;
		/** widget id */
		widgetId: string;
		/** Include the `revision` returned by an editable or references read. Read the dashboard again after a revision conflict. */
		revision: string;
	};
	'dashboards.widgets.replace': {
		/** id */
		id: string;
		/** Include the `revision` returned by an editable or references read. Read the dashboard again after a revision conflict. */
		revision: string;
		/** Provide the complete final list. Use `{ "id": "widget_id" }` to preserve a widget without resending its definition. */
		widgets: Array<
			| StatsigDashboardSharedSchema1Input
			| StatsigDashboardSharedSchema12Input
			| {
					id: string;
			  }
		>;
		/** List exactly the existing widget IDs omitted from `widgets`. Omission alone never confirms deletion. */
		delete_widget_ids?: Array<string>;
		defaults?: {
			date?: StatsigDashboardSharedSchema10Input;
			granularity?: 'auto' | 'daily' | 'weekly' | 'monthly';
		} | null;
		max_cols?: number;
	};
	'dashboards.widgets.update': {
		/** dashboard id */
		id: string;
		/** widget id */
		widgetId: string;
		/** Include the `revision` returned by an editable or references read. Read the dashboard again after a revision conflict. */
		revision: string;
		widget:
			| (
					| StatsigDashboardSharedSchema1Input
					| StatsigDashboardSharedSchema12Input
			  )
			| {
					width?: number;
					height?: number;
					id?: string;
					description?: string;
					color?: string | null;
					layout?: {
						row: number;
						column: number;
					};
					date_range?: {
						start_ds?: string | null;
						end_ds?: string | null;
						start_offset_days?: number | null;
						end_offset_days?: number | null;
					} | null;
					type?:
						| 'text'
						| 'header'
						| 'timeseries'
						| 'drilldown'
						| 'funnel'
						| 'unsupported';
					title?: string;
					content?: string;
					/** Replace the complete query. Arrays replace existing arrays rather than merging by position. */
					query?:
						| StatsigDashboardSharedSchema8Input
						| StatsigDashboardSharedSchema9Input
						| StatsigDashboardSharedSchema6Input;
			  };
	};
	'dashboards.widgetsResults.get': {
		/** dashboard id */
		id: string;
		/** widget id */
		widgetId: string;
		/** Whether sampling should be enabled for this results query. Defaults to true. */
		sampling_enabled?: boolean;
	};
	'dynamicConfigs.archive.replace': {
		/** id */
		id: string;
		forceArchive?: boolean;
		/** The reason for archiving the gate */
		archiveReason?: string;
	};
	'dynamicConfigs.create': {
		/** The dynamic config display name */
		name: string;
		/** Is the dynamic config enabled */
		isEnabled?: boolean;
		description?: string;
		/** An array of Rule objects */
		rules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage?: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			returnValue?: Record<string, StatsigJsonValue>;
			returnValueJson5?: string;
			variants?: Array<{
				id?: string;
				name: string;
				passPercentage: number;
				returnValue?: Record<string, StatsigJsonValue>;
				returnValueJson5?: string;
			}>;
		}>;
		/** The fallback JSON object when no rules are triggered */
		defaultValue?: Record<string, StatsigJsonValue>;
		/** Can include comments. If provided with defaultValue, must parse to the same JSON */
		defaultValueJson5?: string;
		/** The type of ID which the dynamic config is based on. */
		idType?: string;
		/** The list of tag names attached to the dynamic config */
		tags?: Array<string>;
		creatorID?: string | null;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		creatorEmail?: string | null;
		/** A schema using JSON Schema Draft 2020-12 to enforce return values of this dynamic config's rules. */
		schema?: string | null;
		/** `schema` except with Json5 comments. Optional and should parse to same json as `schema`. */
		schemaJson5?: string | null;
		targetApps?: string | Array<string>;
		/** The team name associated with the dynamic config, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the dynamic config, Enterprise only. */
		teamID?: string | null;
		/** The release pipeline ID associated with the dynamic config */
		releasePipelineID?: string | null;
		/** The dynamic config name ID */
		id?: string;
		isTemplate?: boolean;
	};
	'dynamicConfigs.delete': {
		/** id */
		id: string;
	};
	'dynamicConfigs.disable': {
		/** id */
		id: string;
	};
	'dynamicConfigs.eligibleReviewers.get': {
		/** id */
		id: string;
	};
	'dynamicConfigs.enable': {
		/** id */
		id: string;
	};
	'dynamicConfigs.get': {
		/** id */
		id: string;
	};
	'dynamicConfigs.list': {
		/** The release pipeline ID associated with the dynamic config */
		releasePipelineID?: string | null;
		/** Filter by team ID */
		teamID?: string;
		/** Filter by target app ID */
		targetAppID?: string;
		/** Filter by lifecycle type (TEMPORARY, PERMANENT, or STALE). Results depend on the nightly stale detection batch job having run. */
		type?: 'TEMPORARY' | 'PERMANENT' | 'STALE';
		/** Filter by stale classification reason. Results depend on the nightly stale detection batch job having run. */
		typeReason?:
			| 'NONE'
			| 'STALE_PROBABLY_DEAD_CHECK'
			| 'STALE_NO_RULES'
			| 'STALE_PROBABLY_FORGOTTEN'
			| 'STALE_PROBABLY_LAUNCHED'
			| 'STALE_PROBABLY_UNLAUNCHED';
		/** Name of the creator. */
		creatorName?: string | null;
		/** ID of the user who created the entity. */
		creatorID?: string | null;
		/** Filter by tags */
		tags?: string | Array<string>;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'dynamicConfigs.replace': {
		/** id */
		id: string;
		/** Skips persisting updates to the entity (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Optional name for the configuration. */
		name?: string;
		/** Is the dynamic config enabled */
		isEnabled: boolean;
		/** A brief summary of what the dynamic config is being used for */
		description: string;
		/** An array of Rule objects */
		rules: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage?: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			returnValue?: Record<string, StatsigJsonValue>;
			returnValueJson5?: string;
			variants?: Array<{
				id?: string;
				name: string;
				passPercentage: number;
				returnValue?: Record<string, StatsigJsonValue>;
				returnValueJson5?: string;
			}>;
		}>;
		/** The fallback JSON object when no rules are triggered */
		defaultValue?: Record<string, StatsigJsonValue>;
		/** Can include comments. If provided with defaultValue, must parse to the same JSON */
		defaultValueJson5?: string;
		/** The type of ID which the dynamic config is based on. */
		idType?: string;
		/** The list of tag names attached to the dynamic config */
		tags?: Array<string>;
		creatorID?: string | null;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		creatorEmail?: string | null;
		/** A schema using JSON Schema Draft 2020-12 to enforce return values of this dynamic config's rules. */
		schema?: string | null;
		/** `schema` except with Json5 comments. Optional and should parse to same json as `schema`. */
		schemaJson5?: string | null;
		targetApps?: string | Array<string>;
		/** The team name associated with the dynamic config, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the dynamic config, Enterprise only. */
		teamID?: string | null;
		/** The release pipeline ID associated with the dynamic config */
		releasePipelineID?: string | null;
		/** Set to PERMANENT to mark this config as long-lived, or TEMPORARY to unmark it. Only honored on the update endpoints; this field is ignored when creating a config. */
		type?: 'PERMANENT' | 'TEMPORARY';
	};
	'dynamicConfigs.reviews.create': {
		id: string;
		/** Human-readable description of the proposed change. */
		description: string;
		/** User IDs to request review from. */
		reviewer_ids?: Array<string>;
		/** Reviewer group IDs to request review from. */
		reviewer_group_ids?: Array<string>;
		/** The proposed change. Provide exactly one change slot: the content bundle (`rules` and/or `default_value`), one verb/metadata field, or `restore`. */
		change: {
			/** Proposed full rule set for the dynamic config. Same shape as the DC update contract. */
			rules?: Array<{
				/** The name of this rule. */
				name: string;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage?: number;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string;
				returnValue?: Record<string, StatsigJsonValue>;
				returnValueJson5?: string;
				variants?: Array<{
					id?: string;
					name: string;
					passPercentage: number;
					returnValue?: Record<string, StatsigJsonValue>;
					returnValueJson5?: string;
				}>;
			}>;
			/** Proposed default value for the dynamic config as a JSON object. */
			default_value?: Record<string, StatsigJsonValue>;
			/** Proposed enabled state for the dynamic config. An explicit target, not a toggle. */
			is_enabled?: boolean;
			/** Proposed archived state for the dynamic config. `true` archives, `false` unarchives. */
			is_archived?: boolean;
			/** Delete the dynamic config. Set to `true`. */
			delete?: true;
			/** Re-randomize the dynamic config's salt. Set to `true`. */
			resalt?: true;
			/** Stop requiring review on this dynamic config. Set to `true`. */
			disable_reviews_locally?: true;
			/** Revert to a prior committed snapshot (review type `rules`). */
			restore?: {
				/** Snapshot ID (SUID) of the committed historical state to restore. */
				snapshot_id: string;
			};
			/** Set or clear the dynamic config's release pipeline (review type `update_release_pipeline`). Pass a pipeline ID to attach, or `null` to detach. */
			release_pipeline_id?: string | null;
			/** Change the dynamic config's primary unit ID type (review type `edit_id_type`). */
			id_type?: string;
			/** Whether this dynamic config's reviews may be self-approved (review type `update_allow_self_approval`). */
			allow_self_approval?: boolean;
			/** Replace the dynamic config's target applications (review type `update_target_applications`). */
			target_app_ids?: Array<string>;
			/** Set who may review this dynamic config (review type `allowed_reviewers`). */
			allowed_reviewers?: {
				/** User IDs allowed to review. Replaces the existing set. */
				user_ids?: Array<string>;
				/** Reviewer group IDs allowed to review. Replaces the existing set. */
				group_ids?: Array<string>;
			};
		};
	};
	'dynamicConfigs.reviews.delete': {
		id: string;
		reviewID: string;
	};
	'dynamicConfigs.reviews.get': {
		id: string;
		reviewID: string;
	};
	'dynamicConfigs.reviews.list': {
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'dynamicConfigs.reviews.replace': {
		id: string;
		reviewID: string;
		/** Updated human-readable description of the proposed change. */
		description?: string;
		/** Replacement set of user IDs to request review from. Replaces the existing set. */
		reviewer_ids?: Array<string>;
		/** Replacement set of reviewer group IDs to request review from. Replaces the existing set. */
		reviewer_group_ids?: Array<string>;
		/** The proposed change. Provide exactly one change slot: the content bundle (`rules` and/or `default_value`), one verb/metadata field, or `restore`. */
		change?: {
			/** Proposed full rule set for the dynamic config. Same shape as the DC update contract. */
			rules?: Array<{
				/** The name of this rule. */
				name: string;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage?: number;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string;
				returnValue?: Record<string, StatsigJsonValue>;
				returnValueJson5?: string;
				variants?: Array<{
					id?: string;
					name: string;
					passPercentage: number;
					returnValue?: Record<string, StatsigJsonValue>;
					returnValueJson5?: string;
				}>;
			}>;
			/** Proposed default value for the dynamic config as a JSON object. */
			default_value?: Record<string, StatsigJsonValue>;
			/** Proposed enabled state for the dynamic config. An explicit target, not a toggle. */
			is_enabled?: boolean;
			/** Proposed archived state for the dynamic config. `true` archives, `false` unarchives. */
			is_archived?: boolean;
			/** Delete the dynamic config. Set to `true`. */
			delete?: true;
			/** Re-randomize the dynamic config's salt. Set to `true`. */
			resalt?: true;
			/** Stop requiring review on this dynamic config. Set to `true`. */
			disable_reviews_locally?: true;
			/** Revert to a prior committed snapshot (review type `rules`). */
			restore?: {
				/** Snapshot ID (SUID) of the committed historical state to restore. */
				snapshot_id: string;
			};
			/** Set or clear the dynamic config's release pipeline (review type `update_release_pipeline`). Pass a pipeline ID to attach, or `null` to detach. */
			release_pipeline_id?: string | null;
			/** Change the dynamic config's primary unit ID type (review type `edit_id_type`). */
			id_type?: string;
			/** Whether this dynamic config's reviews may be self-approved (review type `update_allow_self_approval`). */
			allow_self_approval?: boolean;
			/** Replace the dynamic config's target applications (review type `update_target_applications`). */
			target_app_ids?: Array<string>;
			/** Set who may review this dynamic config (review type `allowed_reviewers`). */
			allowed_reviewers?: {
				/** User IDs allowed to review. Replaces the existing set. */
				user_ids?: Array<string>;
				/** Reviewer group IDs allowed to review. Replaces the existing set. */
				group_ids?: Array<string>;
			};
		};
	};
	'dynamicConfigs.reviewsApprove.replace': {
		id: string;
		reviewID: string;
		/** Optional comment recorded with the approval. */
		reason?: string;
	};
	'dynamicConfigs.reviewsCommit.replace': {
		id: string;
		reviewID: string;
		/** Skip the configured pre-commit webhook and apply the reviewed change immediately. Personal keys require the `bypass_precommit_webhook` permission. An omitted value bypasses automatically for ownerless `omni_read_write` Console API keys; set to `false` to run the configured webhook workflow. */
		bypass_webhook?: boolean;
	};
	'dynamicConfigs.reviewsReject.replace': {
		id: string;
		reviewID: string;
		/** Required reason for rejecting the review. */
		reason: string;
	};
	'dynamicConfigs.rule.delete': {
		/** Dynamic Config ID */
		id: string;
		/** Rule ID */
		ruleId: string;
	};
	'dynamicConfigs.rule.get': {
		/** Dynamic Config ID */
		id: string;
		/** Rule ID */
		ruleId: string;
	};
	'dynamicConfigs.rule.update': {
		/** Dynamic Config ID */
		id: string;
		/** Rule ID */
		ruleId: string;
		/** Skips persisting updates to the entity (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** The name of this rule. */
		name?: string;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?:
				| 'any'
				| 'none'
				| 'any_case_sensitive'
				| 'none_case_sensitive'
				| 'str_contains_any'
				| 'str_contains_none'
				| 'gt'
				| 'lt'
				| 'lte'
				| 'gte'
				| 'version_gt'
				| 'version_lt'
				| 'version_gte'
				| 'version_lte'
				| 'version_eq'
				| 'after'
				| 'before'
				| 'on'
				| 'is_null'
				| 'is_not_null'
				| 'str_matches'
				| 'encoded_any'
				| 'array_contains_any'
				| 'array_contains_none'
				| 'array_contains_all'
				| 'not_array_contains_all';
			field?: string | null;
			customID?: string | null;
			type:
				| 'app_version'
				| 'browser_name'
				| 'browser_version'
				| 'country'
				| 'custom_field'
				| 'email'
				| 'environment_tier'
				| 'fails_gate'
				| 'fails_segment'
				| 'ip_address'
				| 'locale'
				| 'os_name'
				| 'os_version'
				| 'passes_gate'
				| 'passes_segment'
				| 'public'
				| 'time'
				| 'unit_id'
				| 'user_id'
				| 'user_agent'
				| 'url'
				| 'javascript'
				| 'device_model'
				| 'target_app'
				| 'experiment_group';
		}>;
		environments?: Array<string> | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string;
		returnValue?: Record<string, StatsigJsonValue>;
		returnValueJson5?: string;
		variants?: Array<{
			id?: string;
			name: string;
			passPercentage: number;
			returnValue?: Record<string, StatsigJsonValue>;
			returnValueJson5?: string;
		}>;
	};
	'dynamicConfigs.rules.get': {
		/** id */
		id: string;
	};
	'dynamicConfigs.unarchive.replace': {
		/** id */
		id: string;
		/** The reason for unarchiving the gate */
		unarchiveReason?: string;
	};
	'dynamicConfigs.update': {
		/** id */
		id: string;
		/** Skips persisting updates to the entity (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Optional name for the configuration. */
		name?: string;
		/** Is the dynamic config enabled */
		isEnabled?: boolean;
		/** A brief summary of what the dynamic config is being used for */
		description?: string;
		/** An array of Rule objects */
		rules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage?: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			returnValue?: Record<string, StatsigJsonValue>;
			returnValueJson5?: string;
			variants?: Array<{
				id?: string;
				name: string;
				passPercentage: number;
				returnValue?: Record<string, StatsigJsonValue>;
				returnValueJson5?: string;
			}>;
		}>;
		/** The fallback JSON object when no rules are triggered */
		defaultValue?: Record<string, StatsigJsonValue>;
		/** Can include comments. If provided with defaultValue, must parse to the same JSON */
		defaultValueJson5?: string;
		/** The type of ID which the dynamic config is based on. */
		idType?: string;
		/** The list of tag names attached to the dynamic config */
		tags?: Array<string>;
		creatorID?: string | null;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		creatorEmail?: string | null;
		/** A schema using JSON Schema Draft 2020-12 to enforce return values of this dynamic config's rules. */
		schema?: string | null;
		/** `schema` except with Json5 comments. Optional and should parse to same json as `schema`. */
		schemaJson5?: string | null;
		targetApps?: string | Array<string>;
		/** The team name associated with the dynamic config, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the dynamic config, Enterprise only. */
		teamID?: string | null;
		/** The release pipeline ID associated with the dynamic config */
		releasePipelineID?: string | null;
		/** Set to PERMANENT to mark this config as long-lived, or TEMPORARY to unmark it. Only honored on the update endpoints; this field is ignored when creating a config. */
		type?: 'PERMANENT' | 'TEMPORARY';
	};
	'dynamicConfigs.versions.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Only return versions last modified on or after this date. Expected valid date in the form of YYYY-MM-DD */
		startDate?: string;
		/** Only return versions last modified on or before this date, inclusive. Expected valid date in the form of YYYY-MM-DD */
		endDate?: string;
	};
	'environments.create': {
		environments: Array<{
			/** The name of the environment. */
			name: string;
			/** A unique identifier for the environment. If not provided, the associated environment will be treated as a newly created environment. */
			id?: string;
			/** Whether the environment is production. */
			isProduction: boolean;
			/** Whether the environment requires review. */
			requiresReview: boolean;
			/** The ID of the review group that the environment requires review from. */
			requiredReviewGroupID?: string;
			/** Whether the environment requires a release pipeline. */
			requiresReleasePipeline: boolean;
		}>;
	};
	'environments.list': Record<string, never>;
	'evalDatasets.create': {
		/** Dataset name, unique in the project. */
		name: string;
		description?: string;
		/** Rows for the new dataset. A request can carry up to 1,000 rows and 2 MB of row data. */
		rows?: Array<{
			/** Cell values by column name. A column name not yet on the dataset is added to it. */
			columns: Array<{
				name: string;
				value: string;
			}>;
			/** Group names for the row, created when new. */
			groups?: Array<string>;
			/** Trace the row was taken from, when it came from production. */
			sourceTraceID?: string;
			sourceSpanID?: string;
		}>;
	};
	'evalDatasets.delete': {
		/** name */
		name: string;
	};
	'evalDatasets.get': {
		/** name */
		name: string;
	};
	'evalDatasets.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evalDatasets.rows.list': {
		/** name */
		name: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evalDatasets.update': {
		/** name */
		name: string;
		/** Rows to append. A request can carry up to 1,000 rows and 2 MB of row data. */
		rowsToAdd?: Array<{
			/** Cell values by column name. A column name not yet on the dataset is added to it. */
			columns: Array<{
				name: string;
				value: string;
			}>;
			/** Group names for the row, created when new. */
			groups?: Array<string>;
			/** Trace the row was taken from, when it came from production. */
			sourceTraceID?: string;
			sourceSpanID?: string;
		}>;
		rowIDsToRemove?: Array<string>;
		/** Column names to drop from every row. */
		columnsToRemove?: Array<string>;
	};
	'evalGraders.create': {
		/** Grader name, unique in the project. */
		name: string;
		prompt: {
			/** label_model is an LLM judge over {{output}} (content is the rubric); string_check compares {{output}} to a dataset column with operation; text_similarity scores {{output}} against a column with evaluation_metric. */
			type: 'label_model' | 'string_check' | 'text_similarity';
			/** Rubric for label_model. May reference {{output}} and dataset columns. */
			content?: string | null;
			operation?: 'eq' | 'ne' | 'like' | 'ilike' | null;
			/** Similarity measure for text_similarity. */
			evaluation_metric?:
				| 'fuzzy_match'
				| 'bleu'
				| 'gleu'
				| 'meteor'
				| 'rouge_1'
				| 'rouge_2'
				| 'rouge_3'
				| 'rouge_4'
				| 'rouge_5'
				| 'rouge_l'
				| 'cosine'
				| null;
			/** Dataset column compared against for string_check and text_similarity. */
			column?: string | null;
		};
		/** Model that judges a `label_model` grader, such as `gpt-6.1-terra` or `claude-sonnet-5.5`. It must be one of the models AI configs offer for `evalProvider`. Other grader types ignore it. An unsupported model returns a 400. Defaults to `gpt-6.1-terra` on create; omit it on update to keep the… */
		evalModel?: string;
		/** Provider of `evalModel`: `openai`, `anthropic` or `google`. Defaults to `openai` on create; omit it on update to keep the current provider. */
		evalProvider?: string;
	};
	'evalGraders.delete': {
		/** name */
		name: string;
	};
	'evalGraders.get': {
		/** name */
		name: string;
	};
	'evalGraders.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evalGraders.update': {
		/** name */
		name: string;
		/** Replaces the whole definition when present. */
		prompt?: {
			/** label_model is an LLM judge over {{output}} (content is the rubric); string_check compares {{output}} to a dataset column with operation; text_similarity scores {{output}} against a column with evaluation_metric. */
			type: 'label_model' | 'string_check' | 'text_similarity';
			/** Rubric for label_model. May reference {{output}} and dataset columns. */
			content?: string | null;
			operation?: 'eq' | 'ne' | 'like' | 'ilike' | null;
			/** Similarity measure for text_similarity. */
			evaluation_metric?:
				| 'fuzzy_match'
				| 'bleu'
				| 'gleu'
				| 'meteor'
				| 'rouge_1'
				| 'rouge_2'
				| 'rouge_3'
				| 'rouge_4'
				| 'rouge_5'
				| 'rouge_l'
				| 'cosine'
				| null;
			/** Dataset column compared against for string_check and text_similarity. */
			column?: string | null;
		};
		/** Model that judges a `label_model` grader, such as `gpt-6.1-terra` or `claude-sonnet-5.5`. It must be one of the models AI configs offer for `evalProvider`. Other grader types ignore it. An unsupported model returns a 400. Defaults to `gpt-6.1-terra` on create; omit it on update to keep the… */
		evalModel?: string;
		/** Provider of `evalModel`: `openai`, `anthropic` or `google`. Defaults to `openai` on create; omit it on update to keep the current provider. */
		evalProvider?: string;
		/** Replaces the grader's ordered online grading rules. Enabled rules start online grading of matching live spans without attaching the grader to a prompt or turning on Auto Eval, so changing which rules are enabled needs a project or org admin. Only graders whose definition reads just {{input}},… */
		gradingRules?: Array<{
			/** Omit for a new rule. Keep it to update an existing one. */
			id?: string;
			enabled: boolean;
			/** Combined with AND. A rule with no conditions matches every span. */
			conditions: Array<{
				/** Span field to match: `ai_config` (AI config IDs, matched by the config name), `config_version` (version IDs), `environment` (`statsig.environment`), `span_name`, `agent_name` (`gen_ai.agent.name`), `model` (`gen_ai.request.model`), or `span_attribute` (the attribute named by `key`). */
				field:
					| 'ai_config'
					| 'config_version'
					| 'environment'
					| 'span_name'
					| 'agent_name'
					| 'model'
					| 'span_attribute';
				/** Attribute name of a `span_attribute` condition. */
				key?: string;
				/** `is` matches any of the values exactly and `is_not` matches none of them. A span without the field reads as an empty string. */
				operator: 'is' | 'is_not';
				values: Array<string>;
			}>;
			/** Percentage of matching traces to grade, from 0 to 100. Sampling is by trace ID, so every span of a trace gets the same decision. */
			samplingRate: number;
		}>;
		/** AI configs (by aiConfigID) the grader scores in offline evals. Replaces the whole list when present. Detaching an AI config where the grader runs online is rejected; turn off online grading on the config first. */
		offlineTargets?: Array<{
			type: 'ai_config';
			aiConfigID: string;
			isCritical: boolean;
		}>;
	};
	'evals.create': {
		/** Eval name. */
		name: string;
		description?: string;
		/** Prompt name or ID this eval belongs to, if any. */
		promptID?: string;
	};
	'evals.delete': {
		/** name */
		name: string;
	};
	'evals.get': {
		/** name */
		name: string;
	};
	'evals.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evals.replace': {
		/** name */
		name: string;
		/** The list of grader names */
		graders: Array<string>;
		/** Name of the dataset to score. */
		dataset: string;
		/** Dataset columns that hold the outputs to grade. A column the dataset doesn't have returns a 400. */
		outputColumns: Array<string>;
	};
	'evals.runs.get': {
		/** Eval name */
		name: string;
		/** Eval run ID */
		runId: string;
	};
	'evals.runs.list': {
		/** name */
		name: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evals.runsResults.get': {
		/** Eval name */
		name: string;
		/** Eval run ID */
		runId: string;
	};
	'evals.runsResultsRows.list': {
		/** Eval name */
		name: string;
		/** Eval run ID */
		runId: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'evals.sendResults.create': {
		/** name */
		name: string;
		/** Results with input, expected, output and score fields, up to 10,000 per request. Statsig stores `latencyMs`, `inputTokens` and `outputTokens` without scoring them, and List Eval Run Result Rows returns them. */
		results: Array<{
			input: string;
			expected?: string;
			output: string;
			category?: Array<string> | string;
			/** Stable id of the case this result belongs to, so runs line up row by row. With dataset, required and one of its row ids. Otherwise defaults to the position in results. */
			rowID?: string;
			/** Trace that produced the output, when known. */
			traceID?: string;
			spanID?: string;
			/** Milliseconds the output took to generate. */
			latencyMs?: number;
			/** Input tokens used to generate the output. When you send only one of `inputTokens` and `outputTokens`, Statsig stores the other as 0. */
			inputTokens?: number;
			/** Tokens in the output. */
			outputTokens?: number;
			scores: {
				[key: string]: {
					score: number;
					metadata?: { [key: string]: string };
				};
			};
		}>;
		/** Name or id of the eval dataset the results were produced from. Runs on the same dataset are compared row by row. */
		dataset?: string;
		/** Parameters */
		parameters?: { [key: string]: string };
		/** Summary scores */
		summaryScores?: { [key: string]: number };
		/** Score name shown as the primary result. Defaults to the first score. */
		primaryGrader?: string;
		/** Score names treated as release gates: a mean of 0 fails the whole run. */
		criticalGraders?: Array<string>;
	};
	'events.get': {
		eventName: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'events.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'events.metrics.list': {
		eventName: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.abandon.replace': {
		/** id */
		id: string;
		/** The reason for making the decision to update the experiment status */
		decisionReason: string;
	};
	'experiments.alerts.get': {
		/** id */
		id: string;
	};
	'experiments.alertsResolve.create': {
		/** id */
		id: string;
		/** metric id */
		metricId: string;
		/** Reason for resolving the alert */
		reasoning?: string;
	};
	'experiments.allVariantPulseResults.list': {
		/** id */
		id: string;
		/** Control group ID. The synthetic shipped group isn't supported. */
		control: string;
		/** Results date in `YYYY-MM-DD` format. Omit or use `total` for the full experiment. */
		date?: string;
		/** Confidence percentage, greater than 0 and less than 100. */
		confidence?: string;
		/** Fraction of alpha allocated to primary metrics, from 0 to 1. */
		bonferroniPrimaryMetricWeight?: string;
		/** Whether to apply CUPED. */
		cuped?: boolean;
		/** Whether to apply Bonferroni correction per variant. */
		applyBonferroniPerVariant?: boolean;
		/** Whether to apply Bonferroni correction per metric. */
		applyBonferroniPerMetric?: boolean;
		/** Whether to apply Benjamini-Hochberg correction per metric. */
		applyBenjaminiHochbergPerMetric?: boolean;
		/** Whether to apply Benjamini-Hochberg correction per variant. */
		applyBenjaminiHochbergPerVariant?: boolean;
		/** Whether to limit Benjamini-Hochberg correction to primary metrics. */
		benjaminiPrimaryMetricsOnly?: boolean;
	};
	'experiments.archive.replace': {
		/** id */
		id: string;
		/** The reason for archiving the experiment */
		archiveReason?: string;
	};
	'experiments.assignmentSource.create': {
		/** Name of the assignment source */
		name: string;
		/** Optional updated context for the assignment source. */
		description?: string;
		/** Marks the assignment source as verified for internal trustworthiness. */
		isVerified?: boolean;
		/** Optional updated tags for categorization. */
		tags?: Array<string>;
		/** SQL query defining the data source for assignments. */
		sql: string;
		/** Column name representing the timestamp of assignments. */
		timestampColumn: string;
		/** Column name for the experiment ID associated with the assignments. */
		experimentIDColumn: string;
		/** Column name for the group ID linked to the assignments. */
		groupIDColumn: string;
		/** Optional column name for the group name linked to the assignments. */
		groupNameColumn?: string;
		/** Mappings of Statsig units to their respective columns. */
		idTypeMapping: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name associated with the ID type mapping. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the assignment source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the assignment source, aiding in accountability and management. */
		teamID?: string | null;
		/** Optional field indicating what UTC hour to run a scheduled scan for the assignment source. */
		scheduledReloadHour?: number | null;
		/** Skips persisting the assignment source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.assignmentSource.delete': {
		/** Name of the assignment source */
		name: string;
	};
	'experiments.assignmentSource.update': {
		/** Name of the assignment source */
		name: string;
		/** Detailed context and purpose of the assignment source. */
		description?: string;
		/** Marks the assignment source as verified for internal trustworthiness. */
		isVerified?: boolean;
		/** Tags for categorization and search. */
		tags?: Array<string>;
		/** Column name representing the timestamp of assignments. */
		timestampColumn?: string;
		/** Column name for the experiment ID associated with the assignments. */
		experimentIDColumn?: string;
		/** Column name for the group ID linked to the assignments. */
		groupIDColumn?: string;
		/** Optional column name for the group name linked to the assignments. */
		groupNameColumn?: string;
		/** Mappings of Statsig units to their respective columns. */
		idTypeMapping?: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name associated with the ID type mapping. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the assignment source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the assignment source, aiding in accountability and management. */
		teamID?: string | null;
		/** Optional field indicating what UTC hour to run a scheduled scan for the assignment source. */
		scheduledReloadHour?: number | null;
		/** Skips persisting the assignment source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.assignmentSources.create': {
		/** Unique identifier for the assignment source. */
		name: string;
		/** Optional detailed context for the assignment source. */
		description?: string;
		/** Marks the assignment source as verified for internal trustworthiness. */
		isVerified?: boolean;
		/** Optional tags for categorization. */
		tags?: Array<string>;
		/** SQL query defining the data source for assignments. */
		sql: string;
		/** Column name representing the timestamp of assignments. */
		timestampColumn: string;
		/** Column name for the experiment ID associated with the assignments. */
		experimentIDColumn: string;
		/** Column name for the group ID linked to the assignments. */
		groupIDColumn: string;
		/** Optional column name for the group name linked to the assignments. */
		groupNameColumn?: string;
		/** Mappings of Statsig units to their respective columns. */
		idTypeMapping: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name associated with the ID type mapping. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the assignment source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the assignment source, aiding in accountability and management. */
		teamID?: string | null;
		/** Optional field indicating what UTC hour to run a scheduled scan for the assignment source. */
		scheduledReloadHour?: number | null;
		/** Skips persisting the assignment source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.assignmentSources.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.cancelScheduledStop.create': {
		/** id */
		id: string;
	};
	'experiments.codeCleanup.create': {
		/** id */
		id: string;
	};
	'experiments.context.get': {
		/** id */
		id: string;
	};
	'experiments.create': {
		/** Filters Warehouse Native experiment exposures by a qualifying event source and criteria. Omit to preserve the association on update. Send `null` to clear it. Reads return `null` when no association is set. */
		qualifyingEvent?: {
			/** The source `id` returned by the qualifying-event endpoints for this project. */
			qualifyingEventID: string;
			/** Criteria applied to the qualifying event source. Use an empty array to include all events. */
			filters: Array<{
				/** The event field category to filter. */
				type: 'value' | 'metadata' | 'user' | 'user_custom';
				/** The column or field to filter. Required unless `condition` is `sql_filter`. */
				key?: string;
				/** The comparison to apply to the field. */
				condition:
					| 'in'
					| 'not_in'
					| '='
					| '>'
					| '<'
					| '>='
					| '<='
					| 'is_null'
					| 'non_null'
					| 'contains'
					| 'not_contains'
					| 'sql_filter'
					| 'starts_with'
					| 'ends_with'
					| 'after_exposure'
					| 'before_exposure'
					| 'is_true'
					| 'is_false';
				/** The values to compare, or the SQL expression for `sql_filter`. */
				values: Array<string>;
				/** An optional identifier for this criterion. */
				id?: string;
				/** Whether null field values satisfy the criterion. */
				null_vacuous_override?: boolean;
			}>;
			/** Restricts qualifying events to this window after exposure. */
			withinTime?: {
				/** The unit for the time window. */
				units: 'minutes' | 'days';
				/** The length of the time window after exposure. */
				value: number;
			};
			/** Excludes users who match the qualifying event. */
			isExclusion?: boolean;
			/** Uses the qualifying event timestamp as the exposure timestamp. */
			useQualifyingEventTimestamp?: boolean;
		} | null;
		/** The experiment display name */
		name: string;
		/** A description of the new experiment */
		description?: string;
		/** The idType the experiment will be performed on */
		idType?: string;
		/** The secondary ID type for the experiment used in WHN for ID resolution */
		secondaryIDType?: string | null;
		/** The identifier mapping mode for the experiment used in WHN for ID resolution */
		identifierMappingMode?:
			| 'strictOneToOne'
			| 'firstTouchOneToMany'
			| 'lastTouchOneToMany';
		/** The identity resolution entity property source for the experiment used in WHN for ID resolution */
		identityResolutionSource?: string | null;
		/** A statement that will be tested by this experiment */
		hypothesis?: string;
		/** Links to relevant documentation or resources */
		links?: Array<{
			/** The URL of the link */
			url: string;
			/** The title of the link */
			title?: string;
		}>;
		externalEvents?: Array<{
			name: string;
			timestamp: number;
		}>;
		/** The test groups for your experiment */
		groups?: Array<{
			name: string;
			id?: string | null;
			size: number;
			/** A map of parameter name to the value this group serves. Sidecar (Visual Editor) experiments also return `sidecarURLFilters`, `sidecarDisableAutoRun`, `sidecarPrerunScript`, and `sidecarExperimentName` here, copied from the experiment itself on read. Sending them here does nothing; set them as… */
			parameterValues: Record<string, StatsigJsonValue>;
			disabled?: boolean;
			description?: string;
			foreignGroupID?: string;
			/** Marks this experiment group as highlighted in analysis views. Highlighted groups are prioritized (shown first) and can be used to filter. */
			highlighted?: boolean;
		}>;
		/** Optional control group ID */
		controlGroupID?: string;
		/** Percent of layer allocated to this experiment */
		allocation?: number;
		userBuckets?: Array<number>;
		/** Primary metric tags for the experiment */
		primaryMetricTags?: Array<string>;
		/** Secondary metric tags for the experiment */
		secondaryMetricTags?: Array<string>;
		/** Main metrics needed to evaluate your hypothesis */
		primaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics to monitor that might impact the analysis or final decision of the experiment */
		secondaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics you want to investigate or learn from. The usual corrections applied to Primary and Secondary metrics are not applied to these. */
		otherMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Target apps assigned to this experiment */
		targetApps?: string | Array<string>;
		/** Tags associated with the experiment */
		tags?: Array<string>;
		/** Expected length of the experiment in days. Create and update accept `duration` or `targetExposures`, not both. On update, sending `duration` clears a stored `targetExposures`. Omit the field to keep the stored value. `null` is not accepted. */
		duration?: number;
		/** Exposure count that ends the experiment. On update, sending `targetExposures` clears a stored `duration`. Omit the field to keep the stored value. `null` is not accepted. */
		targetExposures?: number;
		/** Restrict your experiment to users passing the selected feature gate */
		targetingGateID?: string | null;
		/** Replaces inline targeting with these rules. Conditions in a rule use AND; rules use ordered evaluation. Set to `[]` to remove targeting. Omit on update to keep existing targeting. Providing this field switches from gate to inline targeting; you can't also set a nonempty `targetingGateID`. Use… */
		inlineTargetingRules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
		}>;
		/** Apply sequential testing? */
		sequentialTesting?: boolean;
		/** Is Bonferroni correction applied per variant? */
		bonferroniCorrection?: boolean;
		/** Is Bonferroni correction applied per metric? */
		bonferroniCorrectionPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied per variant? */
		benjaminiHochbergPerVariant?: boolean;
		/** Is Benjamini-Hochberg procedure applied per metric? */
		benjaminiHochbergPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied for primary metrics only? */
		benjaminiPrimaryMetricsOnly?: boolean;
		/** Default error margin used for results */
		defaultConfidenceInterval?: '80' | '90' | '95' | '98' | '99';
		/** Default rollup window in days for experiment results. Use -1 for cumulative. Only -1, 1, and 7 allowed for cloud experiments. */
		defaultRollupWindow?: number;
		/** Default chance-to-beat threshold used for Bayesian results. */
		defaultChanceToBeatThreshold?: number;
		/** Bayesian prior settings by metric. */
		bayesianPriors?: Array<{
			metric: {
				name: string;
				type: string;
			};
			priorMean: number;
			priorStdDev: number;
		}>;
		/** Up to 10 manually set quality scores for an experiment. The scores and weights will be added to the existing weights and scores, and then weights will be renormalized to 100. This can be set via the Statsig Console API. If targeting a default check, the weight of the check will be updated, but… */
		manualQualityScores?: Array<{
			criteriaName:
				| 'HYPOTHESIS_LENGTH'
				| 'BALANCED_EXPOSURE'
				| 'PRIMARY_METRICS_LENGTH'
				| 'SECONDARY_METRICS_LENGTH'
				| 'COMPARISON_CORRECTION'
				| 'GUARDRAIL_METRIC_TAGS'
				| 'SUFFICIENT_SAMPLE'
				| 'POWER_ANALYSIS'
				| 'SEQUENTIAL_TESTING'
				| string;
			status: 'PASSED' | 'FAILED' | 'WARNING';
			criteriaDescription: string;
			score: number;
			weight: number;
		}>;
		/** The current status of the experiment */
		status?:
			| 'active'
			| 'setup'
			| 'decision_made'
			| 'abandoned'
			| 'archived'
			| 'experiment_stopped'
			| 'assignment_stopped';
		/** ID of the launched group, null otherwise */
		launchedGroupID?: string | null;
		/** Source name of the assignment */
		assignmentSourceName?: string;
		/** Name of the source experiment for assignment */
		assignmentSourceExperimentName?: string;
		/** The Statsig ID of the creator of this experiment */
		creatorID?: string | null;
		/** The email of the creator of this experiment */
		creatorEmail?: string | null;
		/** For Warehouse Native */
		isAnalysisOnly?: boolean | null;
		/** The team name associated with the experiment, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the experiment, Enterprise only. */
		teamID?: string | null;
		/** Warehouse Native Only - Allocation duration in days */
		allocationDuration?: number | null;
		/** Warehouse Native Only - Cohorted analysis duration in days */
		cohortedAnalysisDuration?: number;
		/** Warehouse Native Only - Allow cohort metrics to mature after experiment end */
		cohortedMetricsMatureAfterEnd?: boolean;
		/** Warehouse Native Only - Whether to filter to units whose experiment cohort analysis duration is complete, if cohortedAnalysisDuration exists */
		cohortWaitUntilEndToInclude?: boolean;
		/** Fixed analysis duration in days */
		fixedAnalysisDuration?: number;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
		/** Warehouse Native only - whether to automatically run topline and projected launch impact calculations when reloading experiments. */
		autoLoadToplineImpact?: boolean;
		/** Warehouse Native only - end time for analysis only experiments */
		analysisEndTime?: string;
		/** Array of criteria for filtering assignment sources. */
		assignmentSourceFilters?: Array<{
			/** Column to filter on. */
			column?: string;
			condition:
				| 'in'
				| 'not_in'
				| '='
				| '>'
				| '<'
				| '>='
				| '<='
				| 'is_null'
				| 'non_null'
				| 'contains'
				| 'not_contains'
				| 'sql_filter'
				| 'starts_with'
				| 'ends_with'
				| 'after_exposure'
				| 'before_exposure'
				| 'is_true'
				| 'is_false';
			/** Optional array of values for the criterion to match against. */
			values?: Array<string>;
		}>;
		/** The mode of analysis for the experiment, e.g frequentist, bayesian, sprt */
		analyticsType?: 'frequentist' | 'bayesian' | 'sprt';
		/** SPRT power parameter percentage used as the default for experiment analysis. */
		defaultSPRTPowerParam?: number;
		/** Default MDE value for every metric if one isn't provided. Only used in manual mode. */
		defaultSPRTMDE?: number;
		/** In manual mode, mde/mean/stdDev must be provided for every metric in the experiment. In in_experiment_control, only the mde is needed for every metric, or the defaultSPRTMDE field must be passed. */
		sprtBaselineMode?: 'manual' | 'in_experiment_control';
		/** The SPRT values for use in the experiment. */
		sprtMDESettings?: Array<{
			metricKey: string;
			groupSettings: Array<{
				groupKey: string;
				mde: number;
				mean?: number;
				stdDev?: number;
			}>;
		}>;
		/** Deprecated. Creating Sidecar (Visual Editor) experiments through the API is no longer supported, and `true` is rejected with a 400 error. This field will be removed. */
		isSidecar?: boolean;
		/** Sidecar (Visual Editor) only: the URL of the page being modified. The Visual Editor cannot open without it, and it must be an `http` or `https` URL. */
		sidecarEditorURL?: string;
		/** Sidecar (Visual Editor) only: filters on the current URL used to determine whether the experiment should be applied. Each entry looks like `{ "type": "contains", "value": "/pricing" }`, where `type` is `contains`, `equals`, `regex`, or `path`. Put `type` inside each filter object, not alongside… */
		sidecarURLFilters?: Array<{
			type: 'contains' | 'equals' | 'regex' | 'path';
			value: string;
		}>;
		/** Sidecar (Visual Editor) only: whether to disable auto-running the experiment on page load. By default the experiment auto runs. */
		sidecarDisableAutoRun?: boolean;
		/** Sidecar (Visual Editor) only: a script to run before the experiment starts. Send `null` to clear it. */
		sidecarPrerunScript?: string | null;
		/** Experiment notes reported after experiment completes */
		decisionReason?: string;
		/** User dimensions that will be computed for every metric in WHN */
		preComputedUserDimensions?: Array<{
			propertySource?: string;
			name: string;
		}>;
		/** CURE Covariates to use in this experiment */
		cureCovariates?: Array<{
			name: string;
			type: string;
		}>;
		/** The stratified sampling settings for the experiment */
		stratifiedSampling?: {
			status: 'pending' | 'success' | 'error';
			metric?: {
				name: string;
				type?: string;
				startDate: string;
				endDate: string;
			};
			entityPropertySource?: {
				propertySourceName: string;
				column: string;
			};
			csv?: {
				original: string;
				identifier: string;
			};
			/** Whether successful stratified sampling is currently used for experiment assignment. */
			useStratifiedSalt?: boolean;
			/** Whether stratified sampling was configured to use allocated units directly. */
			useUnits?: boolean;
			/** Observed reduction in delta after running stratified sampling. */
			deltaReduction?: number;
			/** Observed reduction in spread after running stratified sampling. */
			spreadReduction?: number;
		} | null;
		enabledNonProdEnvironments?: Array<string>;
		/** The experiment name ID */
		id?: string;
		/** Which layer to place the experiment into. */
		layerID?: string;
		/** The public ID of an experiment template in this project. Copies its settings and targeting before applying the fields you provide. Sidecar templates aren't supported. */
		templateID?: string;
		/** Whether this experiment is a template that other experiments can be created from. Settable at creation only. */
		isTemplate?: boolean;
	};
	'experiments.cumulativeExposures.get': {
		/** id */
		id: string;
	};
	'experiments.deferDecision.replace': {
		/** id */
		id: string;
		/** Optional reason for concluding the experiment and deferring the shipping decision */
		stopReason?: string;
	};
	'experiments.delete': {
		/** id */
		id: string;
	};
	'experiments.diagnosticsChecks.get': {
		/** id */
		id: string;
		type?: 'daily_cumulative_checks' | 'unique_ids';
		/** Start date in YYYY-MM-DD format */
		startDate?: string;
		/** End date in YYYY-MM-DD format */
		endDate?: string;
		/** Return the most recent N days instead of an explicit range, e.g. `30`. Ignored when `startDate` or `endDate` is supplied. Defaults to 7 days when neither is given. */
		lastDays?: number;
	};
	'experiments.dimensionalExposures.get': {
		/** id */
		id: string;
		/** Optional dimension type(s) to filter by (for example metadata.country). */
		dimension_type?: string | Array<string>;
		/** Optional severity filter: warning (p-value < 0.01) or failure (p-value < 0.001). */
		severity?: 'warning' | 'failure';
	};
	'experiments.disableGroups.create': {
		/** id */
		id: string;
		group_names: Array<string>;
	};
	'experiments.editScheduledStop.create': {
		/** id */
		id: string;
		/** Unix timestamp (in milliseconds) at which to stop the experiment */
		scheduledTime?: number;
		/** `pause` stops new assignments (Stop New Assignments). `stop` concludes the experiment and defers the decision (Conclude & Defer Decision). */
		actionType?: 'pause' | 'stop';
	};
	'experiments.eligibleReviewers.get': {
		/** id */
		id: string;
	};
	'experiments.enableGroups.create': {
		/** id */
		id: string;
		group_names: Array<string>;
	};
	'experiments.entityProperties.create': {
		/** Unique identifier for the entity property source. */
		name: string;
		/** Optional detailed context for the entity property source. */
		description?: string;
		/** Optional tags for categorization. */
		tags?: Array<string>;
		/** SQL query defining the data source. */
		sql: string;
		/** Optional column name for timestamp. */
		timestampColumn?: string;
		/** Indicates if the timestamp is treated as a day. */
		timestampAsDay?: boolean;
		/** Mappings of Statsig units to their columns. */
		idTypeMapping: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name linked to the ID. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Optional field indicating the team name responsible for the entity property source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the entity property source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting the entity property source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.entityProperties.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.entityProperty.create': {
		/** name */
		name: string;
		/** Optional updated context for the entity property source. */
		description?: string;
		/** Optional updated tags for categorization. */
		tags?: Array<string>;
		/** SQL query defining the data source. */
		sql: string;
		/** Optional column name for timestamp. */
		timestampColumn?: string;
		/** Indicates if the timestamp is treated as a day. */
		timestampAsDay?: boolean;
		/** Mappings of Statsig units to their columns. */
		idTypeMapping: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name linked to the ID. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Optional field indicating the team name responsible for the entity property source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the entity property source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting the entity property source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.entityProperty.delete': {
		/** name */
		name: string;
	};
	'experiments.entityProperty.get': {
		/** Name of entity property source */
		name: string;
	};
	'experiments.entityProperty.update': {
		/** Name of entity property source */
		name: string;
		/** Detailed context and purpose of the entity property source. */
		description?: string;
		/** Tags for categorization and search. */
		tags?: Array<string>;
		/** Optional column name for timestamp. */
		timestampColumn?: string;
		/** Indicates if the timestamp is treated as a day. */
		timestampAsDay?: boolean;
		/** Mappings of Statsig units to their columns. */
		idTypeMapping?: Array<{
			/** ID for the Statsig unit. */
			statsigUnitID: string;
			/** Column name linked to the ID. */
			column: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Optional field indicating the team name responsible for the entity property source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the entity property source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting the entity property source (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'experiments.get': {
		/** id */
		id: string;
		/** Comma-separated list of top-level fields to return (sparse fieldset), e.g. `id,name,hypothesis,groups`. `id` is always included. Reduces response size; when omitted the full experiment is returned. */
		fields?: Array<string>;
	};
	'experiments.list': {
		/** Which layer to place the experiment into. */
		layerID?: string;
		/** The idType the experiment will be performed on */
		idType?: string;
		/** The team ID associated with the experiment, Enterprise only. */
		teamID?: string | null;
		/** The current status of the experiment */
		status?:
			| 'active'
			| 'setup'
			| 'decision_made'
			| 'abandoned'
			| 'archived'
			| 'experiment_stopped'
			| 'assignment_stopped'
			| Array<
					| 'active'
					| 'setup'
					| 'decision_made'
					| 'abandoned'
					| 'archived'
					| 'experiment_stopped'
					| 'assignment_stopped'
			  >;
		targetAppID?: string;
		/** When true, only returns stale experiments. If omitted or false, returns all experiments. */
		stale?: boolean;
		/** Expected valid date in the form of YYYY-MM-DD */
		createdStartDate?: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		createdEndDate?: string;
		/** Filter by experiment type */
		experimentType?:
			| 'BASE'
			| 'GEO'
			| 'SWITCHBACK'
			| 'PROMPT'
			| 'SIDECAR'
			| 'GRID_SEARCH'
			| Array<
					'BASE' | 'GEO' | 'SWITCHBACK' | 'PROMPT' | 'SIDECAR' | 'GRID_SEARCH'
			  >;
		/** Fetch a specific set of experiments by ID in a single request (comma-separated, max 100). Only experiments matching these IDs are returned; unknown IDs are omitted. For more than 100, split into batches of 100. Combine with `fields` to fetch trimmed details for several experiments at once. */
		ids?: Array<string>;
		/** Comma-separated list of top-level fields to return (sparse fieldset), e.g. `id,name,hypothesis,groups`. `id` is always included. Reduces response size; when omitted the full experiment is returned. */
		fields?: Array<string>;
		/** Name of the creator. */
		creatorName?: string | null;
		/** ID of the user who created the entity. */
		creatorID?: string | null;
		/** Filter by tags */
		tags?: string | Array<string>;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.loadPulse.create': {
		/** id */
		id: string;
		refresh?: 'full' | 'incremental' | 'metric';
		metricIDs?: Array<string>;
		turboMode?: boolean;
		bodyRefresh?: 'full' | 'incremental' | 'metric';
		bodyMetricIDs?: Array<string>;
		bodyTurboMode?: boolean;
	};
	'experiments.makeDecision.replace': {
		/** id */
		id: string;
		/** The reason for making the decision to update the experiment status */
		decisionReason: string;
		/** Indicates whether to remove targeting from the experiment */
		removeTargeting?: boolean;
		/** Integer percentage of users to hold back when shipping with holdback. Must be an integer between 0 and 50 (inclusive): the launched group size is computed as 100 - holdout * 2, so values above 50 would produce a negative-sized launched group. When set, the experiment remains live with a holdback… */
		holdout?: number;
	};
	'experiments.metricBackfills.get': {
		/** id */
		id: string;
	};
	'experiments.overrides.create': {
		/** id */
		id: string;
		/** Array of experiment overrides, each specifying type, ID, and group ID. */
		overrides: Array<{
			type: 'gate' | 'segment';
			/** The id of the segment or gate */
			id: string;
			/** The experiment group which user will be forced into */
			groupID: string;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
		}>;
		/** Array of user ID overrides, specifying which users to force into experiment groups. */
		userIDOverrides: Array<{
			/** The experiment group the user will be forced into. */
			groupID: string;
			/** Array of user IDs to be assigned to the specified experiment group. */
			ids: Array<string>;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
			/** Optional type of unit for the experiment, defining the scope of the override. */
			unitType?: string | null;
		}>;
	};
	'experiments.overrides.delete': {
		/** id */
		id: string;
	};
	'experiments.overrides.get': {
		/** id */
		id: string;
	};
	'experiments.overrides.update': {
		/** id */
		id: string;
		/** Array of experiment overrides, each specifying type, ID, and group ID. */
		overrides: Array<{
			type: 'gate' | 'segment';
			/** The id of the segment or gate */
			id: string;
			/** The experiment group which user will be forced into */
			groupID: string;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
		}>;
		/** Array of user ID overrides, specifying which users to force into experiment groups. */
		userIDOverrides: Array<{
			/** The experiment group the user will be forced into. */
			groupID: string;
			/** Array of user IDs to be assigned to the specified experiment group. */
			ids: Array<string>;
			/** Optional environment designation (e.g., production, staging) for the experiment. */
			environment?: string | null;
			/** Optional type of unit for the experiment, defining the scope of the override. */
			unitType?: string | null;
		}>;
	};
	'experiments.overridesConditional.delete': {
		/** Experiment name */
		id: string;
		/** Override type */
		type: 'gate' | 'segment';
		/** Name of the gate or segment being overridden */
		name: string;
		/** The experiment group name the override targets */
		groupID: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'experiments.overridesUserID.delete': {
		/** Experiment name */
		id: string;
		/** User ID to remove from the override */
		userID: string;
		/** The experiment group name the override targets */
		groupID: string;
		/** The unit type of the override. Defaults to the experiment unit type when omitted. */
		unitType?: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'experiments.pulseLoadHistory.get': {
		/** id */
		id: string;
		/** dagID */
		dagID: string;
		/** Comma-separated list of job fields to return (sparse fieldset), e.g. `jobType,jobIDs,startTime,endTime`. `jobType` is always included. Leave out `sql` to keep the response small for DAGs with many jobs. When `fields` is not set, every job field is returned. */
		fields?: Array<
			| 'jobType'
			| 'jobIDs'
			| 'startTime'
			| 'endTime'
			| 'sql'
			| 'metricSourceName'
			| 'rollup'
		>;
	};
	'experiments.pulseLoadHistory.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.pulseLoadHistoryCancel.create': {
		/** id */
		id: string;
		/** dagID */
		dagID: string;
	};
	'experiments.pulseMetricResult.get': {
		/** id */
		id: string;
		/** Control Group ID */
		control: string;
		/** Test Group ID */
		test: string;
		/** Whether to apply CUPED. Allowed values are "true" or "false". */
		cuped?: string;
		/** Confidence interval (0-100) */
		confidence?: string;
		/** Whether to apply Bonferroni Per Variant. Allowed values are "true" or "false". */
		applyBonferroniPerVariant?: string;
		/** Whether to apply Bonferroni Per Metric. Allowed values are "true" or "false". */
		applyBonferroniPerMetric?: string;
		/** α allocated to primary metrics */
		bonferroniPrimaryMetricWeight?: string;
		/** Whether to apply Benjamini-Hochberg Correction Per Metric. Allowed values are "true" or "false". */
		applyBenjaminiHochbergPerMetric?: string;
		/** Whether to apply Benjamini-Hochberg Correction Per Variant. Allowed values are "true" or "false". */
		applyBenjaminiHochbergPerVariant?: string;
		/** Whether Benjamini-Hochberg correction should apply only to primary metrics. Allowed values are "true" or "false". */
		benjaminiPrimaryMetricsOnly?: string;
		/** Date for pulse results. format must be YYYY-MM-DD */
		date?: string;
		/** Whether to compute the Benjamini-Hochberg / Bonferroni-per-group correction across all of the experiment's test groups (matching the Console Results tab default for multi-group experiments) rather than only the requested test-vs-control pair. The returned results are always scoped to the… */
		benjaminiAcrossAllTestGroups?: string;
		/** Metric ID in format <metric_name>::<metric_type> */
		metricID: string;
	};
	'experiments.pulseResults.get': {
		/** id */
		id: string;
		/** Control Group ID */
		control: string;
		/** Test Group ID */
		test: string;
		/** Whether to apply CUPED. Allowed values are "true" or "false". */
		cuped?: string;
		/** Confidence interval (0-100) */
		confidence?: string;
		/** Whether to apply Bonferroni Per Variant. Allowed values are "true" or "false". */
		applyBonferroniPerVariant?: string;
		/** Whether to apply Bonferroni Per Metric. Allowed values are "true" or "false". */
		applyBonferroniPerMetric?: string;
		/** α allocated to primary metrics */
		bonferroniPrimaryMetricWeight?: string;
		/** Whether to apply Benjamini-Hochberg Correction Per Metric. Allowed values are "true" or "false". */
		applyBenjaminiHochbergPerMetric?: string;
		/** Whether to apply Benjamini-Hochberg Correction Per Variant. Allowed values are "true" or "false". */
		applyBenjaminiHochbergPerVariant?: string;
		/** Whether Benjamini-Hochberg correction should apply only to primary metrics. Allowed values are "true" or "false". */
		benjaminiPrimaryMetricsOnly?: string;
		/** Date for pulse results. format must be YYYY-MM-DD */
		date?: string;
		/** Whether to compute the Benjamini-Hochberg / Bonferroni-per-group correction across all of the experiment's test groups (matching the Console Results tab default for multi-group experiments) rather than only the requested test-vs-control pair. The returned results are always scoped to the… */
		benjaminiAcrossAllTestGroups?: string;
	};
	'experiments.qualifyingEvents.create': {
		/** The name of the source, serving as its primary identifier. */
		name: string;
		/** An optional description for the source, providing context and details about its purpose and usage. */
		description?: string;
		/** Optional array of tags to categorize the source, facilitating easier organization and retrieval. */
		tags?: Array<string>;
		/** The SQL query or statement used to extract data from the source. */
		sql: string;
		/** The name of the column containing timestamp data for the source. */
		timestampColumn: string;
		/** Indicates whether the timestamp should be treated as a day-level granularity. */
		timestampAsDay?: boolean;
		/** Array defining the mapping between Statsig unit IDs and their respective source columns. */
		idTypeMapping: Array<{
			/** The identifier mapping for Statsig units. */
			statsigUnitID: string;
			/** The corresponding column name in the source that relates to the Statsig unit ID. */
			column: string;
		}>;
		/** The type of source, indicating whether it is a database table or a custom query. */
		sourceType?: 'table' | 'query';
		/** The name of the database table if the source type is "table". */
		tableName?: string;
		/** The name of the date partition column if the source type is "table". Can be undefined. */
		datePartitionColumn?: string;
		/** Optional array defining mappings for custom fields using specific formulas. */
		customFieldMapping?: Array<{
			/** The identifier for the custom field mapping. */
			key: string;
			/** The formula or expression used to compute the custom field value. */
			formula: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Marks the metric source as verified, indicating trustworthiness within the organization. */
		isVerified?: boolean;
		/** Disable CURE for all metrics built from this metric source */
		disableCURE?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the metric source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the metric source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting the source (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Skips running SQL validation for the source. Requires all_columns and column_types when true. Availability is gated. */
		skip_validation?: boolean;
		/** Column names to persist when skip_validation is true. Optional otherwise. */
		all_columns?: Array<string>;
		/** Column types aligned with all_columns when skip_validation is true. Optional otherwise. */
		column_types?: Array<string>;
	};
	'experiments.qualifyingEvents.delete': {
		/** name */
		name: string;
	};
	'experiments.qualifyingEvents.get': {
		/** name */
		name: string;
	};
	'experiments.qualifyingEvents.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.qualifyingEvents.replace': {
		/** name */
		name: string;
		/** An optional updated description for the source, providing additional context or changes. */
		description?: string;
		/** Optional array of tags for categorizing the source, allowing for updates to its categorization. */
		tags?: Array<string>;
		/** The SQL query or statement used to extract data from the source. */
		sql: string;
		/** The name of the column containing timestamp data for the source. */
		timestampColumn: string;
		/** Indicates whether the timestamp should be treated as a day-level granularity. */
		timestampAsDay?: boolean;
		/** Array defining the mapping between Statsig unit IDs and their respective source columns. */
		idTypeMapping: Array<{
			/** The identifier mapping for Statsig units. */
			statsigUnitID: string;
			/** The corresponding column name in the source that relates to the Statsig unit ID. */
			column: string;
		}>;
		/** The type of source, indicating whether it is a database table or a custom query. */
		sourceType?: 'table' | 'query';
		/** The name of the database table if the source type is "table". */
		tableName?: string;
		/** The name of the date partition column if the source type is "table". Can be undefined. */
		datePartitionColumn?: string;
		/** Optional array defining mappings for custom fields using specific formulas. */
		customFieldMapping?: Array<{
			/** The identifier for the custom field mapping. */
			key: string;
			/** The formula or expression used to compute the custom field value. */
			formula: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Marks the metric source as verified, indicating trustworthiness within the organization. */
		isVerified?: boolean;
		/** Disable CURE for all metrics built from this metric source */
		disableCURE?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the metric source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the metric source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting updates to the source (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Skips running SQL validation for the source. Requires all_columns and column_types when true. Availability is gated. */
		skip_validation?: boolean;
		/** Column names to persist when skip_validation is true. Optional otherwise. */
		all_columns?: Array<string>;
		/** Column types aligned with all_columns when skip_validation is true. Optional otherwise. */
		column_types?: Array<string>;
	};
	'experiments.replace': {
		/** id */
		id: string;
		/** Filters Warehouse Native experiment exposures by a qualifying event source and criteria. Omit to preserve the association on update. Send `null` to clear it. Reads return `null` when no association is set. */
		qualifyingEvent?: {
			/** The source `id` returned by the qualifying-event endpoints for this project. */
			qualifyingEventID: string;
			/** Criteria applied to the qualifying event source. Use an empty array to include all events. */
			filters: Array<{
				/** The event field category to filter. */
				type: 'value' | 'metadata' | 'user' | 'user_custom';
				/** The column or field to filter. Required unless `condition` is `sql_filter`. */
				key?: string;
				/** The comparison to apply to the field. */
				condition:
					| 'in'
					| 'not_in'
					| '='
					| '>'
					| '<'
					| '>='
					| '<='
					| 'is_null'
					| 'non_null'
					| 'contains'
					| 'not_contains'
					| 'sql_filter'
					| 'starts_with'
					| 'ends_with'
					| 'after_exposure'
					| 'before_exposure'
					| 'is_true'
					| 'is_false';
				/** The values to compare, or the SQL expression for `sql_filter`. */
				values: Array<string>;
				/** An optional identifier for this criterion. */
				id?: string;
				/** Whether null field values satisfy the criterion. */
				null_vacuous_override?: boolean;
			}>;
			/** Restricts qualifying events to this window after exposure. */
			withinTime?: {
				/** The unit for the time window. */
				units: 'minutes' | 'days';
				/** The length of the time window after exposure. */
				value: number;
			};
			/** Excludes users who match the qualifying event. */
			isExclusion?: boolean;
			/** Uses the qualifying event timestamp as the exposure timestamp. */
			useQualifyingEventTimestamp?: boolean;
		} | null;
		/** The display name of the experiment */
		name?: string;
		/** A helpful summary of what this experiment does */
		description: string;
		/** The type of ID which the experiment is based on */
		idType: string;
		/** The secondary ID type for the experiment used in WHN for ID resolution */
		secondaryIDType?: string | null;
		/** The identifier mapping mode for the experiment used in WHN for ID resolution */
		identifierMappingMode?:
			| 'strictOneToOne'
			| 'firstTouchOneToMany'
			| 'lastTouchOneToMany';
		/** The identity resolution entity property source for the experiment used in WHN for ID resolution */
		identityResolutionSource?: string | null;
		/** A statement that will be tested by this experiment */
		hypothesis: string;
		/** Links to relevant documentation or resources */
		links?: Array<{
			/** The URL of the link */
			url: string;
			/** The title of the link */
			title?: string;
		}>;
		externalEvents?: Array<{
			name: string;
			timestamp: number;
		}>;
		/** The test groups for your experiment */
		groups: Array<{
			name: string;
			id?: string | null;
			size: number;
			/** A map of parameter name to the value this group serves. Sidecar (Visual Editor) experiments also return `sidecarURLFilters`, `sidecarDisableAutoRun`, `sidecarPrerunScript`, and `sidecarExperimentName` here, copied from the experiment itself on read. Sending them here does nothing; set them as… */
			parameterValues: Record<string, StatsigJsonValue>;
			disabled?: boolean;
			description?: string;
			foreignGroupID?: string;
			/** Marks this experiment group as highlighted in analysis views. Highlighted groups are prioritized (shown first) and can be used to filter. */
			highlighted?: boolean;
		}>;
		/** Optional control group ID */
		controlGroupID?: string;
		/** Percent of layer allocated to this experiment */
		allocation: number;
		userBuckets?: Array<number>;
		/** Primary metric tags for the experiment */
		primaryMetricTags?: Array<string>;
		/** Secondary metric tags for the experiment */
		secondaryMetricTags?: Array<string>;
		/** Main metrics needed to evaluate your hypothesis */
		primaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics to monitor that might impact the analysis or final decision of the experiment */
		secondaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics you want to investigate or learn from. The usual corrections applied to Primary and Secondary metrics are not applied to these. */
		otherMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Target apps assigned to this experiment */
		targetApps?: string | Array<string>;
		/** Tags associated with the experiment */
		tags?: Array<string>;
		/** Expected length of the experiment in days. Create and update accept `duration` or `targetExposures`, not both. On update, sending `duration` clears a stored `targetExposures`. Omit the field to keep the stored value. `null` is not accepted. */
		duration?: number;
		/** Exposure count that ends the experiment. On update, sending `targetExposures` clears a stored `duration`. Omit the field to keep the stored value. `null` is not accepted. */
		targetExposures?: number;
		/** Restrict your experiment to users passing the selected feature gate */
		targetingGateID: string | null;
		/** Replaces inline targeting with these rules. Conditions in a rule use AND; rules use ordered evaluation. Set to `[]` to remove targeting. Omit on update to keep existing targeting. Providing this field switches from gate to inline targeting; you can't also set a nonempty `targetingGateID`. Use… */
		inlineTargetingRules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
		}>;
		/** Apply sequential testing? */
		sequentialTesting?: boolean;
		/** Is Bonferroni correction applied per variant? */
		bonferroniCorrection: boolean;
		/** Is Bonferroni correction applied per metric? */
		bonferroniCorrectionPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied per variant? */
		benjaminiHochbergPerVariant?: boolean;
		/** Is Benjamini-Hochberg procedure applied per metric? */
		benjaminiHochbergPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied for primary metrics only? */
		benjaminiPrimaryMetricsOnly?: boolean;
		/** Default error margin used for results */
		defaultConfidenceInterval: '80' | '90' | '95' | '98' | '99';
		/** Default rollup window in days for experiment results. Use -1 for cumulative. Only -1, 1, and 7 allowed for cloud experiments. */
		defaultRollupWindow?: number;
		/** Default chance-to-beat threshold used for Bayesian results. */
		defaultChanceToBeatThreshold?: number;
		/** Bayesian prior settings by metric. */
		bayesianPriors?: Array<{
			metric: {
				name: string;
				type: string;
			};
			priorMean: number;
			priorStdDev: number;
		}>;
		/** Up to 10 manually set quality scores for an experiment. The scores and weights will be added to the existing weights and scores, and then weights will be renormalized to 100. This can be set via the Statsig Console API. If targeting a default check, the weight of the check will be updated, but… */
		manualQualityScores?: Array<{
			criteriaName:
				| 'HYPOTHESIS_LENGTH'
				| 'BALANCED_EXPOSURE'
				| 'PRIMARY_METRICS_LENGTH'
				| 'SECONDARY_METRICS_LENGTH'
				| 'COMPARISON_CORRECTION'
				| 'GUARDRAIL_METRIC_TAGS'
				| 'SUFFICIENT_SAMPLE'
				| 'POWER_ANALYSIS'
				| 'SEQUENTIAL_TESTING'
				| string;
			status: 'PASSED' | 'FAILED' | 'WARNING';
			criteriaDescription: string;
			score: number;
			weight: number;
		}>;
		/** The current status of the experiment */
		status:
			| 'active'
			| 'setup'
			| 'decision_made'
			| 'abandoned'
			| 'archived'
			| 'experiment_stopped'
			| 'assignment_stopped';
		/** ID of the launched group, null otherwise */
		launchedGroupID?: string | null;
		/** Source name of the assignment */
		assignmentSourceName?: string;
		/** Name of the source experiment for assignment */
		assignmentSourceExperimentName?: string;
		/** The Statsig ID of the creator of this experiment */
		creatorID?: string | null;
		/** The email of the creator of this experiment */
		creatorEmail?: string | null;
		/** For Warehouse Native */
		isAnalysisOnly?: boolean | null;
		/** The team name associated with the experiment, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the experiment, Enterprise only. */
		teamID?: string | null;
		/** Warehouse Native Only - Allocation duration in days */
		allocationDuration?: number | null;
		/** Warehouse Native Only - Cohorted analysis duration in days */
		cohortedAnalysisDuration?: number;
		/** Warehouse Native Only - Allow cohort metrics to mature after experiment end */
		cohortedMetricsMatureAfterEnd?: boolean;
		/** Warehouse Native Only - Whether to filter to units whose experiment cohort analysis duration is complete, if cohortedAnalysisDuration exists */
		cohortWaitUntilEndToInclude?: boolean;
		/** Fixed analysis duration in days */
		fixedAnalysisDuration?: number;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
		/** Warehouse Native only - whether to automatically run topline and projected launch impact calculations when reloading experiments. */
		autoLoadToplineImpact?: boolean;
		/** Warehouse Native only - end time for analysis only experiments */
		analysisEndTime?: string;
		/** Array of criteria for filtering assignment sources. */
		assignmentSourceFilters?: Array<{
			/** Column to filter on. */
			column?: string;
			condition:
				| 'in'
				| 'not_in'
				| '='
				| '>'
				| '<'
				| '>='
				| '<='
				| 'is_null'
				| 'non_null'
				| 'contains'
				| 'not_contains'
				| 'sql_filter'
				| 'starts_with'
				| 'ends_with'
				| 'after_exposure'
				| 'before_exposure'
				| 'is_true'
				| 'is_false';
			/** Optional array of values for the criterion to match against. */
			values?: Array<string>;
		}>;
		/** The mode of analysis for the experiment, e.g frequentist, bayesian, sprt */
		analyticsType?: 'frequentist' | 'bayesian' | 'sprt';
		/** SPRT power parameter percentage used as the default for experiment analysis. */
		defaultSPRTPowerParam?: number;
		/** Default MDE value for every metric if one isn't provided. Only used in manual mode. */
		defaultSPRTMDE?: number;
		/** In manual mode, mde/mean/stdDev must be provided for every metric in the experiment. In in_experiment_control, only the mde is needed for every metric, or the defaultSPRTMDE field must be passed. */
		sprtBaselineMode?: 'manual' | 'in_experiment_control';
		/** The SPRT values for use in the experiment. */
		sprtMDESettings?: Array<{
			metricKey: string;
			groupSettings: Array<{
				groupKey: string;
				mde: number;
				mean?: number;
				stdDev?: number;
			}>;
		}>;
		/** Whether this is a Statsig Sidecar experiment. `sidecarEditorURL`, `sidecarURLFilters`, `sidecarDisableAutoRun`, and `sidecarPrerunScript` are saved only when this is `true`. */
		isSidecar?: boolean;
		/** Sidecar (Visual Editor) only: the URL of the page being modified. The Visual Editor cannot open without it, and it must be an `http` or `https` URL. */
		sidecarEditorURL?: string;
		/** Sidecar (Visual Editor) only: filters on the current URL used to determine whether the experiment should be applied. Each entry looks like `{ "type": "contains", "value": "/pricing" }`, where `type` is `contains`, `equals`, `regex`, or `path`. Put `type` inside each filter object, not alongside… */
		sidecarURLFilters?: Array<{
			type: 'contains' | 'equals' | 'regex' | 'path';
			value: string;
		}>;
		/** Sidecar (Visual Editor) only: whether to disable auto-running the experiment on page load. By default the experiment auto runs. */
		sidecarDisableAutoRun?: boolean;
		/** Sidecar (Visual Editor) only: a script to run before the experiment starts. Send `null` to clear it. */
		sidecarPrerunScript?: string | null;
		/** Experiment notes reported after experiment completes */
		decisionReason?: string;
		/** User dimensions that will be computed for every metric in WHN */
		preComputedUserDimensions?: Array<{
			propertySource?: string;
			name: string;
		}>;
		/** CURE Covariates to use in this experiment */
		cureCovariates?: Array<{
			name: string;
			type: string;
		}>;
		/** The stratified sampling settings for the experiment */
		stratifiedSampling?: {
			status: 'pending' | 'success' | 'error';
			metric?: {
				name: string;
				type?: string;
				startDate: string;
				endDate: string;
			};
			entityPropertySource?: {
				propertySourceName: string;
				column: string;
			};
			csv?: {
				original: string;
				identifier: string;
			};
			/** Whether successful stratified sampling is currently used for experiment assignment. */
			useStratifiedSalt?: boolean;
			/** Whether stratified sampling was configured to use allocated units directly. */
			useUnits?: boolean;
			/** Observed reduction in delta after running stratified sampling. */
			deltaReduction?: number;
			/** Observed reduction in spread after running stratified sampling. */
			spreadReduction?: number;
		} | null;
		enabledNonProdEnvironments?: Array<string>;
	};
	'experiments.reset': {
		/** id */
		id: string;
	};
	'experiments.restartAsNew.create': {
		/** id */
		id: string;
		/** The experiment display name */
		name: string;
	};
	'experiments.reviews.create': {
		id: string;
		/** The kind of experiment change the review proposes. */
		type:
			| 'start'
			| 'stop'
			| 'pause'
			| 'restart'
			| 'abandon'
			| 'archive'
			| 'delete'
			| 'make_decision'
			| 'rollout'
			| 'schedule_rollout'
			| 'reallocate'
			| 'change_enabled_groups'
			| 'unarchive'
			| 'update_owners'
			| 'update_team'
			| 'update_settings'
			| 'update_overrides'
			| 'update_target_applications'
			| 'update_allowed_reviewers'
			| 'update_default_impact_multiplier'
			| 'scheduled_start'
			| 'scheduled_start_edit'
			| 'scheduled_stop'
			| 'scheduled_stop_edit'
			| 'disable_reviews_locally';
		/** Human-readable description of the proposed change. Optional; recorded empty when omitted (e.g. `update_owners`, mirroring the console owner-edit flow, which collects no description). */
		description?: string;
		/** User IDs to request review from. */
		reviewer_ids?: Array<string>;
		/** Reviewer group IDs to request review from. */
		reviewer_group_ids?: Array<string>;
		/** Optional reason recorded with the change, applied when committed (e.g. stop / pause / abandon / decision reason). */
		reason?: string;
		/** For `make_decision`: the group to ship. Required. */
		winning_group_id?: string;
		/** For `make_decision`: drop targeting on ship (default false). */
		remove_targeting?: boolean;
		/** For `make_decision`: drop overrides on ship (default false). */
		remove_overrides?: boolean;
		/** For `start`: optional scheduled start date. */
		start_date?: string;
		/** Epoch-ms time to stop the experiment. Required with `stop_action_type` for `scheduled_stop`. For `start`: optional, and must be sent together with `stop_action_type`. For `scheduled_stop_edit`: the new stop time, or `null` to cancel the pending stop (its action is left unchanged). */
		stop_time?: number | null;
		/** What the scheduled stop does: `pause` stops new assignments (Stop New Assignments); `stop` concludes the experiment and defers the decision (Conclude & Defer Decision). Required with `stop_time` for `scheduled_stop`; sent with `stop_time` for `start`. For `scheduled_stop_edit`: the new action;… */
		stop_action_type?: 'pause' | 'stop';
		/** For `rollout` / `schedule_rollout`: the group to roll out. Required. */
		group_id?: string;
		/** For `rollout`: the pass percentage to roll the group out to. Required. */
		rollout_percentage?: number;
		/** For `rollout`: clear any scheduled rollout phases (default false). */
		clear_phases?: boolean;
		/** For `schedule_rollout`: the ordered rollout phases to schedule. Required. */
		rollout_phases?: Array<{
			/** Pass percentage for this phase (0–100). */
			percentage: number;
			/** Absolute start time of the phase (epoch ms). */
			time?: number;
			/** Human-readable start time of the phase. */
			time_string?: string;
			/** Whether this phase is already complete (default false). */
			is_complete?: boolean;
			/** Duration of the phase, used for progressive rollouts. */
			phase_duration_ms?: number;
		}>;
		/** For `change_enabled_groups`: group names to enable. */
		enabled_group_names?: Array<string>;
		/** For `change_enabled_groups`: group names to disable. */
		disabled_group_names?: Array<string>;
		/** For `update_owners`: the replacement owner set. Required. */
		owners?: Array<{
			/** ID of the owner (user ID or SDK key ID). */
			owner_id: string;
			/** Kind of owner. Defaults to `user`. */
			owner_type?: 'user' | 'sdk_key';
		}>;
		/** For `update_team`: the team to assign, or `null` to clear it. */
		team_id?: string | null;
		/** For `update_default_impact_multiplier`: the new multiplier. Required. */
		default_impact_multiplier?: number;
		/** For `update_target_applications`: the full set of target application IDs. Required. */
		target_app_ids?: Array<string>;
		/** For `update_allowed_reviewers`: the full set of allowed reviewer user IDs. */
		allowed_reviewer_user_ids?: Array<string>;
		/** For `update_allowed_reviewers`: the full set of allowed reviewer group IDs. */
		allowed_reviewer_group_ids?: Array<string>;
		/** For `scheduled_start`: epoch-ms time to schedule the start. Required. */
		start_time?: number;
		/** For `scheduled_start_edit`: epoch-ms time to reschedule the start to. Required. */
		new_time?: number;
		/** For `update_overrides`: the full set of gate/segment overrides. Omit to preserve the experiment’s current overrides; send `[]` to clear them. */
		overrides?: Array<{
			type: 'gate' | 'segment';
			group_id: string;
			name: string;
			environment?: string | null;
		}>;
		/** For `update_overrides`: the full set of ID overrides. Omit to preserve the experiment’s current ID overrides; send `[]` to clear them. */
		id_overrides?: Array<{
			ids: Array<string>;
			group_id: string;
			environment?: string | null;
			unit_type?: string | null;
		}>;
		/** For `update_overrides`: whether overridden units are included in Pulse. Omit to preserve the current setting. */
		allow_overrides_in_pulse?: boolean;
		/** For `update_settings`: the experiment settings to change, matching the `PATCH /console/v1/experiments/:id` body. Required for `update_settings`. Fields omitted from the payload keep the experiment’s current values. A group sent by name, without `size` or `parameterValues`, keeps that group’s… */
		settings?: {
			/** Filters Warehouse Native experiment exposures by a qualifying event source and criteria. Omit to preserve the association on update. Send `null` to clear it. Reads return `null` when no association is set. */
			qualifyingEvent?: {
				/** The source `id` returned by the qualifying-event endpoints for this project. */
				qualifyingEventID: string;
				/** Criteria applied to the qualifying event source. Use an empty array to include all events. */
				filters: Array<{
					/** The event field category to filter. */
					type: 'value' | 'metadata' | 'user' | 'user_custom';
					/** The column or field to filter. Required unless `condition` is `sql_filter`. */
					key?: string;
					/** The comparison to apply to the field. */
					condition:
						| 'in'
						| 'not_in'
						| '='
						| '>'
						| '<'
						| '>='
						| '<='
						| 'is_null'
						| 'non_null'
						| 'contains'
						| 'not_contains'
						| 'sql_filter'
						| 'starts_with'
						| 'ends_with'
						| 'after_exposure'
						| 'before_exposure'
						| 'is_true'
						| 'is_false';
					/** The values to compare, or the SQL expression for `sql_filter`. */
					values: Array<string>;
					/** An optional identifier for this criterion. */
					id?: string;
					/** Whether null field values satisfy the criterion. */
					null_vacuous_override?: boolean;
				}>;
				/** Restricts qualifying events to this window after exposure. */
				withinTime?: {
					/** The unit for the time window. */
					units: 'minutes' | 'days';
					/** The length of the time window after exposure. */
					value: number;
				};
				/** Excludes users who match the qualifying event. */
				isExclusion?: boolean;
				/** Uses the qualifying event timestamp as the exposure timestamp. */
				useQualifyingEventTimestamp?: boolean;
			} | null;
			/** The display name of the experiment */
			name?: string;
			/** A helpful summary of what this experiment does */
			description?: string;
			/** The type of ID which the experiment is based on */
			idType?: string;
			/** The secondary ID type for the experiment used in WHN for ID resolution */
			secondaryIDType?: string | null;
			/** The identifier mapping mode for the experiment used in WHN for ID resolution */
			identifierMappingMode?:
				| 'strictOneToOne'
				| 'firstTouchOneToMany'
				| 'lastTouchOneToMany';
			/** The identity resolution entity property source for the experiment used in WHN for ID resolution */
			identityResolutionSource?: string | null;
			/** A statement that will be tested by this experiment */
			hypothesis?: string;
			/** Links to relevant documentation or resources */
			links?: Array<{
				/** The URL of the link */
				url: string;
				/** The title of the link */
				title?: string;
			}>;
			externalEvents?: Array<{
				name: string;
				timestamp: number;
			}>;
			/** Optional control group ID */
			controlGroupID?: string;
			/** Percent of layer allocated to this experiment */
			allocation?: number;
			userBuckets?: Array<number>;
			/** Primary metric tags for the experiment */
			primaryMetricTags?: Array<string>;
			/** Secondary metric tags for the experiment */
			secondaryMetricTags?: Array<string>;
			/** Main metrics needed to evaluate your hypothesis */
			primaryMetrics?: Array<{
				/** The metric name. */
				name: string;
				/** The metric type. */
				type: string;
				/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
				direction?: 'increase' | 'decrease';
				/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
				hypothesizedValue?: number;
			}>;
			/** Additional metrics to monitor that might impact the analysis or final decision of the experiment */
			secondaryMetrics?: Array<{
				/** The metric name. */
				name: string;
				/** The metric type. */
				type: string;
				/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
				direction?: 'increase' | 'decrease';
				/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
				hypothesizedValue?: number;
			}>;
			/** Additional metrics you want to investigate or learn from. The usual corrections applied to Primary and Secondary metrics are not applied to these. */
			otherMetrics?: Array<{
				/** The metric name. */
				name: string;
				/** The metric type. */
				type: string;
				/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
				direction?: 'increase' | 'decrease';
				/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
				hypothesizedValue?: number;
			}>;
			/** Target apps assigned to this experiment */
			targetApps?: string | Array<string>;
			/** Tags associated with the experiment */
			tags?: Array<string>;
			/** Expected length of the experiment in days. Create and update accept `duration` or `targetExposures`, not both. On update, sending `duration` clears a stored `targetExposures`. Omit the field to keep the stored value. `null` is not accepted. */
			duration?: number;
			/** Exposure count that ends the experiment. On update, sending `targetExposures` clears a stored `duration`. Omit the field to keep the stored value. `null` is not accepted. */
			targetExposures?: number;
			/** Restrict your experiment to users passing the selected feature gate */
			targetingGateID?: string | null;
			/** Replaces inline targeting with these rules. Conditions in a rule use AND; rules use ordered evaluation. Set to `[]` to remove targeting. Omit on update to keep existing targeting. Providing this field switches from gate to inline targeting; you can't also set a nonempty `targetingGateID`. Use… */
			inlineTargetingRules?: Array<{
				/** The name of this rule. */
				name: string;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage: number;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				/** The environments this rule is enabled for. */
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string;
			}>;
			/** Apply sequential testing? */
			sequentialTesting?: boolean;
			/** Is Bonferroni correction applied per variant? */
			bonferroniCorrection?: boolean;
			/** Is Bonferroni correction applied per metric? */
			bonferroniCorrectionPerMetric?: boolean;
			/** Is Benjamini-Hochberg procedure applied per variant? */
			benjaminiHochbergPerVariant?: boolean;
			/** Is Benjamini-Hochberg procedure applied per metric? */
			benjaminiHochbergPerMetric?: boolean;
			/** Is Benjamini-Hochberg procedure applied for primary metrics only? */
			benjaminiPrimaryMetricsOnly?: boolean;
			/** Default error margin used for results */
			defaultConfidenceInterval?: '80' | '90' | '95' | '98' | '99';
			/** Default rollup window in days for experiment results. Use -1 for cumulative. Only -1, 1, and 7 allowed for cloud experiments. */
			defaultRollupWindow?: number;
			/** Default chance-to-beat threshold used for Bayesian results. */
			defaultChanceToBeatThreshold?: number;
			/** Bayesian prior settings by metric. */
			bayesianPriors?: Array<{
				metric: {
					name: string;
					type: string;
				};
				priorMean: number;
				priorStdDev: number;
			}>;
			/** Up to 10 manually set quality scores for an experiment. The scores and weights will be added to the existing weights and scores, and then weights will be renormalized to 100. This can be set via the Statsig Console API. If targeting a default check, the weight of the check will be updated, but… */
			manualQualityScores?: Array<{
				criteriaName:
					| 'HYPOTHESIS_LENGTH'
					| 'BALANCED_EXPOSURE'
					| 'PRIMARY_METRICS_LENGTH'
					| 'SECONDARY_METRICS_LENGTH'
					| 'COMPARISON_CORRECTION'
					| 'GUARDRAIL_METRIC_TAGS'
					| 'SUFFICIENT_SAMPLE'
					| 'POWER_ANALYSIS'
					| 'SEQUENTIAL_TESTING'
					| string;
				status: 'PASSED' | 'FAILED' | 'WARNING';
				criteriaDescription: string;
				score: number;
				weight: number;
			}>;
			/** The current status of the experiment */
			status?:
				| 'active'
				| 'setup'
				| 'decision_made'
				| 'abandoned'
				| 'archived'
				| 'experiment_stopped'
				| 'assignment_stopped';
			/** ID of the launched group, null otherwise */
			launchedGroupID?: string | null;
			/** Source name of the assignment */
			assignmentSourceName?: string;
			/** Name of the source experiment for assignment */
			assignmentSourceExperimentName?: string;
			/** The Statsig ID of the creator of this experiment */
			creatorID?: string | null;
			/** The email of the creator of this experiment */
			creatorEmail?: string | null;
			/** For Warehouse Native */
			isAnalysisOnly?: boolean | null;
			/** The team name associated with the experiment, Enterprise only. */
			team?: string | null;
			/** The team ID associated with the experiment, Enterprise only. */
			teamID?: string | null;
			/** Warehouse Native Only - Allocation duration in days */
			allocationDuration?: number | null;
			/** Warehouse Native Only - Cohorted analysis duration in days */
			cohortedAnalysisDuration?: number;
			/** Warehouse Native Only - Allow cohort metrics to mature after experiment end */
			cohortedMetricsMatureAfterEnd?: boolean;
			/** Warehouse Native Only - Whether to filter to units whose experiment cohort analysis duration is complete, if cohortedAnalysisDuration exists */
			cohortWaitUntilEndToInclude?: boolean;
			/** Fixed analysis duration in days */
			fixedAnalysisDuration?: number;
			/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
			scheduledReloadHour?: number | null;
			/** Scheduled reload type. */
			scheduledReloadType?: 'full' | 'incremental';
			/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
			scheduledReloadDays?: Array<number> | null;
			/** Run scheduled reloads in Turbo mode. */
			turboMode?: boolean;
			/** Warehouse Native only - whether to automatically run topline and projected launch impact calculations when reloading experiments. */
			autoLoadToplineImpact?: boolean;
			/** Warehouse Native only - end time for analysis only experiments */
			analysisEndTime?: string;
			/** Array of criteria for filtering assignment sources. */
			assignmentSourceFilters?: Array<{
				/** Column to filter on. */
				column?: string;
				condition:
					| 'in'
					| 'not_in'
					| '='
					| '>'
					| '<'
					| '>='
					| '<='
					| 'is_null'
					| 'non_null'
					| 'contains'
					| 'not_contains'
					| 'sql_filter'
					| 'starts_with'
					| 'ends_with'
					| 'after_exposure'
					| 'before_exposure'
					| 'is_true'
					| 'is_false';
				/** Optional array of values for the criterion to match against. */
				values?: Array<string>;
			}>;
			/** The mode of analysis for the experiment, e.g frequentist, bayesian, sprt */
			analyticsType?: 'frequentist' | 'bayesian' | 'sprt';
			/** SPRT power parameter percentage used as the default for experiment analysis. */
			defaultSPRTPowerParam?: number;
			/** Default MDE value for every metric if one isn't provided. Only used in manual mode. */
			defaultSPRTMDE?: number;
			/** In manual mode, mde/mean/stdDev must be provided for every metric in the experiment. In in_experiment_control, only the mde is needed for every metric, or the defaultSPRTMDE field must be passed. */
			sprtBaselineMode?: 'manual' | 'in_experiment_control';
			/** The SPRT values for use in the experiment. */
			sprtMDESettings?: Array<{
				metricKey: string;
				groupSettings: Array<{
					groupKey: string;
					mde: number;
					mean?: number;
					stdDev?: number;
				}>;
			}>;
			/** Whether this is a Statsig Sidecar experiment. `sidecarEditorURL`, `sidecarURLFilters`, `sidecarDisableAutoRun`, and `sidecarPrerunScript` are saved only when this is `true`. */
			isSidecar?: boolean;
			/** Sidecar (Visual Editor) only: the URL of the page being modified. The Visual Editor cannot open without it, and it must be an `http` or `https` URL. */
			sidecarEditorURL?: string;
			/** Sidecar (Visual Editor) only: filters on the current URL used to determine whether the experiment should be applied. Each entry looks like `{ "type": "contains", "value": "/pricing" }`, where `type` is `contains`, `equals`, `regex`, or `path`. Put `type` inside each filter object, not alongside… */
			sidecarURLFilters?: Array<{
				type: 'contains' | 'equals' | 'regex' | 'path';
				value: string;
			}>;
			/** Sidecar (Visual Editor) only: whether to disable auto-running the experiment on page load. By default the experiment auto runs. */
			sidecarDisableAutoRun?: boolean;
			/** Sidecar (Visual Editor) only: a script to run before the experiment starts. Send `null` to clear it. */
			sidecarPrerunScript?: string | null;
			/** Experiment notes reported after experiment completes */
			decisionReason?: string;
			/** User dimensions that will be computed for every metric in WHN */
			preComputedUserDimensions?: Array<{
				propertySource?: string;
				name: string;
			}>;
			/** CURE Covariates to use in this experiment */
			cureCovariates?: Array<{
				name: string;
				type: string;
			}>;
			/** The stratified sampling settings for the experiment */
			stratifiedSampling?: {
				status: 'pending' | 'success' | 'error';
				metric?: {
					name: string;
					type?: string;
					startDate: string;
					endDate: string;
				};
				entityPropertySource?: {
					propertySourceName: string;
					column: string;
				};
				csv?: {
					original: string;
					identifier: string;
				};
				/** Whether successful stratified sampling is currently used for experiment assignment. */
				useStratifiedSalt?: boolean;
				/** Whether stratified sampling was configured to use allocated units directly. */
				useUnits?: boolean;
				/** Observed reduction in delta after running stratified sampling. */
				deltaReduction?: number;
				/** Observed reduction in spread after running stratified sampling. */
				spreadReduction?: number;
			} | null;
			enabledNonProdEnvironments?: Array<string>;
			groups?: Array<{
				name: string;
				id?: string | null;
				size?: number;
				/** A map of parameter name to the value this group serves. Sidecar (Visual Editor) experiments also return `sidecarURLFilters`, `sidecarDisableAutoRun`, `sidecarPrerunScript`, and `sidecarExperimentName` here, copied from the experiment itself on read. Sending them here does nothing; set them as… */
				parameterValues?: Record<string, StatsigJsonValue>;
				disabled?: boolean;
				description?: string;
				foreignGroupID?: string;
				/** Marks this experiment group as highlighted in analysis views. Highlighted groups are prioritized (shown first) and can be used to filter. */
				highlighted?: boolean;
			}>;
		};
	};
	'experiments.reviews.delete': {
		id: string;
		reviewID: string;
	};
	'experiments.reviews.get': {
		id: string;
		reviewID: string;
	};
	'experiments.reviews.list': {
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'experiments.reviews.replace': {
		id: string;
		reviewID: string;
		/** New description. Omit to keep the current value. */
		description?: string;
		/** Replacement reviewer user IDs. Omit to keep the current set. */
		reviewer_ids?: Array<string>;
		/** Replacement reviewer group IDs. Omit to keep the current set. */
		reviewer_group_ids?: Array<string>;
	};
	'experiments.reviewsApprove.replace': {
		id: string;
		reviewID: string;
		/** Optional comment recorded with the approval. */
		reason?: string;
	};
	'experiments.reviewsCommit.replace': {
		id: string;
		reviewID: string;
		/** Skip the configured pre-commit webhook and apply the reviewed change immediately. Personal keys require the `bypass_precommit_webhook` permission. An omitted value bypasses automatically for ownerless `omni_read_write` Console API keys; set to `false` to run the configured webhook workflow. */
		bypass_webhook?: boolean;
	};
	'experiments.reviewsReject.replace': {
		id: string;
		reviewID: string;
		/** Required reason for rejecting the review. */
		reason: string;
	};
	'experiments.scheduleStart.create': {
		/** id */
		id: string;
		/** Unix timestamp (in milliseconds) to schedule the experiment to start */
		scheduledTime: number;
	};
	'experiments.scheduleStop.create': {
		/** id */
		id: string;
		/** Unix timestamp (in milliseconds) at which to stop the experiment */
		scheduledTime: number;
		/** `pause` stops new assignments (Stop New Assignments). `stop` concludes the experiment and defers the decision (Conclude & Defer Decision). */
		actionType: 'pause' | 'stop';
	};
	'experiments.start': {
		/** id */
		id: string;
		/** For Warehouse Native analysis-only experiments; start time of experiment analysis. */
		analysisStartTime?: string;
		/** For Warehouse Native analysis-only experiments; end time of experiment analysis. */
		analysisEndTime?: string;
		/** For Warehouse Native analysis-only experiments; whether to run the initial analysis in turbo mode */
		turboMode?: boolean;
	};
	'experiments.summaryCharts.get': {
		/** id */
		id: string;
		/** Optional override control group ID */
		control?: string;
		/** Optional override test group ID. Use "*" to query against all test groups. */
		test?: string;
	};
	'experiments.unarchive.replace': {
		/** id */
		id: string;
	};
	'experiments.update': {
		/** id */
		id: string;
		/** Filters Warehouse Native experiment exposures by a qualifying event source and criteria. Omit to preserve the association on update. Send `null` to clear it. Reads return `null` when no association is set. */
		qualifyingEvent?: {
			/** The source `id` returned by the qualifying-event endpoints for this project. */
			qualifyingEventID: string;
			/** Criteria applied to the qualifying event source. Use an empty array to include all events. */
			filters: Array<{
				/** The event field category to filter. */
				type: 'value' | 'metadata' | 'user' | 'user_custom';
				/** The column or field to filter. Required unless `condition` is `sql_filter`. */
				key?: string;
				/** The comparison to apply to the field. */
				condition:
					| 'in'
					| 'not_in'
					| '='
					| '>'
					| '<'
					| '>='
					| '<='
					| 'is_null'
					| 'non_null'
					| 'contains'
					| 'not_contains'
					| 'sql_filter'
					| 'starts_with'
					| 'ends_with'
					| 'after_exposure'
					| 'before_exposure'
					| 'is_true'
					| 'is_false';
				/** The values to compare, or the SQL expression for `sql_filter`. */
				values: Array<string>;
				/** An optional identifier for this criterion. */
				id?: string;
				/** Whether null field values satisfy the criterion. */
				null_vacuous_override?: boolean;
			}>;
			/** Restricts qualifying events to this window after exposure. */
			withinTime?: {
				/** The unit for the time window. */
				units: 'minutes' | 'days';
				/** The length of the time window after exposure. */
				value: number;
			};
			/** Excludes users who match the qualifying event. */
			isExclusion?: boolean;
			/** Uses the qualifying event timestamp as the exposure timestamp. */
			useQualifyingEventTimestamp?: boolean;
		} | null;
		/** The display name of the experiment */
		name?: string;
		/** A helpful summary of what this experiment does */
		description?: string;
		/** The type of ID which the experiment is based on */
		idType?: string;
		/** The secondary ID type for the experiment used in WHN for ID resolution */
		secondaryIDType?: string | null;
		/** The identifier mapping mode for the experiment used in WHN for ID resolution */
		identifierMappingMode?:
			| 'strictOneToOne'
			| 'firstTouchOneToMany'
			| 'lastTouchOneToMany';
		/** The identity resolution entity property source for the experiment used in WHN for ID resolution */
		identityResolutionSource?: string | null;
		/** A statement that will be tested by this experiment */
		hypothesis?: string;
		/** Links to relevant documentation or resources */
		links?: Array<{
			/** The URL of the link */
			url: string;
			/** The title of the link */
			title?: string;
		}>;
		externalEvents?: Array<{
			name: string;
			timestamp: number;
		}>;
		/** The test groups for your experiment */
		groups?: Array<{
			name: string;
			id?: string | null;
			size: number;
			/** A map of parameter name to the value this group serves. Sidecar (Visual Editor) experiments also return `sidecarURLFilters`, `sidecarDisableAutoRun`, `sidecarPrerunScript`, and `sidecarExperimentName` here, copied from the experiment itself on read. Sending them here does nothing; set them as… */
			parameterValues: Record<string, StatsigJsonValue>;
			disabled?: boolean;
			description?: string;
			foreignGroupID?: string;
			/** Marks this experiment group as highlighted in analysis views. Highlighted groups are prioritized (shown first) and can be used to filter. */
			highlighted?: boolean;
		}>;
		/** Optional control group ID */
		controlGroupID?: string;
		/** Percent of layer allocated to this experiment */
		allocation?: number;
		userBuckets?: Array<number>;
		/** Primary metric tags for the experiment */
		primaryMetricTags?: Array<string>;
		/** Secondary metric tags for the experiment */
		secondaryMetricTags?: Array<string>;
		/** Main metrics needed to evaluate your hypothesis */
		primaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics to monitor that might impact the analysis or final decision of the experiment */
		secondaryMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Additional metrics you want to investigate or learn from. The usual corrections applied to Primary and Secondary metrics are not applied to these. */
		otherMetrics?: Array<{
			/** The metric name. */
			name: string;
			/** The metric type. */
			type: string;
			/** The expected direction for one-sided testing (a feature to only measure metric movements in a single direction) */
			direction?: 'increase' | 'decrease';
			/** The comparison value for the one-sample testing (a feature to use a fixed baseline as the control value) */
			hypothesizedValue?: number;
		}>;
		/** Target apps assigned to this experiment */
		targetApps?: string | Array<string>;
		/** Tags associated with the experiment */
		tags?: Array<string>;
		/** Expected length of the experiment in days. Create and update accept `duration` or `targetExposures`, not both. On update, sending `duration` clears a stored `targetExposures`. Omit the field to keep the stored value. `null` is not accepted. */
		duration?: number;
		/** Exposure count that ends the experiment. On update, sending `targetExposures` clears a stored `duration`. Omit the field to keep the stored value. `null` is not accepted. */
		targetExposures?: number;
		/** Restrict your experiment to users passing the selected feature gate */
		targetingGateID?: string | null;
		/** Replaces inline targeting with these rules. Conditions in a rule use AND; rules use ordered evaluation. Set to `[]` to remove targeting. Omit on update to keep existing targeting. Providing this field switches from gate to inline targeting; you can't also set a nonempty `targetingGateID`. Use… */
		inlineTargetingRules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
		}>;
		/** Apply sequential testing? */
		sequentialTesting?: boolean;
		/** Is Bonferroni correction applied per variant? */
		bonferroniCorrection?: boolean;
		/** Is Bonferroni correction applied per metric? */
		bonferroniCorrectionPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied per variant? */
		benjaminiHochbergPerVariant?: boolean;
		/** Is Benjamini-Hochberg procedure applied per metric? */
		benjaminiHochbergPerMetric?: boolean;
		/** Is Benjamini-Hochberg procedure applied for primary metrics only? */
		benjaminiPrimaryMetricsOnly?: boolean;
		/** Default error margin used for results */
		defaultConfidenceInterval?: '80' | '90' | '95' | '98' | '99';
		/** Default rollup window in days for experiment results. Use -1 for cumulative. Only -1, 1, and 7 allowed for cloud experiments. */
		defaultRollupWindow?: number;
		/** Default chance-to-beat threshold used for Bayesian results. */
		defaultChanceToBeatThreshold?: number;
		/** Bayesian prior settings by metric. */
		bayesianPriors?: Array<{
			metric: {
				name: string;
				type: string;
			};
			priorMean: number;
			priorStdDev: number;
		}>;
		/** Up to 10 manually set quality scores for an experiment. The scores and weights will be added to the existing weights and scores, and then weights will be renormalized to 100. This can be set via the Statsig Console API. If targeting a default check, the weight of the check will be updated, but… */
		manualQualityScores?: Array<{
			criteriaName:
				| 'HYPOTHESIS_LENGTH'
				| 'BALANCED_EXPOSURE'
				| 'PRIMARY_METRICS_LENGTH'
				| 'SECONDARY_METRICS_LENGTH'
				| 'COMPARISON_CORRECTION'
				| 'GUARDRAIL_METRIC_TAGS'
				| 'SUFFICIENT_SAMPLE'
				| 'POWER_ANALYSIS'
				| 'SEQUENTIAL_TESTING'
				| string;
			status: 'PASSED' | 'FAILED' | 'WARNING';
			criteriaDescription: string;
			score: number;
			weight: number;
		}>;
		/** The current status of the experiment */
		status?:
			| 'active'
			| 'setup'
			| 'decision_made'
			| 'abandoned'
			| 'archived'
			| 'experiment_stopped'
			| 'assignment_stopped';
		/** ID of the launched group, null otherwise */
		launchedGroupID?: string | null;
		/** Source name of the assignment */
		assignmentSourceName?: string;
		/** Name of the source experiment for assignment */
		assignmentSourceExperimentName?: string;
		/** The Statsig ID of the creator of this experiment */
		creatorID?: string | null;
		/** The email of the creator of this experiment */
		creatorEmail?: string | null;
		/** For Warehouse Native */
		isAnalysisOnly?: boolean | null;
		/** The team name associated with the experiment, Enterprise only. */
		team?: string | null;
		/** The team ID associated with the experiment, Enterprise only. */
		teamID?: string | null;
		/** Warehouse Native Only - Allocation duration in days */
		allocationDuration?: number | null;
		/** Warehouse Native Only - Cohorted analysis duration in days */
		cohortedAnalysisDuration?: number;
		/** Warehouse Native Only - Allow cohort metrics to mature after experiment end */
		cohortedMetricsMatureAfterEnd?: boolean;
		/** Warehouse Native Only - Whether to filter to units whose experiment cohort analysis duration is complete, if cohortedAnalysisDuration exists */
		cohortWaitUntilEndToInclude?: boolean;
		/** Fixed analysis duration in days */
		fixedAnalysisDuration?: number;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
		/** Warehouse Native only - whether to automatically run topline and projected launch impact calculations when reloading experiments. */
		autoLoadToplineImpact?: boolean;
		/** Warehouse Native only - end time for analysis only experiments */
		analysisEndTime?: string;
		/** Array of criteria for filtering assignment sources. */
		assignmentSourceFilters?: Array<{
			/** Column to filter on. */
			column?: string;
			condition:
				| 'in'
				| 'not_in'
				| '='
				| '>'
				| '<'
				| '>='
				| '<='
				| 'is_null'
				| 'non_null'
				| 'contains'
				| 'not_contains'
				| 'sql_filter'
				| 'starts_with'
				| 'ends_with'
				| 'after_exposure'
				| 'before_exposure'
				| 'is_true'
				| 'is_false';
			/** Optional array of values for the criterion to match against. */
			values?: Array<string>;
		}>;
		/** The mode of analysis for the experiment, e.g frequentist, bayesian, sprt */
		analyticsType?: 'frequentist' | 'bayesian' | 'sprt';
		/** SPRT power parameter percentage used as the default for experiment analysis. */
		defaultSPRTPowerParam?: number;
		/** Default MDE value for every metric if one isn't provided. Only used in manual mode. */
		defaultSPRTMDE?: number;
		/** In manual mode, mde/mean/stdDev must be provided for every metric in the experiment. In in_experiment_control, only the mde is needed for every metric, or the defaultSPRTMDE field must be passed. */
		sprtBaselineMode?: 'manual' | 'in_experiment_control';
		/** The SPRT values for use in the experiment. */
		sprtMDESettings?: Array<{
			metricKey: string;
			groupSettings: Array<{
				groupKey: string;
				mde: number;
				mean?: number;
				stdDev?: number;
			}>;
		}>;
		/** Whether this is a Statsig Sidecar experiment. `sidecarEditorURL`, `sidecarURLFilters`, `sidecarDisableAutoRun`, and `sidecarPrerunScript` are saved only when this is `true`. */
		isSidecar?: boolean;
		/** Sidecar (Visual Editor) only: the URL of the page being modified. The Visual Editor cannot open without it, and it must be an `http` or `https` URL. */
		sidecarEditorURL?: string;
		/** Sidecar (Visual Editor) only: filters on the current URL used to determine whether the experiment should be applied. Each entry looks like `{ "type": "contains", "value": "/pricing" }`, where `type` is `contains`, `equals`, `regex`, or `path`. Put `type` inside each filter object, not alongside… */
		sidecarURLFilters?: Array<{
			type: 'contains' | 'equals' | 'regex' | 'path';
			value: string;
		}>;
		/** Sidecar (Visual Editor) only: whether to disable auto-running the experiment on page load. By default the experiment auto runs. */
		sidecarDisableAutoRun?: boolean;
		/** Sidecar (Visual Editor) only: a script to run before the experiment starts. Send `null` to clear it. */
		sidecarPrerunScript?: string | null;
		/** Experiment notes reported after experiment completes */
		decisionReason?: string;
		/** User dimensions that will be computed for every metric in WHN */
		preComputedUserDimensions?: Array<{
			propertySource?: string;
			name: string;
		}>;
		/** CURE Covariates to use in this experiment */
		cureCovariates?: Array<{
			name: string;
			type: string;
		}>;
		/** The stratified sampling settings for the experiment */
		stratifiedSampling?: {
			status: 'pending' | 'success' | 'error';
			metric?: {
				name: string;
				type?: string;
				startDate: string;
				endDate: string;
			};
			entityPropertySource?: {
				propertySourceName: string;
				column: string;
			};
			csv?: {
				original: string;
				identifier: string;
			};
			/** Whether successful stratified sampling is currently used for experiment assignment. */
			useStratifiedSalt?: boolean;
			/** Whether stratified sampling was configured to use allocated units directly. */
			useUnits?: boolean;
			/** Observed reduction in delta after running stratified sampling. */
			deltaReduction?: number;
			/** Observed reduction in spread after running stratified sampling. */
			spreadReduction?: number;
		} | null;
		enabledNonProdEnvironments?: Array<string>;
	};
	'experiments.versions.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Only return versions last modified on or after this date. Expected valid date in the form of YYYY-MM-DD */
		startDate?: string;
		/** Only return versions last modified on or before this date, inclusive. Expected valid date in the form of YYYY-MM-DD */
		endDate?: string;
	};
	'exports.getStatus': {
		/** Inclusive start date (YYYY-MM-DD, UTC). Must be a real calendar date. Range with endDate cannot exceed 90 days. */
		startDate: string;
		/** Inclusive end date (YYYY-MM-DD, UTC). Must be a real calendar date and >= startDate. Range cannot exceed 90 days. */
		endDate: string;
		/** Warehouse export dataset. Omit to return both exposures and events. A missing day is either not run or exported 0 rows that day. */
		dataset?: 'exposures' | 'events';
		/** Uses the same rule as each row. success = ROWS_INSERTED/FILE_CREATED/%Other, or any unknown code that does not contain "error". failed = ERROR/EXPORT_ERROR/INTERNAL_SERVER_ERROR, or any unknown code that contains "error". */
		status?: 'success' | 'failed';
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'exposureCount.list': {
		experiments?: string | Array<string>;
		gates?: string | Array<string>;
		dynamicConfigs?: string | Array<string>;
	};
	'gates.alertsResolve.create': {
		/** id */
		id: string;
		/** metric id */
		metricId: string;
		/** Reason for resolving the alert */
		reasoning?: string;
	};
	'gates.archive.replace': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		forceArchive?: boolean;
		/** The reason for archiving the gate */
		archiveReason?: string;
	};
	'gates.checks.get': {
		/** id */
		id: string;
	};
	'gates.codeCleanup.create': {
		/** id */
		id: string;
	};
	'gates.create': {
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The gate display name */
		name?: string;
		isEnabled?: boolean;
		description?: string;
		rules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			/** The return value of the rule. */
			returnValue?: Record<string, StatsigJsonValue>;
			/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
			pendingAutomatedRollouts?: Array<{
				time?: number;
				passPercent: number;
				phaseDurationMs?: number;
			}>;
			/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
			safeguard?: {
				alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
				guardrailAlerts: Array<string>;
				toplineAlerts?: Array<string> | null;
				toplineEvaluationPeriodInMs?: number | null | -1;
				manualEvaluationRenewalTimeInMs?: number | null;
			} | null;
		}>;
		tags?: Array<string>;
		type?: 'PERMANENT' | 'TEMPORARY';
		idType?: string;
		targetApps?: string | Array<string>;
		creatorID?: string | null;
		creatorEmail?: string | null;
		team?: string | null;
		teamID?: string | null;
		measureMetricLifts?: boolean;
		monitoringMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** Whether reviews are required for this gate. If a gate has reviews required due to a project-level or team-level setting, setting this will have no effect. */
		reviewSettings?: {
			requiredReview: boolean;
		};
		releasePipelineID?: string | null;
		/** Optional safe-change strategy for risky gate rule increases. When required by policy, clients should retry with this field set after user confirmation. */
		gradual_rollout_strategy?: {
			/** Use "gradual" to apply a gradual rollout to risky gate rule increases, or "bypass" to explicitly apply the direct change. */
			type: 'gradual' | 'bypass';
			/** Optional rollout phases in the same shape used by the product rollout editor. If omitted for "gradual", the server default schedule is used. */
			phases?: Array<{
				time?: number;
				pass_percent: number;
				isComplete: boolean;
				timeString?: string;
				/** Used for progressive rollouts to calculate when the next phase can start */
				phaseDurationMs?: number;
			}>;
		};
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
		/** The gate name ID */
		id?: string;
		isTemplate?: boolean;
	};
	'gates.delete': {
		/** id */
		id: string;
	};
	'gates.disable': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
	};
	'gates.dynamicConfigReferences.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.eligibleReviewers.get': {
		/** id */
		id: string;
	};
	'gates.enable': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
	};
	'gates.experimentReferences.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.gateReferences.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.get': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
	};
	'gates.launch.replace': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
	};
	'gates.list': {
		/** Filter by idType */
		idType?: string | Array<string>;
		/** Filter by type */
		type?: 'TEMPORARY' | 'PERMANENT' | 'STALE' | 'TEMPLATE';
		/** Filter by typeReason */
		typeReason?:
			| 'NONE'
			| 'STALE_PROBABLY_LAUNCHED'
			| 'STALE_PROBABLY_UNLAUNCHED'
			| 'STALE_PROBABLY_FORGOTTEN'
			| 'STALE_NO_RULES'
			| 'STALE_PROBABLY_DEAD_CHECK'
			| 'STALE_EMPTY_CHECKS'
			| 'STALE_ALL_TRUE'
			| 'STALE_ALL_FALSE';
		/** Filter by pass rate of the gates, as determined by a sampling of overall true/false values returned: 0, 100, or INBETWEEN (pass rate greater than zero but less than 100) */
		passRate?: '0' | '100' | 'INBETWEEN' | Array<'0' | '100' | 'INBETWEEN'>;
		/** Filter by rollout rate of the gates: 0 (all rules are set to pass 0%), 100 (all rules pass 100% including an "everyone" catch all rule), or INBETWEEN (at least one rule has a pass rate greater than 0 but less than 100) */
		rolloutRate?: '0' | '100' | 'INBETWEEN' | Array<'0' | '100' | 'INBETWEEN'>;
		/** Filter by release pipeline ID */
		releasePipelineID?: string | null;
		/** Filter by team ID */
		teamID?: string;
		/** Filter by target app ID */
		targetAppID?: string;
		/** Include archived gates in the response */
		includeArchived?: boolean;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on archived gates. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** Filter gates by whether "Store 0/100 Exposures" is enabled. */
		store0100Exposures?: boolean;
		/** Name of the creator. */
		creatorName?: string | null;
		/** ID of the user who created the entity. */
		creatorID?: string | null;
		/** Filter by tags */
		tags?: string | Array<string>;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.loadPulse.create': {
		/** id */
		id: string;
		refresh?: 'full' | 'incremental' | 'metric';
		metricIDs?: Array<string>;
		ruleId: string;
		turboMode?: boolean;
	};
	'gates.overrides.create': {
		/** id */
		id: string;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID: string | null;
			/** List of passing IDs */
			passingIDs: Array<string>;
			/** List of failing IDs */
			failingIDs: Array<string>;
		}>;
		/** List of user IDs */
		passingUserIDs?: Array<string>;
		/** List of user IDs */
		failingUserIDs?: Array<string>;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string>;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string>;
	};
	'gates.overrides.delete': {
		/** id */
		id: string;
	};
	'gates.overrides.get': {
		/** id */
		id: string;
	};
	'gates.overrides.update': {
		/** id */
		id: string;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID: string | null;
			/** List of passing IDs */
			passingIDs: Array<string>;
			/** List of failing IDs */
			failingIDs: Array<string>;
		}>;
		/** List of user IDs */
		passingUserIDs?: Array<string>;
		/** List of user IDs */
		failingUserIDs?: Array<string>;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string>;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string>;
	};
	'gates.overridesUserID.delete': {
		/** Gate name */
		id: string;
		/** User ID to remove from the override */
		userID: string;
		/** Whether the user ID was overridden to pass or fail the gate. */
		groupID: 'pass' | 'fail';
	};
	'gates.replace': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The gate display name */
		name?: string;
		isEnabled: boolean;
		description: string;
		rules: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			/** The return value of the rule. */
			returnValue?: Record<string, StatsigJsonValue>;
			/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
			pendingAutomatedRollouts?: Array<{
				time?: number;
				passPercent: number;
				phaseDurationMs?: number;
			}>;
			/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
			safeguard?: {
				alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
				guardrailAlerts: Array<string>;
				toplineAlerts?: Array<string> | null;
				toplineEvaluationPeriodInMs?: number | null | -1;
				manualEvaluationRenewalTimeInMs?: number | null;
			} | null;
		}>;
		tags?: Array<string>;
		type?: 'PERMANENT' | 'TEMPORARY';
		idType?: string;
		targetApps?: string | Array<string>;
		creatorID?: string | null;
		creatorEmail?: string | null;
		team?: string | null;
		teamID?: string | null;
		measureMetricLifts?: boolean;
		monitoringMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** Whether reviews are required for this gate. If a gate has reviews required due to a project-level or team-level setting, setting this will have no effect. */
		reviewSettings?: {
			requiredReview: boolean;
		};
		releasePipelineID?: string | null;
		/** Optional safe-change strategy for risky gate rule increases. When required by policy, clients should retry with this field set after user confirmation. */
		gradual_rollout_strategy?: {
			/** Use "gradual" to apply a gradual rollout to risky gate rule increases, or "bypass" to explicitly apply the direct change. */
			type: 'gradual' | 'bypass';
			/** Optional rollout phases in the same shape used by the product rollout editor. If omitted for "gradual", the server default schedule is used. */
			phases?: Array<{
				time?: number;
				pass_percent: number;
				isComplete: boolean;
				timeString?: string;
				/** Used for progressive rollouts to calculate when the next phase can start */
				phaseDurationMs?: number;
			}>;
		};
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
	};
	'gates.reviews.create': {
		id: string;
		/** Human-readable description of the proposed change. */
		description: string;
		/** User IDs to request review from. */
		reviewer_ids?: Array<string>;
		/** Reviewer group IDs to request review from. */
		reviewer_group_ids?: Array<string>;
		/** The proposed change. Provide exactly one of `rules`, `is_enabled`, `is_archived`, `delete`, `resalt`, `disable_reviews_locally`, `team_id`, `release_pipeline_id`, `id_type`, `allow_self_approval`, `target_app_ids`, `owners`, or `allowed_reviewers`. */
		change: {
			/** Proposed full rule set for the gate. Same shape as the gate update contract. */
			rules?: Array<{
				/** The name of this rule. */
				name: string;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage: number;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				/** The environments this rule is enabled for. */
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string;
				/** The return value of the rule. */
				returnValue?: Record<string, StatsigJsonValue>;
				/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
				pendingAutomatedRollouts?: Array<{
					time?: number;
					passPercent: number;
					phaseDurationMs?: number;
				}>;
				/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
				safeguard?: {
					alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
					guardrailAlerts: Array<string>;
					toplineAlerts?: Array<string> | null;
					toplineEvaluationPeriodInMs?: number | null | -1;
					manualEvaluationRenewalTimeInMs?: number | null;
				} | null;
			}>;
			/** Proposed enabled state for the gate. An explicit target, not a toggle. */
			is_enabled?: boolean;
			/** Proposed archived state for the gate. `true` archives, `false` unarchives. */
			is_archived?: boolean;
			/** Delete the gate. Set to `true`. */
			delete?: true;
			/** Re-randomize the gate's salt. Set to `true`. */
			resalt?: true;
			/** Stop requiring review on this gate. Set to `true`. */
			disable_reviews_locally?: true;
			/** Reassign the gate to this team (review type `update_team`). */
			team_id?: string;
			/** Set the gate's release pipeline (review type `update_release_pipeline`). */
			release_pipeline_id?: string;
			/** Change the gate's primary unit ID type (review type `edit_id_type`). */
			id_type?: string;
			/** Whether this gate's reviews may be self-approved (review type `update_allow_self_approval`). */
			allow_self_approval?: boolean;
			/** Replace the gate's target applications (review type `update_target_applications`). */
			target_app_ids?: Array<string>;
			/** Replace the gate's owners (review type `update_owners`). */
			owners?: Array<{
				/** User ID (or SDK key ID) of the owner. */
				owner_id: string;
				/** Owner kind. Defaults to `user`. */
				owner_type?: 'user' | 'sdk_key';
			}>;
			/** Set who may review this gate (review type `allowed_reviewers`). */
			allowed_reviewers?: {
				/** User IDs allowed to review. Replaces the existing set. */
				user_ids?: Array<string>;
				/** Reviewer group IDs allowed to review. Replaces the existing set. */
				group_ids?: Array<string>;
			};
		};
	};
	'gates.reviews.delete': {
		id: string;
		reviewID: string;
	};
	'gates.reviews.get': {
		id: string;
		reviewID: string;
	};
	'gates.reviews.list': {
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.reviews.replace': {
		id: string;
		reviewID: string;
		/** Updated human-readable description of the proposed change. */
		description?: string;
		/** Replacement set of user IDs to request review from. Replaces the existing set. */
		reviewer_ids?: Array<string>;
		/** Replacement set of reviewer group IDs to request review from. Replaces the existing set. */
		reviewer_group_ids?: Array<string>;
		/** The proposed change. Provide exactly one of `rules`, `is_enabled`, `is_archived`, `delete`, `resalt`, `disable_reviews_locally`, `team_id`, `release_pipeline_id`, `id_type`, `allow_self_approval`, `target_app_ids`, `owners`, or `allowed_reviewers`. */
		change?: {
			/** Proposed full rule set for the gate. Same shape as the gate update contract. */
			rules?: Array<{
				/** The name of this rule. */
				name: string;
				/** Of the users that meet the conditions of this rule, what percent should return true. */
				passPercentage: number;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				/** The environments this rule is enabled for. */
				environments?: Array<string> | null;
				/** The Statsig ID of this rule. */
				id?: string;
				/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
				baseID?: string;
				/** The return value of the rule. */
				returnValue?: Record<string, StatsigJsonValue>;
				/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
				pendingAutomatedRollouts?: Array<{
					time?: number;
					passPercent: number;
					phaseDurationMs?: number;
				}>;
				/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
				safeguard?: {
					alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
					guardrailAlerts: Array<string>;
					toplineAlerts?: Array<string> | null;
					toplineEvaluationPeriodInMs?: number | null | -1;
					manualEvaluationRenewalTimeInMs?: number | null;
				} | null;
			}>;
			/** Proposed enabled state for the gate. An explicit target, not a toggle. */
			is_enabled?: boolean;
			/** Proposed archived state for the gate. `true` archives, `false` unarchives. */
			is_archived?: boolean;
			/** Delete the gate. Set to `true`. */
			delete?: true;
			/** Re-randomize the gate's salt. Set to `true`. */
			resalt?: true;
			/** Stop requiring review on this gate. Set to `true`. */
			disable_reviews_locally?: true;
			/** Reassign the gate to this team (review type `update_team`). */
			team_id?: string;
			/** Set the gate's release pipeline (review type `update_release_pipeline`). */
			release_pipeline_id?: string;
			/** Change the gate's primary unit ID type (review type `edit_id_type`). */
			id_type?: string;
			/** Whether this gate's reviews may be self-approved (review type `update_allow_self_approval`). */
			allow_self_approval?: boolean;
			/** Replace the gate's target applications (review type `update_target_applications`). */
			target_app_ids?: Array<string>;
			/** Replace the gate's owners (review type `update_owners`). */
			owners?: Array<{
				/** User ID (or SDK key ID) of the owner. */
				owner_id: string;
				/** Owner kind. Defaults to `user`. */
				owner_type?: 'user' | 'sdk_key';
			}>;
			/** Set who may review this gate (review type `allowed_reviewers`). */
			allowed_reviewers?: {
				/** User IDs allowed to review. Replaces the existing set. */
				user_ids?: Array<string>;
				/** Reviewer group IDs allowed to review. Replaces the existing set. */
				group_ids?: Array<string>;
			};
		};
	};
	'gates.reviewsApprove.replace': {
		id: string;
		reviewID: string;
		/** Optional comment recorded with the approval. */
		reason?: string;
	};
	'gates.reviewsCommit.replace': {
		id: string;
		reviewID: string;
		/** Skip the configured pre-commit webhook and apply the reviewed change immediately. Personal keys require the `bypass_precommit_webhook` permission. An omitted value bypasses automatically for ownerless `omni_read_write` Console API keys; set to `false` to run the configured webhook workflow. */
		bypass_webhook?: boolean;
	};
	'gates.reviewsReject.replace': {
		id: string;
		reviewID: string;
		/** Required reason for rejecting the review. */
		reason: string;
	};
	'gates.rule.create': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The name of this rule. */
		name: string;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage: number;
		/** An array of Condition objects. */
		conditions: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?:
				| 'any'
				| 'none'
				| 'any_case_sensitive'
				| 'none_case_sensitive'
				| 'str_contains_any'
				| 'str_contains_none'
				| 'gt'
				| 'lt'
				| 'lte'
				| 'gte'
				| 'version_gt'
				| 'version_lt'
				| 'version_gte'
				| 'version_lte'
				| 'version_eq'
				| 'after'
				| 'before'
				| 'on'
				| 'is_null'
				| 'is_not_null'
				| 'str_matches'
				| 'encoded_any'
				| 'array_contains_any'
				| 'array_contains_none'
				| 'array_contains_all'
				| 'not_array_contains_all';
			field?: string | null;
			customID?: string | null;
			type:
				| 'app_version'
				| 'browser_name'
				| 'browser_version'
				| 'country'
				| 'custom_field'
				| 'email'
				| 'environment_tier'
				| 'fails_gate'
				| 'fails_segment'
				| 'ip_address'
				| 'locale'
				| 'os_name'
				| 'os_version'
				| 'passes_gate'
				| 'passes_segment'
				| 'public'
				| 'time'
				| 'unit_id'
				| 'user_id'
				| 'user_agent'
				| 'url'
				| 'javascript'
				| 'device_model'
				| 'target_app'
				| 'experiment_group';
		}>;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue>;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number;
			passPercent: number;
			phaseDurationMs?: number;
		}>;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
			guardrailAlerts: Array<string>;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: number | null | -1;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	};
	'gates.rules.delete': {
		/** Gate ID */
		id: string;
		/** Rule ID */
		ruleID: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
	};
	'gates.rules.get': {
		/** id */
		id: string;
	};
	'gates.rules.update': {
		/** Gate ID */
		id: string;
		/** Rule ID */
		ruleID: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The name of this rule. */
		name?: string;
		/** Of the users that meet the conditions of this rule, what percent should return true. */
		passPercentage?: number;
		/** An array of Condition objects. */
		conditions?: Array<{
			targetValue?: (Array<string> | Array<number> | string | number) | null;
			operator?:
				| 'any'
				| 'none'
				| 'any_case_sensitive'
				| 'none_case_sensitive'
				| 'str_contains_any'
				| 'str_contains_none'
				| 'gt'
				| 'lt'
				| 'lte'
				| 'gte'
				| 'version_gt'
				| 'version_lt'
				| 'version_gte'
				| 'version_lte'
				| 'version_eq'
				| 'after'
				| 'before'
				| 'on'
				| 'is_null'
				| 'is_not_null'
				| 'str_matches'
				| 'encoded_any'
				| 'array_contains_any'
				| 'array_contains_none'
				| 'array_contains_all'
				| 'not_array_contains_all';
			field?: string | null;
			customID?: string | null;
			type:
				| 'app_version'
				| 'browser_name'
				| 'browser_version'
				| 'country'
				| 'custom_field'
				| 'email'
				| 'environment_tier'
				| 'fails_gate'
				| 'fails_segment'
				| 'ip_address'
				| 'locale'
				| 'os_name'
				| 'os_version'
				| 'passes_gate'
				| 'passes_segment'
				| 'public'
				| 'time'
				| 'unit_id'
				| 'user_id'
				| 'user_agent'
				| 'url'
				| 'javascript'
				| 'device_model'
				| 'target_app'
				| 'experiment_group';
		}>;
		/** The environments this rule is enabled for. */
		environments?: Array<string> | null;
		/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
		baseID?: string;
		/** The return value of the rule. */
		returnValue?: Record<string, StatsigJsonValue>;
		/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
		pendingAutomatedRollouts?: Array<{
			time?: number;
			passPercent: number;
			phaseDurationMs?: number;
		}>;
		/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
		safeguard?: {
			alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
			guardrailAlerts: Array<string>;
			toplineAlerts?: Array<string> | null;
			toplineEvaluationPeriodInMs?: number | null | -1;
			manualEvaluationRenewalTimeInMs?: number | null;
		} | null;
	};
	'gates.rulesPulseLoadHistory.list': {
		/** Gate ID */
		id: string;
		/** Rule ID */
		ruleID: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'gates.rulesPulseResults.get': {
		/** Gate ID */
		id: string;
		/** Rule ID */
		ruleID: string;
		/** Whether to apply CUPED. Allowed values are "true" or "false". */
		cuped?: string;
		/** Confidence interval (0-100) */
		confidence?: string;
	};
	'gates.unarchive.replace': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The reason for unarchiving the gate */
		unarchiveReason?: string;
	};
	'gates.update': {
		/** id */
		id: string;
		/** When "true", populate archivedAt / archivedBy* / archiveReason on the gate when it is currently archived. When omitted or "false", those fields are absent from the response. */
		includeArchiveMetadata?: boolean;
		/** The gate display name */
		name?: string;
		isEnabled?: boolean;
		description?: string;
		rules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			/** An array of Condition objects. */
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_gate'
					| 'fails_segment'
					| 'ip_address'
					| 'locale'
					| 'os_name'
					| 'os_version'
					| 'passes_gate'
					| 'passes_segment'
					| 'public'
					| 'time'
					| 'unit_id'
					| 'user_id'
					| 'user_agent'
					| 'url'
					| 'javascript'
					| 'device_model'
					| 'target_app'
					| 'experiment_group';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			/** The return value of the rule. */
			returnValue?: Record<string, StatsigJsonValue>;
			/** Automated rollout phases that are scheduled but not yet complete. Writable on create/update; also returned on read. `time` is an epoch-seconds timestamp and is required unless `phaseDurationMs` is set. `phaseDurationMs` schedules the phase relative to the previous one. A `time` in the past is… */
			pendingAutomatedRollouts?: Array<{
				time?: number;
				passPercent: number;
				phaseDurationMs?: number;
			}>;
			/** Safeguard configuration for automated rollback/pause actions when linked alerts fire. */
			safeguard?: {
				alertAction: 'rollback_to_0' | 'rollout_to_100' | 'pause';
				guardrailAlerts: Array<string>;
				toplineAlerts?: Array<string> | null;
				toplineEvaluationPeriodInMs?: number | null | -1;
				manualEvaluationRenewalTimeInMs?: number | null;
			} | null;
		}>;
		tags?: Array<string>;
		type?: 'PERMANENT' | 'TEMPORARY';
		idType?: string;
		targetApps?: string | Array<string>;
		creatorID?: string | null;
		creatorEmail?: string | null;
		team?: string | null;
		teamID?: string | null;
		measureMetricLifts?: boolean;
		monitoringMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** Whether reviews are required for this gate. If a gate has reviews required due to a project-level or team-level setting, setting this will have no effect. */
		reviewSettings?: {
			requiredReview: boolean;
		};
		releasePipelineID?: string | null;
		/** Optional safe-change strategy for risky gate rule increases. When required by policy, clients should retry with this field set after user confirmation. */
		gradual_rollout_strategy?: {
			/** Use "gradual" to apply a gradual rollout to risky gate rule increases, or "bypass" to explicitly apply the direct change. */
			type: 'gradual' | 'bypass';
			/** Optional rollout phases in the same shape used by the product rollout editor. If omitted for "gradual", the server default schedule is used. */
			phases?: Array<{
				time?: number;
				pass_percent: number;
				isComplete: boolean;
				timeString?: string;
				/** Used for progressive rollouts to calculate when the next phase can start */
				phaseDurationMs?: number;
			}>;
		};
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
	};
	'gates.versions.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Only return versions last modified on or after this date. Expected valid date in the form of YYYY-MM-DD */
		startDate?: string;
		/** Only return versions last modified on or before this date, inclusive. Expected valid date in the form of YYYY-MM-DD */
		endDate?: string;
	};
	'holdouts.create': {
		/** name of the holdout */
		name: string;
		/** description of the holdout */
		description?: string;
		/** type of id */
		idType?: string;
		/** id of the team */
		teamID?: string | null;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
	};
	'holdouts.delete': {
		/** id */
		id: string;
	};
	'holdouts.get': {
		/** id */
		id: string;
	};
	'holdouts.list': {
		/** Name of the creator. */
		creatorName?: string | null;
		/** ID of the user who created the entity. */
		creatorID?: string | null;
		/** Filter by tags */
		tags?: string | Array<string>;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'holdouts.overrides.create': {
		/** id */
		id: string;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID: string | null;
			/** List of passing IDs */
			passingIDs: Array<string>;
			/** List of failing IDs */
			failingIDs: Array<string>;
		}>;
		/** List of user IDs */
		passingUserIDs?: Array<string>;
		/** List of user IDs */
		failingUserIDs?: Array<string>;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string>;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string>;
	};
	'holdouts.overrides.delete': {
		/** id */
		id: string;
	};
	'holdouts.overrides.get': {
		/** id */
		id: string;
	};
	'holdouts.overrides.update': {
		/** id */
		id: string;
		environmentOverrides?: Array<{
			/** Environment */
			environment?: string | null;
			/** Unit ID */
			unitID: string | null;
			/** List of passing IDs */
			passingIDs: Array<string>;
			/** List of failing IDs */
			failingIDs: Array<string>;
		}>;
		/** List of user IDs */
		passingUserIDs?: Array<string>;
		/** List of user IDs */
		failingUserIDs?: Array<string>;
		/** Optional list of custom IDs */
		passingCustomIDs?: Array<string>;
		/** Optional list of custom IDs */
		failingCustomIDs?: Array<string>;
	};
	'holdouts.pulseResults.get': {
		/** id */
		id: string;
		/** Whether to apply CUPED. Allowed values are "true" or "false". */
		cuped?: string;
		/** Confidence interval (0-100) */
		confidence?: string;
	};
	'holdouts.replace': {
		/** id */
		id: string;
		/** enable or disable the holdout */
		isEnabled: boolean;
		/** brief summary of what the holdout is being used for */
		description: string;
		/** percentage of users between 0-10% to pass through the holdout. For a three-group holdout, this is the total, between 0-66.6% in steps of 0.2%, split evenly between its status quo and shipped groups */
		passPercentage: number;
		/** an array of gate IDs which this holdout is applied to */
		gateIDs: Array<string>;
		/** an array of experiment IDs which this holdout is applied to */
		experimentIDs: Array<string>;
		/** an array of layer IDs which this holdout is applied to */
		layerIDs: Array<string>;
		/** whether the holdout is being applied to all new gates */
		isGlobal: boolean;
		/** the ID of the gate that the holdout is targeting; an empty string clears it, null leaves it unchanged */
		targetingGateID: string | null;
		monitoringMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
	};
	'holdouts.team.replace': {
		id: string;
		/** Assigns an existing team in your project. Set `null` to remove the team, unless your project requires teams. */
		teamID: string | null;
	};
	'holdouts.update': {
		/** id */
		id: string;
		/** enable or disable the holdout */
		isEnabled?: boolean;
		/** brief summary of what the holdout is being used for */
		description?: string;
		/** percentage of users between 0-10% to pass through the holdout. For a three-group holdout, this is the total, between 0-66.6% in steps of 0.2%, split evenly between its status quo and shipped groups */
		passPercentage?: number;
		/** an array of gate IDs which this holdout is applied to */
		gateIDs?: Array<string>;
		/** an array of experiment IDs which this holdout is applied to */
		experimentIDs?: Array<string>;
		/** an array of layer IDs which this holdout is applied to */
		layerIDs?: Array<string>;
		/** whether the holdout is being applied to all new gates */
		isGlobal?: boolean;
		/** the ID of the gate that the holdout is targeting; an empty string clears it, null leaves it unchanged */
		targetingGateID?: string | null;
		monitoringMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** Warehouse Native: UTC hour (0-23) for scheduled reloads. Null turns them off. */
		scheduledReloadHour?: number | null;
		/** Scheduled reload type. */
		scheduledReloadType?: 'full' | 'incremental';
		/** Days to reload, 0-6 (0 = Sunday). Null means every day. */
		scheduledReloadDays?: Array<number> | null;
		/** Run scheduled reloads in Turbo mode. */
		turboMode?: boolean;
	};
	'ingestion.backfill.create': {
		/** Expected valid date in the form of YYYY-MM-DD */
		datestamp_start: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		datestamp_end: string;
		type:
			| 'redshift'
			| 'bigquery-v2'
			| 'snowflake-v2'
			| 'databricks'
			| 'azure-synapse'
			| 's3'
			| 'athena'
			| 'adls';
		source?: (string | Array<string>) | null;
		dataset:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
	};
	'ingestion.connectionDatabricks.create': {
		token: string;
		host: string;
		path: string;
		deltaSharingCredentials?: string;
		verified?: boolean;
	};
	'ingestion.create': {
		dataset: 'Metrics' | 'Events' | 'Exposures' | 'export_exposures';
		column_mapping?:
			| {
					/** The unique user identifier this metric is for. This might not necessarily be a user_id - it could be a custom_id of some kind. Make sure this is in the same format as your logged unit_ids. */
					unit_id: string;
					/** The id_type the unit_id represents. Must be valid id_type. Default Statsig types are user_id/stable_id, but you may have generated custom id_types. Make sure this matches (case sensitive) a customID in your project, or you won’t get experiment results. */
					id_type: string;
					/** Date of the daily metric, ISO formatted (ex. 2021-02-17). We’ll load custom metrics to whatever date you use here. */
					dateid: string;
					/** String format. Not null. Length < 128 characters. */
					metric_name: string;
					/** Numeric value for the metric. This OR both of numerator and denominator need to be provided. */
					metric_value?: string;
					/** Required for ratio metrics. If present along with a denominator in any record, the metric will be treated as ratio and only calculated for users with non-null denominators */
					numerator?: string;
					/** Required for ratio metrics. If present along with a numerator in any record, the metric will be treated as ratio and only calculated for users with non-null numerators. */
					denominator?: string;
			  }
			| {
					/** The unique user identifier this event is for. This might not necessarily be a single column for userID - it could be spread across multiple columns for deviceID etc. */
					unit_id?: string;
					/** Name of the event. String under 128 characters, using ‘_’ for spaces. */
					event_name: string;
					/** Unix timestamp in seconds of the event (ex. 1613584800) */
					timestamp: string;
					ids: { [key: string]: string };
					metadata?: { [key: string]: string };
					metadata_object?: string;
					event_value?: string;
			  }
			| {
					/** Unique identifier for the experiment. */
					experiment: string;
					/** Unique identifier for the experiment groups. */
					group_id: string;
					/** The unique user identifier this exposure is for. This might not necessarily be a single column for userID - it could be spread across multiple columns for deviceID etc. */
					unit_id?: string;
					/** Unix timestamp in seconds of the event (ex. 1613584800) */
					timestamp: string;
					ids: { [key: string]: string };
					metadata?: { [key: string]: string };
					metadata_object?: string;
					event_value?: string;
			  };
		type:
			| 'redshift'
			| 'bigquery-v2'
			| 'snowflake-v2'
			| 'databricks'
			| 'azure-synapse'
			| 's3'
			| 'athena'
			| 'adls';
		source_name: string;
		query?: string;
		use_delta_sharing?: true;
		share?: string;
		schema?: string;
		table?: string;
		enabled?: boolean;
	};
	'ingestion.delete': {
		type:
			| 'redshift'
			| 'bigquery-v2'
			| 'snowflake-v2'
			| 'databricks'
			| 'azure-synapse'
			| 's3'
			| 'athena'
			| 'adls';
		dataset:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
		source_name?: string;
	};
	'ingestion.eventsCount.get': {
		source_name?: string;
		event_name?: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		start_date: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		end_date: string;
	};
	'ingestion.eventsDelta.get': {
		source_name?: string;
		event_name?: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		start_date: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		end_date: string;
	};
	'ingestion.getStatus': {
		/** Expected valid date in the form of YYYY-MM-DD */
		startDate: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		endDate: string;
		source?: string;
		dataset?:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
		status?:
			| 'IMPORT_SUCCESSFUL'
			| 'ROWS_INSERTED'
			| 'LOADED_EMPTY_DATA'
			| 'IMPORT_SCHEDULED'
			| 'IMPORT_RESCHEDULED'
			| 'IMPORT_STARTED'
			| 'FILE_CREATED'
			| 'DOWNLOAD_COMPLETED'
			| 'BACKFILL_REQUESTED'
			| 'BACKFILL_STARTED'
			| 'ERROR'
			| 'CONNECTION_CONFIG_ERROR'
			| 'SSH_ERROR'
			| 'QUERY_CONSTRUCTION_ERROR'
			| 'INTERNAL_WRITE_ERROR_METRICS'
			| 'INTERNAL_WRITE_ERROR_EVENTS'
			| 'INTERNAL_WRITE_ERROR_EXPOSURES'
			| 'QUERY_ERROR'
			| 'PARTIAL_IMPORT_ERROR'
			| 'SETUP_ERROR'
			| 'AUTHENTICATION_ERROR'
			| 'CONNECTION_ERROR'
			| 'INTERNAL_SERVER_ERROR'
			| 'BULK_LOAD_ERROR'
			| 'BULK_LOAD_SUCCESSFUL'
			| '%Other';
		statuses?: Array<
			| 'IMPORT_SUCCESSFUL'
			| 'ROWS_INSERTED'
			| 'LOADED_EMPTY_DATA'
			| 'IMPORT_SCHEDULED'
			| 'IMPORT_RESCHEDULED'
			| 'IMPORT_STARTED'
			| 'FILE_CREATED'
			| 'DOWNLOAD_COMPLETED'
			| 'BACKFILL_REQUESTED'
			| 'BACKFILL_STARTED'
			| 'ERROR'
			| 'CONNECTION_CONFIG_ERROR'
			| 'SSH_ERROR'
			| 'QUERY_CONSTRUCTION_ERROR'
			| 'INTERNAL_WRITE_ERROR_METRICS'
			| 'INTERNAL_WRITE_ERROR_EVENTS'
			| 'INTERNAL_WRITE_ERROR_EXPOSURES'
			| 'QUERY_ERROR'
			| 'PARTIAL_IMPORT_ERROR'
			| 'SETUP_ERROR'
			| 'AUTHENTICATION_ERROR'
			| 'CONNECTION_ERROR'
			| 'INTERNAL_SERVER_ERROR'
			| 'BULK_LOAD_ERROR'
			| 'BULK_LOAD_SUCCESSFUL'
			| '%Other'
		>;
	};
	'ingestion.list': {
		type:
			| 'redshift'
			| 'bigquery-v2'
			| 'snowflake-v2'
			| 'databricks'
			| 'azure-synapse'
			| 's3'
			| 'athena'
			| 'adls';
		dataset:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
		source_name?: string;
	};
	'ingestion.runs.get': {
		/** id */
		id: string;
	};
	'ingestion.runs.list': {
		page?: string | number;
	};
	'ingestion.schedule.create': {
		dataset:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
		scheduled_hour_pst?: number;
	};
	'ingestion.schedule.get': {
		dataset:
			| 'Events'
			| 'Metrics'
			| 'entity_properties'
			| 'export_exposures'
			| 'export_events';
	};
	'ingestion.update': {
		dataset: 'Metrics' | 'Events' | 'Exposures' | 'export_exposures';
		column_mapping?:
			| {
					/** The unique user identifier this metric is for. This might not necessarily be a user_id - it could be a custom_id of some kind. Make sure this is in the same format as your logged unit_ids. */
					unit_id: string;
					/** The id_type the unit_id represents. Must be valid id_type. Default Statsig types are user_id/stable_id, but you may have generated custom id_types. Make sure this matches (case sensitive) a customID in your project, or you won’t get experiment results. */
					id_type: string;
					/** Date of the daily metric, ISO formatted (ex. 2021-02-17). We’ll load custom metrics to whatever date you use here. */
					dateid: string;
					/** String format. Not null. Length < 128 characters. */
					metric_name: string;
					/** Numeric value for the metric. This OR both of numerator and denominator need to be provided. */
					metric_value?: string;
					/** Required for ratio metrics. If present along with a denominator in any record, the metric will be treated as ratio and only calculated for users with non-null denominators */
					numerator?: string;
					/** Required for ratio metrics. If present along with a numerator in any record, the metric will be treated as ratio and only calculated for users with non-null numerators. */
					denominator?: string;
			  }
			| {
					/** The unique user identifier this event is for. This might not necessarily be a single column for userID - it could be spread across multiple columns for deviceID etc. */
					unit_id?: string;
					/** Name of the event. String under 128 characters, using ‘_’ for spaces. */
					event_name: string;
					/** Unix timestamp in seconds of the event (ex. 1613584800) */
					timestamp: string;
					ids: { [key: string]: string };
					metadata?: { [key: string]: string };
					metadata_object?: string;
					event_value?: string;
			  }
			| {
					/** Unique identifier for the experiment. */
					experiment: string;
					/** Unique identifier for the experiment groups. */
					group_id: string;
					/** The unique user identifier this exposure is for. This might not necessarily be a single column for userID - it could be spread across multiple columns for deviceID etc. */
					unit_id?: string;
					/** Unix timestamp in seconds of the event (ex. 1613584800) */
					timestamp: string;
					ids: { [key: string]: string };
					metadata?: { [key: string]: string };
					metadata_object?: string;
					event_value?: string;
			  };
		type:
			| 'redshift'
			| 'bigquery-v2'
			| 'snowflake-v2'
			| 'databricks'
			| 'azure-synapse'
			| 's3'
			| 'athena'
			| 'adls';
		source_name?: string;
		query?: string;
		share?: string;
		schema?: string;
		table?: string;
		enabled?: boolean;
	};
	'keys.create': {
		description: string;
		type: 'SERVER' | 'CLIENT' | 'CONSOLE' | 'SCIM' | 'ORG';
		scopes?: Array<
			| 'omni_read_only'
			| 'omni_read_write'
			| 'client_download_config_specs'
			| 'none_hash_enabled'
			| 'can_access_keys'
			| 'can_impersonate'
			| 'client_can_write_user_store'
			| 'personal_read_only'
			| 'personal_read_write'
		>;
		environments?: Array<string>;
		targetAppID?: string;
		secondaryTargetAppIDs?: Array<string>;
	};
	'keys.deactivate': {
		id: string;
	};
	'keys.delete': {
		id: string;
	};
	'keys.get': {
		id: string;
	};
	'keys.list': {
		primaryTargetApp?: string;
		environment?: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'keys.rotate': {
		id: string;
	};
	'keys.update': {
		id: string;
		description?: string;
		scopes?: Array<
			| 'omni_read_only'
			| 'omni_read_write'
			| 'client_download_config_specs'
			| 'none_hash_enabled'
			| 'can_access_keys'
			| 'can_impersonate'
			| 'client_can_write_user_store'
			| 'personal_read_only'
			| 'personal_read_write'
		>;
		environments?: Array<string>;
		targetAppID?: string | null;
		secondaryTargetAppIDs?: Array<string> | null;
	};
	'layers.create': {
		/** The unique name of the layer, formatted as an ID (e.g., "A Layer" becomes "a_layer"). */
		name: string;
		/** A helpful description of what this layer does, providing context for its purpose. */
		description?: string;
		/** The type of ID used for this layer, essential for validation in services. */
		idType: string;
		/** List of target applications that this layer is associated with. */
		targetApps?: string | Array<string>;
		/** Optional identifier for the team responsible for this layer. */
		team?: string;
		/** Existing project tag names to apply to the layer. */
		tags?: Array<string>;
	};
	'layers.delete': {
		/** id */
		id: string;
	};
	'layers.experiments.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'layers.get': {
		/** id */
		id: string;
	};
	'layers.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'layers.overrides.create': {
		/** id */
		id: string;
		conditionalOverrides: Array<{
			/** Describes whether layer override is segment or gate */
			type: string;
			/** Name of override entity */
			name: string;
			experimentName: string;
			groupName: string;
			/** Optional environment scope (e.g. production, staging). Omit or pass null to target the all-environments bucket. */
			environment?: string | null;
		}>;
		idOverrides: Array<{
			/** Group that ID is overriden into */
			groupName: string;
			/** ID being overriden into a particular group */
			ids: Array<string>;
			idType?: string | null;
			environment?: string | null;
			experimentName?: string | null;
		}>;
	};
	'layers.overrides.delete': {
		/** id */
		id: string;
	};
	'layers.overrides.get': {
		/** id */
		id: string;
	};
	'layers.overrides.update': {
		/** id */
		id: string;
		/** Add a layer override */
		op: 'add';
		conditionalOverrides: Array<{
			/** Describes whether layer override is segment or gate */
			type: string;
			/** Name of override entity */
			name: string;
			experimentName: string;
			groupName: string;
			/** Optional environment scope (e.g. production, staging). Omit or pass null to target the all-environments bucket. */
			environment?: string | null;
		}>;
		idOverrides: Array<{
			/** Group that ID is overriden into */
			groupName: string;
			/** ID being overriden into a particular group */
			ids: Array<string>;
			idType?: string | null;
			environment?: string | null;
			experimentName?: string | null;
		}>;
	};
	'layers.overridesConditional.delete': {
		/** Layer name */
		id: string;
		/** Override type */
		type: 'gate' | 'segment';
		/** Name of the gate or segment being overridden */
		name: string;
		/** Experiment group the override targets */
		groupName: string;
		/** Experiment within the layer that owns the override */
		experimentName: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'layers.overridesUserID.delete': {
		/** Layer name */
		id: string;
		/** User ID to remove from the override */
		userID: string;
		/** Experiment group the override targets */
		groupName: string;
		/** Experiment within the layer that owns the override */
		experimentName: string;
		/** The unit type of the override. Defaults to the experiment unit type when omitted. */
		idType?: string;
		/** Environment the override is scoped to. Omit to target the override that applies to all environments. */
		environment?: string;
	};
	'layers.replace': {
		/** id */
		id: string;
		/** A detailed description of the layer, explaining its purpose and functionality. */
		description: string;
		/** An array of parameters associated with the layer, each defining specific attributes. */
		parameters: Array<{
			/** The name of this parameter, used for identification within the layer. */
			name: string;
			/** The data type that this parameter returns. Allowed types include: string, boolean, number, object, and array. */
			type: 'string' | 'number' | 'boolean' | 'object' | 'array';
			/** The default value for this parameter, which must match the specified type. */
			defaultValue:
				| string
				| number
				| boolean
				| Record<string, StatsigJsonValue>
				| Array<string | number | boolean | Record<string, StatsigJsonValue>>;
			/** An optional helpful description of what this layer parameter does, providing context for its purpose. */
			description?: string;
			/** Optional JSON schema for object parameters. If provided, defaultValue must satisfy the schema. */
			schema?: string | null;
		}>;
		/** List of target applications that this layer is intended for. */
		targetApps?: string | Array<string>;
		/** Existing project tag names to set on the layer. Omit to preserve current tags, or pass `[]` to clear them. */
		tags?: Array<string>;
	};
	'layers.team.replace': {
		id: string;
		/** Assigns an existing team in your project. Set `null` to remove the team, unless your project requires teams. */
		teamID: string | null;
	};
	'layers.update': {
		/** id */
		id: string;
		/** A detailed description of the layer, explaining its purpose and functionality. */
		description?: string;
		/** An array of parameters associated with the layer, each defining specific attributes. */
		parameters?: Array<{
			/** The name of this parameter, used for identification within the layer. */
			name: string;
			/** The data type that this parameter returns. Allowed types include: string, boolean, number, object, and array. */
			type: 'string' | 'number' | 'boolean' | 'object' | 'array';
			/** The default value for this parameter, which must match the specified type. */
			defaultValue:
				| string
				| number
				| boolean
				| Record<string, StatsigJsonValue>
				| Array<string | number | boolean | Record<string, StatsigJsonValue>>;
			/** An optional helpful description of what this layer parameter does, providing context for its purpose. */
			description?: string;
			/** Optional JSON schema for object parameters. If provided, defaultValue must satisfy the schema. */
			schema?: string | null;
		}>;
		/** List of target applications that this layer is intended for. */
		targetApps?: string | Array<string>;
		/** Existing project tag names to set on the layer. Omit to preserve current tags, or pass `[]` to clear them. */
		tags?: Array<string>;
	};
	'logs.list': {
		/** Logs Explorer filter syntax (same as the console filter bar), e.g. `service:console AND @status:error` or `event_name:add_to_cart`. Do not start the filter with `#`; use the `source` param to choose logs, events, or spans. */
		query?: string;
		/** Data source for `query`. Default: `logs`. Use `events` for custom events or `spans` for traces. */
		source?: 'logs' | 'events' | 'spans';
		/** Comma-separated Logs Explorer column ids to include in each row's `fields` map (e.g. `timestamp`, `user.service`, `metadata.body`, `custom_id:my_id_type`, `rule`). */
		columns?: string;
		/** Start of the time window, in milliseconds since epoch. Defaults to one hour before `end_ts` when omitted. */
		start_ts?: number;
		/** End of the time window, in milliseconds since epoch. Defaults to the current time when omitted. */
		end_ts?: number;
		/** Maximum number of events to return. Default: 100. Max: 1000. */
		limit?: number;
		/** Opaque cursor from `pagination.next_cursor` in a previous response. Pass it back verbatim as `after` to fetch the next page. Cursors deeper than 100000 rows are rejected with a 400; narrow the time window with `start_ts`/`end_ts` instead of paginating deeper. */
		after?: string;
	};
	'metrics.cancelArchive.replace': {
		/** id */
		id: string;
	};
	'metrics.create': {
		/** The name of the new metric, which identifies it within the system. */
		name: string;
		type:
			| 'ratio'
			| 'mean'
			| 'event_count_custom'
			| 'event_user'
			| 'funnel'
			| 'composite'
			| 'composite_sum'
			| 'sum'
			| 'user_warehouse'
			| 'percentile'
			| 'latest_value';
		/** Marks the metric as verified for internal trustworthiness. */
		isVerified?: boolean;
		/** Set to true to make the metric definition editable only from the Console API. */
		isReadOnly?: boolean;
		/** Array of unit types associated with the metric, such as stableID or userID. */
		unitTypes?: Array<string>;
		/** An array of event definitions used to compute the metric. For ratio metrics, each event must use count or count_distinct aggregation. */
		metricEvents?: Array<{
			/** The name of the metric event. */
			name: string;
			/** Aggregation type for the metric event. Allowed values: count, count_distinct, value, metadata. For ratio metrics, only count and count_distinct are valid. Do not confuse with criteria[].type, which is a filter condition type. */
			type?:
				| 'count'
				| 'count_distinct'
				| 'value'
				| 'metadata'
				| 'currency'
				| null;
			/** The key for associated metadata, if applicable. */
			metadataKey?: string;
			/** Metadata key for the 3-letter ISO currency code on currency sum metrics. */
			currencyCodeKey?: string;
			/** Metadata key for the numeric amount on currency sum metrics. */
			currencyValueKey?: string;
			/** Target currency to convert all amounts into for currency sum metrics. */
			defaultCurrency?: string;
			/** Filtering criteria for the metric event, including conditions and values to refine the event data. */
			criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
		}>;
		/** List of input metrics used to calculate the new metric for composite types. */
		metricComponentMetrics?: Array<{
			name: string;
			type: string;
		}>;
		/** A description of the new metric, providing context and purpose. */
		description?: string;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: 'increase' | 'decrease';
		/** Tags associated with the metric for categorization and searchability. */
		tags?: Array<string> | string;
		/** Indicates whether the metric is permanent and should not be deleted. */
		isPermanent?: boolean;
		/** Time window for the metric rollup. Specify "custom" for a customized time window. */
		rollupTimeWindow?: string;
		/** Custom time window start date in days since exposure. */
		customRollUpStart?: number;
		/** Custom time window end date in days since exposure. */
		customRollUpEnd?: number;
		/** Percentile value for percentile metrics. */
		percentile?: number;
		/** List of events used to create funnel metrics. */
		funnelEventList?: Array<{
			/** The name of the funnel event used in the metric. */
			name: string;
			/** The type of funnel event, specifying how the event is tracked. */
			type: 'event_dau' | 'event_user' | 'event_count' | 'event_count_custom';
		}>;
		/** Specifies whether to count events or distinct users for the funnel metric. */
		funnelCountDistinct?: 'events' | 'users';
		/** Defines warehouse native metrics for advanced configurations. */
		warehouseNative?: {
			/** Allowed: count┃sum┃mean┃daily_participation┃ratio┃funnel┃count_distinct┃percentile┃first_value┃latest_value┃retention┃max┃min┃composite */
			aggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Deprecated: use `metricSources` instead. If provided, this will overwrite all metric sources. For Count, Sum, Mean, User Count aggregation types: the name of metric source */
			metricSourceName?: string;
			/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Filtering criteria for the metric source */
			criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
			/** List of metric sources for this metric. */
			metricSources?: Array<{
				metricSourceName: string;
				/** Filtering criteria for the metric source */
				criteria: Array<StatsigMetricEventsCriteriaDtoInput>;
				valueColumn?: string;
			}>;
			waitForCohortWindow?: boolean;
			/** Filtering criteria for the denominator metric source for a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
			denominatorCriteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
			/** Aggregation for the ratio denominator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
			denominatorAggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Custom end window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
			denominatorCustomRollupEnd?: number;
			/** Custom start window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
			denominatorCustomRollupStart?: number;
			/** Name of the metric source for the denominator of a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
			denominatorMetricSourceName?: string;
			/** Rollup-mode for ratio denominator unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
			denominatorRollupTimeWindow?: string;
			/** Column name for the denominator’s value. */
			denominatorValueColumn?: string;
			/** Duration for counting funnel events in days. */
			funnelCalculationWindow?: number;
			/** Allowed: users┃sessions for distinct count method in funnel events. */
			funnelCountDistinct?: 'sessions' | 'users';
			/** List of funnel events with associated criteria and identifiers. */
			funnelEvents?: Array<{
				/** Optional array of criteria to filter the funnel events, defined by various types and conditions. */
				criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
				/** Optional name of the metric source associated with the funnel event. */
				metricSourceName?: string;
				/** Optional step name for the funnel event, can be null if not specified. */
				name?: string | null;
				/** Name of column which being used as session identifier. Funnel event with the same metric source */
				sessionIdentifierField?: string | null;
			}>;
			/** Allowed: start_event┃exposure to determine funnel start criteria. */
			funnelStartCriteria?: 'start_event' | 'exposure';
			/** Specify metadata columns for breaking down metric analysis. */
			metricDimensionColumns?: Array<string>;
			/** Per-dimension breakdown limits; values beyond the limit are grouped into OTHER. */
			metricDimensionLimits?: Array<{
				/** Name of the metadata dimension to apply a breakdown limit. */
				name: string;
				/** Maximum number of values to retain for this dimension (0-100). */
				limit: number;
			}>;
			/** Number of days for metric baking; specify duration for analysis. */
			metricBakeDays?: number;
			/** Lookback window in days for loading metric data. Defaults to 90 days. */
			loadingWindow?: number;
			/** Aggregation for the ratio numerator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
			numeratorAggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Column name representing the metric’s value. */
			valueColumn?: string;
			/** Threshold value for filtering metrics. */
			valueThreshold?: number;
			/** Include units which do not have a denominator. Only applicable to ratios. */
			allowNullRatioDenominator?: boolean;
			funnelStrictOrdering?: boolean;
			funnelUseExposureAsFirstEvent?: boolean;
			funnelTimestampAllowanceMs?: number;
			funnelTimeToConvert?: boolean;
			/** High threshold for winsorization; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationHigh?: number | null;
			/** Low threshold for winsorization; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationLow?: number | null;
			/** High threshold for winsorization of the ratio denominator; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationHighDenominator?: number | null;
			/** Low threshold for winsorization of the ratio denominator; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationLowDenominator?: number | null;
			/** Attribution window for CUPED adjustments in days. */
			cupedAttributionWindow?: number | null;
			/** Rollup-mode for unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
			rollupTimeWindow?: string;
			/** Custom start window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
			customRollUpStart?: number;
			/** Custom end window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
			customRollUpEnd?: number;
			/** Flag to include only users with a conversion event in the metric. */
			onlyIncludeUsersWithConversionEvent?: boolean;
			/** Flag to measure the denominator custom rollup window in minutes instead of days. */
			denominatorCustomRollupMeasureInMinutes?: boolean;
			/** Flag to measure the custom rollup window in minutes instead of days. */
			customRollupMeasureInMinutes?: boolean;
			/** Percentile value for statistical calculations. */
			percentile?: number;
			/** Use log transform for the metric. */
			useLogTransform?: boolean;
			/** Use a different start and completion event for retention calculations. */
			useSecondaryRetentionEvent?: boolean;
			/** Retention end in days. */
			retentionEnd?: number;
			/** Retention lookback window in days. */
			retentionLength?: number;
			/** Log transform base to be used for the metric. */
			logTransformBase?: number | null;
			/** Maximum cap for metric values. */
			cap?: number;
			/** Nonnegative mean squared prediction error used to inflate experiment variance. Supports `latest_value`, `first_value`, and `composite`. For composites, supply the error of the entire formula in squared metric units, accounting for all predictive components. */
			surrogateMetricMSE?: number | null;
			/** Components for composite metrics, defining each component of the formula */
			components?: Array<{
				/** Operator for this component */
				operator: '+' | '-';
				/** Aggregation type for this component */
				aggregation?:
					| 'count'
					| 'sum'
					| 'mean'
					| 'daily_participation'
					| 'ratio'
					| 'funnel'
					| 'count_distinct'
					| 'percentile'
					| 'first_value'
					| 'latest_value'
					| 'retention'
					| 'max'
					| 'min'
					| 'composite'
					| '';
				/** Metric source name for this component */
				metricSourceName?: string;
				/** Optional name for this component */
				name?: string | null;
				/** Optional filtering criteria for this component */
				criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
				/** Value column for this component */
				valueColumn?: string;
			}>;
		};
		/** The team associated with the metric, applicable for enterprise environments. */
		team?: string | null;
		/** The team ID associated with the metric, applicable for enterprise environments. */
		teamID?: string | null;
		/** Attaches the new metric to an experiment or gate as a local metric. Statsig stores the name as `<configName>:<name>` unless `name` already starts with that prefix. Dimension filters and breakdown columns go on `warehouseNative.criteria` and `warehouseNative.metricDimensionColumns`. */
		localMetric?: {
			/** Name of the experiment or gate that owns this local metric. */
			configName: string;
			/** Scorecard section that receives the metric. Use `primary`, `secondary`, or `other` on an experiment. Use `monitoring` on a gate. `other` requires an Other Metrics scorecard section on the experiment. */
			section: 'primary' | 'secondary' | 'other' | 'monitoring';
			/** Unit type for cluster analysis. `userID` is stored as `user_id` and `stableID` is stored as `stable_id`. When `unitTypes` is set, this must be one of those values. */
			clusterUnitType?: string;
		};
		/** Skips persisting the metric (used to validate that inputs are correct) */
		dryRun?: boolean;
	};
	'metrics.delete': {
		/** id */
		id: string;
	};
	'metrics.experiments.list': {
		/** id */
		id: string;
		/** Which layer to place the experiment into. */
		layerID?: string;
		/** The idType the experiment will be performed on */
		idType?: string;
		/** The team ID associated with the experiment, Enterprise only. */
		teamID?: string | null;
		/** The current status of the experiment */
		status?:
			| 'active'
			| 'setup'
			| 'decision_made'
			| 'abandoned'
			| 'archived'
			| 'experiment_stopped'
			| 'assignment_stopped'
			| Array<
					| 'active'
					| 'setup'
					| 'decision_made'
					| 'abandoned'
					| 'archived'
					| 'experiment_stopped'
					| 'assignment_stopped'
			  >;
		targetAppID?: string;
		/** When true, only returns stale experiments. If omitted or false, returns all experiments. */
		stale?: boolean;
		/** Expected valid date in the form of YYYY-MM-DD */
		createdStartDate?: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		createdEndDate?: string;
		/** Filter by experiment type */
		experimentType?:
			| 'BASE'
			| 'GEO'
			| 'SWITCHBACK'
			| 'PROMPT'
			| 'SIDECAR'
			| 'GRID_SEARCH'
			| Array<
					'BASE' | 'GEO' | 'SWITCHBACK' | 'PROMPT' | 'SIDECAR' | 'GRID_SEARCH'
			  >;
		/** Fetch a specific set of experiments by ID in a single request (comma-separated, max 100). Only experiments matching these IDs are returned; unknown IDs are omitted. For more than 100, split into batches of 100. Combine with `fields` to fetch trimmed details for several experiments at once. */
		ids?: Array<string>;
		/** Comma-separated list of top-level fields to return (sparse fieldset), e.g. `id,name,hypothesis,groups`. `id` is always included. Reduces response size; when omitted the full experiment is returned. */
		fields?: Array<string>;
		/** Name of the creator. */
		creatorName?: string | null;
		/** ID of the user who created the entity. */
		creatorID?: string | null;
		/** Filter by tags */
		tags?: string | Array<string>;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'metrics.get': {
		/** id */
		id: string;
	};
	'metrics.getByNameAndType': {
		/** name */
		name: string;
		/** type */
		type: string;
	};
	'metrics.list.list': {
		/** Should hidden metrics be returned: Allowed values are "true" or "false". */
		showHiddenMetrics?: boolean;
		/** Filter metrics based on a given tagID, found on /tags endpoint. Can be a single string or an array of strings. */
		tags?: string | Array<string>;
		/** Additional filters for metrics. Pass a plain search string (e.g. `chatgpt`), or a JSON object string with a tags filter (e.g. `{"tags":{"ids":["tag_id"],"operator":"any_of"}}`). `operator` is `any_of` or `all_of`. */
		filters?: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'metrics.listIncluded': {
		/** The unique identifier of the metric with format <metric_id>::<type> */
		id: string;
		/** Expected valid date in the form of YYYY-MM-DD */
		date: string;
	};
	'metrics.metricSource.create': {
		/** The name of the source, serving as its primary identifier. */
		name: string;
		/** An optional description for the source, providing context and details about its purpose and usage. */
		description?: string;
		/** Optional array of tags to categorize the source, facilitating easier organization and retrieval. */
		tags?: Array<string>;
		/** The SQL query or statement used to extract data from the source. */
		sql: string;
		/** The name of the column containing timestamp data for the source. */
		timestampColumn: string;
		/** Indicates whether the timestamp should be treated as a day-level granularity. */
		timestampAsDay?: boolean;
		/** Array defining the mapping between Statsig unit IDs and their respective source columns. */
		idTypeMapping: Array<{
			/** The identifier mapping for Statsig units. */
			statsigUnitID: string;
			/** The corresponding column name in the source that relates to the Statsig unit ID. */
			column: string;
		}>;
		/** The type of source, indicating whether it is a database table or a custom query. */
		sourceType?: 'table' | 'query';
		/** The name of the database table if the source type is "table". */
		tableName?: string;
		/** The name of the date partition column if the source type is "table". Can be undefined. */
		datePartitionColumn?: string;
		/** Optional array defining mappings for custom fields using specific formulas. */
		customFieldMapping?: Array<{
			/** The identifier for the custom field mapping. */
			key: string;
			/** The formula or expression used to compute the custom field value. */
			formula: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Marks the metric source as verified, indicating trustworthiness within the organization. */
		isVerified?: boolean;
		/** Disable CURE for all metrics built from this metric source */
		disableCURE?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the metric source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the metric source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting the source (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Skips running SQL validation for the source. Requires all_columns and column_types when true. Availability is gated. */
		skip_validation?: boolean;
		/** Column names to persist when skip_validation is true. Optional otherwise. */
		all_columns?: Array<string>;
		/** Column types aligned with all_columns when skip_validation is true. Optional otherwise. */
		column_types?: Array<string>;
	};
	'metrics.metricSource.delete': {
		/** name */
		name: string;
	};
	'metrics.metricSource.get': {
		/** name */
		name: string;
	};
	'metrics.metricSource.replace': {
		/** name */
		name: string;
		/** An optional updated description for the source, providing additional context or changes. */
		description?: string;
		/** Optional array of tags for categorizing the source, allowing for updates to its categorization. */
		tags?: Array<string>;
		/** The SQL query or statement used to extract data from the source. */
		sql: string;
		/** The name of the column containing timestamp data for the source. */
		timestampColumn: string;
		/** Indicates whether the timestamp should be treated as a day-level granularity. */
		timestampAsDay?: boolean;
		/** Array defining the mapping between Statsig unit IDs and their respective source columns. */
		idTypeMapping: Array<{
			/** The identifier mapping for Statsig units. */
			statsigUnitID: string;
			/** The corresponding column name in the source that relates to the Statsig unit ID. */
			column: string;
		}>;
		/** The type of source, indicating whether it is a database table or a custom query. */
		sourceType?: 'table' | 'query';
		/** The name of the database table if the source type is "table". */
		tableName?: string;
		/** The name of the date partition column if the source type is "table". Can be undefined. */
		datePartitionColumn?: string;
		/** Optional array defining mappings for custom fields using specific formulas. */
		customFieldMapping?: Array<{
			/** The identifier for the custom field mapping. */
			key: string;
			/** The formula or expression used to compute the custom field value. */
			formula: string;
		}>;
		/** Specifies if the source can only be edited via the Console API. */
		isReadOnly?: boolean;
		/** Marks the metric source as verified, indicating trustworthiness within the organization. */
		isVerified?: boolean;
		/** Disable CURE for all metrics built from this metric source */
		disableCURE?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		/** Optional field indicating the team name responsible for the metric source, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the metric source, aiding in accountability and management. */
		teamID?: string | null;
		/** Skips persisting updates to the source (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Skips running SQL validation for the source. Requires all_columns and column_types when true. Availability is gated. */
		skip_validation?: boolean;
		/** Column names to persist when skip_validation is true. Optional otherwise. */
		all_columns?: Array<string>;
		/** Column types aligned with all_columns when skip_validation is true. Optional otherwise. */
		column_types?: Array<string>;
	};
	'metrics.metricSourceList.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'metrics.metricSourceMetrics.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** name */
		name: string;
	};
	'metrics.reload.create': {
		/** id */
		id: string;
		/** Incremental reload of the metric */
		incremental?: boolean;
	};
	'metrics.replace': {
		/** id */
		id: string;
		/** The name of the metric, serving as its primary identifier. */
		name?: string;
		/** A detailed description of the metric, providing insights into its purpose and application. */
		description?: string;
		/** An array of tags associated with the metric, used for categorization and easier retrieval. */
		tags?: Array<string>;
		/** Flag to mark the metric as verified, ensuring it is deemed trustworthy within the organization. */
		isVerified?: boolean;
		/** Specifies if the metric definition can only be edited via the Console API, enhancing control over modifications. */
		isReadOnly?: boolean;
		/** Determines if the metric is permanent, preventing it from being deleted or modified inadvertently. */
		isPermanent?: boolean;
		/** Optional configuration for metrics utilizing Warehouse Native features, defining specific behaviors and criteria. */
		warehouseNative?: {
			/** Allowed: count┃sum┃mean┃daily_participation┃ratio┃funnel┃count_distinct┃percentile┃first_value┃latest_value┃retention┃max┃min┃composite */
			aggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Deprecated: use `metricSources` instead. If provided, this will overwrite all metric sources. For Count, Sum, Mean, User Count aggregation types: the name of metric source */
			metricSourceName?: string;
			/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Filtering criteria for the metric source */
			criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
			/** List of metric sources for this metric. */
			metricSources?: Array<{
				metricSourceName: string;
				/** Filtering criteria for the metric source */
				criteria: Array<StatsigMetricEventsCriteriaDtoInput>;
				valueColumn?: string;
			}>;
			waitForCohortWindow?: boolean;
			/** Filtering criteria for the denominator metric source for a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
			denominatorCriteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
			/** Aggregation for the ratio denominator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
			denominatorAggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Custom end window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
			denominatorCustomRollupEnd?: number;
			/** Custom start window for ratio denominator unit count metrics with "custom" rollup time window. Measured in days or minutes depending on the "denominatorCustomRollupMeasureInMinutes" flag. */
			denominatorCustomRollupStart?: number;
			/** Name of the metric source for the denominator of a ratio, or the start event for a retention metric if useSecondaryRetentionEvent is set */
			denominatorMetricSourceName?: string;
			/** Rollup-mode for ratio denominator unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
			denominatorRollupTimeWindow?: string;
			/** Column name for the denominator’s value. */
			denominatorValueColumn?: string;
			/** Duration for counting funnel events in days. */
			funnelCalculationWindow?: number;
			/** Allowed: users┃sessions for distinct count method in funnel events. */
			funnelCountDistinct?: 'sessions' | 'users';
			/** List of funnel events with associated criteria and identifiers. */
			funnelEvents?: Array<{
				/** Optional array of criteria to filter the funnel events, defined by various types and conditions. */
				criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
				/** Optional name of the metric source associated with the funnel event. */
				metricSourceName?: string;
				/** Optional step name for the funnel event, can be null if not specified. */
				name?: string | null;
				/** Name of column which being used as session identifier. Funnel event with the same metric source */
				sessionIdentifierField?: string | null;
			}>;
			/** Allowed: start_event┃exposure to determine funnel start criteria. */
			funnelStartCriteria?: 'start_event' | 'exposure';
			/** Specify metadata columns for breaking down metric analysis. */
			metricDimensionColumns?: Array<string>;
			/** Per-dimension breakdown limits; values beyond the limit are grouped into OTHER. */
			metricDimensionLimits?: Array<{
				/** Name of the metadata dimension to apply a breakdown limit. */
				name: string;
				/** Maximum number of values to retain for this dimension (0-100). */
				limit: number;
			}>;
			/** Number of days for metric baking; specify duration for analysis. */
			metricBakeDays?: number;
			/** Lookback window in days for loading metric data. Defaults to 90 days. */
			loadingWindow?: number;
			/** Aggregation for the ratio numerator. Allowed: `count`┃`sum`┃`daily_participation`┃`count_distinct`┃`first_value`┃`latest_value`┃`max`┃`min`. */
			numeratorAggregation?:
				| 'count'
				| 'sum'
				| 'mean'
				| 'daily_participation'
				| 'ratio'
				| 'funnel'
				| 'count_distinct'
				| 'percentile'
				| 'first_value'
				| 'latest_value'
				| 'retention'
				| 'max'
				| 'min'
				| 'composite'
				| '';
			/** Deprecated: use `metricSources` instead. If provided with `metricSourceName`, this will overwrite all metric sources. Column name representing the metric’s value. */
			valueColumn?: string;
			/** Threshold value for filtering metrics. */
			valueThreshold?: number;
			/** Include units which do not have a denominator. Only applicable to ratios. */
			allowNullRatioDenominator?: boolean;
			funnelStrictOrdering?: boolean;
			funnelUseExposureAsFirstEvent?: boolean;
			funnelTimestampAllowanceMs?: number;
			funnelTimeToConvert?: boolean;
			/** High threshold for winsorization; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationHigh?: number | null;
			/** Low threshold for winsorization; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationLow?: number | null;
			/** High threshold for winsorization of the ratio denominator; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationHighDenominator?: number | null;
			/** Low threshold for winsorization of the ratio denominator; must be between 0 and 1. Send `null` on update to clear it. */
			winsorizationLowDenominator?: number | null;
			/** Attribution window for CUPED adjustments in days. */
			cupedAttributionWindow?: number | null;
			/** Rollup-mode for unit count metrics. Allowed values: "daily" for daily participation rate, "max" for one-time event, "custom" for a custom attribution window */
			rollupTimeWindow?: string;
			/** Custom start window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
			customRollUpStart?: number;
			/** Custom end window for unit count metrics with "custom" rollup time window, or for other metrics with the "Use Cohort Window in Experiments" option on enabled. Measured in days or minutes depending on the "customRollupMeasureInMinutes" flag. */
			customRollUpEnd?: number;
			/** Flag to include only users with a conversion event in the metric. */
			onlyIncludeUsersWithConversionEvent?: boolean;
			/** Flag to measure the denominator custom rollup window in minutes instead of days. */
			denominatorCustomRollupMeasureInMinutes?: boolean;
			/** Flag to measure the custom rollup window in minutes instead of days. */
			customRollupMeasureInMinutes?: boolean;
			/** Percentile value for statistical calculations. */
			percentile?: number;
			/** Use log transform for the metric. */
			useLogTransform?: boolean;
			/** Use a different start and completion event for retention calculations. */
			useSecondaryRetentionEvent?: boolean;
			/** Retention end in days. */
			retentionEnd?: number;
			/** Retention lookback window in days. */
			retentionLength?: number;
			/** Log transform base to be used for the metric. */
			logTransformBase?: number | null;
			/** Maximum cap for metric values. */
			cap?: number;
			/** Nonnegative mean squared prediction error used to inflate experiment variance. Supports `latest_value`, `first_value`, and `composite`. For composites, supply the error of the entire formula in squared metric units, accounting for all predictive components. */
			surrogateMetricMSE?: number | null;
			/** Components for composite metrics, defining each component of the formula */
			components?: Array<{
				/** Operator for this component */
				operator: '+' | '-';
				/** Aggregation type for this component */
				aggregation?:
					| 'count'
					| 'sum'
					| 'mean'
					| 'daily_participation'
					| 'ratio'
					| 'funnel'
					| 'count_distinct'
					| 'percentile'
					| 'first_value'
					| 'latest_value'
					| 'retention'
					| 'max'
					| 'min'
					| 'composite'
					| '';
				/** Metric source name for this component */
				metricSourceName?: string;
				/** Optional name for this component */
				name?: string | null;
				/** Optional filtering criteria for this component */
				criteria?: Array<StatsigMetricEventsCriteriaDtoInput>;
				/** Value column for this component */
				valueColumn?: string;
			}>;
		};
		/** Array of unit types that the metric can utilize, such as stableID, userID, or other custom identifiers. */
		unitTypes?: Array<string>;
		/** Updated percentile value for percentile metrics. */
		percentile?: number;
		/** Warehouse Native only - UTC hour at which to run scheduled metric reloads. */
		scheduledReloadHour?: number | null;
		/** Warehouse Native only - days on which to run scheduled metric reloads from 0 to 6, 0 meaning Sunday. Null to run reloads on all days. */
		scheduledReloadDays?: Array<number> | null;
		/** Optional field indicating the team name responsible for the metric, aiding in accountability and management. */
		team?: string | null;
		/** Optional field indicating the team ID responsible for the metric, aiding in accountability and management. */
		teamID?: string | null;
		/** Indicates the desired change direction for the metric. Use "increase" for positive changes and "decrease" for negative changes. */
		directionality?: 'increase' | 'decrease';
		/** Skips persisting updates to the metric (used to validate that inputs are correct) */
		dryRun?: boolean;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
	};
	'metrics.scheduleArchive.replace': {
		/** id */
		id: string;
	};
	'metrics.sql.get': {
		/** id */
		id: string;
	};
	'metrics.unarchive.replace': {
		/** id */
		id: string;
	};
	'metrics.values.list': {
		/** Expected valid date in the form of YYYY-MM-DD */
		date: string;
		metricName?: string;
		metricType?: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'overrides.list': {
		/** Unit ID to audit. When provided, the response only includes entities that override this ID, narrowed to the matching ID. When omitted, every override across all entities is returned. */
		userId?: string;
		/** The unit ID type that `userId` refers to (e.g. 'userID', 'stableID', or a custom unit ID type). Accepts snake_case or camelCase. Defaults to 'userID'. Ignored when `userId` is omitted. */
		idType?: string;
	};
	'paramStores.create': {
		/** Param Store Name */
		name: string;
		/** Param Store Description */
		description: string;
		/** Param Store Display Name */
		displayName: string;
		/** Target App IDs */
		targetAppIDs?: Array<string>;
		/** Names or IDs of existing tags */
		tags?: Array<string>;
		/** Team */
		team?: string;
	};
	'paramStores.delete': {
		name: string;
	};
	'paramStores.get': {
		name: string;
	};
	'paramStores.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'paramStores.replace': {
		name: string;
		/** Param Store Description */
		description?: string;
		/** List of Parameters */
		parameters?: Array<
			| {
					ref_type: 'static';
					/** Parameter Name */
					name: string;
					param_type: 'boolean';
					value: boolean;
			  }
			| {
					ref_type: 'static';
					/** Parameter Name */
					name: string;
					param_type: 'number';
					value: number;
			  }
			| {
					ref_type: 'static';
					/** Parameter Name */
					name: string;
					param_type: 'string';
					value: string;
			  }
			| {
					ref_type: 'static';
					/** Parameter Name */
					name: string;
					param_type: 'object';
					value: Record<string, StatsigJsonValue>;
			  }
			| {
					ref_type: 'static';
					/** Parameter Name */
					name: string;
					param_type: 'array';
					value: Array<StatsigJsonValue>;
			  }
			| {
					ref_type: 'gate';
					/** Parameter Name */
					name: string;
					/** Gate Name */
					gate_name: string;
					param_type: 'boolean';
					pass_value: boolean;
					fail_value: boolean;
			  }
			| {
					ref_type: 'gate';
					/** Parameter Name */
					name: string;
					/** Gate Name */
					gate_name: string;
					param_type: 'number';
					pass_value: number;
					fail_value: number;
			  }
			| {
					ref_type: 'gate';
					/** Parameter Name */
					name: string;
					/** Gate Name */
					gate_name: string;
					param_type: 'string';
					pass_value: string;
					fail_value: string;
			  }
			| {
					ref_type: 'gate';
					/** Parameter Name */
					name: string;
					/** Gate Name */
					gate_name: string;
					param_type: 'object';
					pass_value: Record<string, StatsigJsonValue>;
					fail_value: Record<string, StatsigJsonValue>;
			  }
			| {
					ref_type: 'gate';
					/** Parameter Name */
					name: string;
					/** Gate Name */
					gate_name: string;
					param_type: 'array';
					pass_value: Array<StatsigJsonValue>;
					fail_value: Array<StatsigJsonValue>;
			  }
			| {
					ref_type: 'layer';
					/** Parameter Name */
					name: string;
					/** Parameter Type */
					param_type: 'string' | 'boolean' | 'number' | 'array' | 'object';
					/** Layer Name */
					layer_name: string;
					/** Parameter Name in Layer */
					param_name: string;
			  }
			| {
					ref_type: 'dynamic_config';
					/** Parameter Name */
					name: string;
					/** Parameter Type */
					param_type: 'string' | 'boolean' | 'number' | 'array' | 'object';
					/** Dynamic Config Name */
					config_name: string;
					/** Parameter Name in Config */
					param_name: string;
			  }
			| {
					ref_type: 'experiment';
					/** Parameter Name */
					name: string;
					/** Parameter Type */
					param_type: 'string' | 'boolean' | 'number' | 'array' | 'object';
					/** Experiment Name */
					experiment_name: string;
					/** Parameter Name in Experiment */
					param_name: string;
			  }
		>;
		/** Names or IDs of existing tags. Replaces all tags on the store. Omit `tags` to keep existing tags, or send `[]` to remove all tags. */
		tags?: Array<string>;
	};
	'paramStores.team.replace': {
		name: string;
		/** Assigns an existing team in your project. Set `null` to remove the team, unless your project requires teams. */
		teamID: string | null;
	};
	'project.list': Record<string, never>;
	'project.usageBillingReport.get': {
		/** Unix timestamp in ms */
		start?: number;
		/** Unix timestamp in ms */
		end: number;
	};
	'prompts.create': {
		/** Name for the AI Config. */
		name: string;
		/** Optional display name for the AI Config. */
		displayName?: string;
		/** Description for the AI Config. */
		description?: string;
		/** Target app names. Required, with at least one app, when the project has target apps configured; otherwise omit it. */
		targetApps?: string | Array<string>;
		/** Team name. */
		team?: string;
		/** Team ID. */
		teamID?: string;
		/** Optional tags to associate with the AI Config. */
		tags?: Array<string>;
		creatorID?: string | null;
		/** Schema for owner data including ID, type, name. */
		owner?: {
			/** ID of the owner */
			ownerID?: string;
			/** Type of the owner (e.g., SDK_KEY or USER) */
			ownerType?: string;
			/** The name of the owner. This field is optional. */
			ownerName?: string;
			/** The email of the owner. This field is optional. */
			ownerEmail?: string;
		} | null;
		creatorEmail?: string | null;
	};
	'prompts.delete': {
		/** id */
		id: string;
	};
	'prompts.evalSettings.get': {
		/** id */
		id: string;
	};
	'prompts.evalSettings.update': {
		/** id */
		id: string;
		/** Graders attached to the prompt, replacing the current list; a grader left out is detached. Omit to keep the current graders. Flags left out on a grader keep their current values. */
		graders?: Array<{
			/** Grader ID. */
			id?: string;
			/** Grader name, used when id is omitted. */
			name?: string;
			/** Grader whose score is the run score when `runScore.type` is `primary`. When none is set, the current primary stays if still attached, else the first grader. */
			isPrimary?: boolean;
			/** A critical grader that scores 0 fails the whole run. Defaults to the current value for an attached grader. */
			isCritical?: boolean;
			/** Percent of the run score this grader carries when `runScore.type` is `weighted`. The weights across `graders` must add up to 100. Defaults to the grader's current weight, or 0 for a grader without one. */
			runScoreWeight?: number;
		}>;
		/** Eval dataset name or ID to score offline evals against. Null leaves the dataset unchanged. */
		dataset?: string | null;
		/** How grader scores combine into each run's run score. Statsig scores every run, past runs included, with the current setting. Graders without a score in a run are left out, and a critical grader that scores 0 makes the run score 0. Omit to keep the current setting. */
		runScore?: {
			/** `primary` uses the primary grader's score, `average` gives every grader equal weight, and `weighted` uses each grader's `runScoreWeight`. */
			type: 'primary' | 'average' | 'weighted';
		};
	};
	'prompts.get': {
		/** id */
		id: string;
	};
	'prompts.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'prompts.update': {
		/** id */
		id: string;
		/** Updated description. */
		description?: string;
		/** Updated list of target app names. */
		targetApps?: string | Array<string>;
		/** Updated team name. */
		team?: string;
		/** Updated team ID. */
		teamID?: string;
	};
	'prompts.versions.create': {
		/** id */
		id: string;
		prompts?: Array<{
			content: string;
			role: 'system' | 'user' | 'assistant';
		}>;
		temperature?: number;
		model?: string;
		/** The Prompt Version display name */
		name: string;
		provider?: string;
		workflow_body?: {
			type: 'JSON';
			value: string;
		} | null;
		/** Offline-eval workflow URL. Empty or null removes it. Changing it clears the stored workflow_headers and auth_workflow_headers unless they are sent in the same request. */
		workflow_url?: string | null;
		/** Headers sent with each workflow request. Replaces the stored list when present. */
		workflow_headers?: Array<{
			name: string;
			value: string;
		}>;
		/** Secret headers sent with each workflow request, such as an API key. Replaces the stored list when present, so send every header with its value. Statsig doesn't return them. */
		auth_workflow_headers?: Array<{
			name: string;
			value: string;
		}>;
		/** JSON path to the completion in the workflow response, such as `output.text`. */
		workflow_output_json_field?: string | null;
		/** JSON path to the input token count in the workflow response. */
		workflow_input_tokens_json_field?: string | null;
		/** JSON path to the output token count in the workflow response. */
		workflow_output_tokens_json_field?: string | null;
		/** Rows sent per workflow request. */
		workflow_batch_size?: number | null;
		/** `text` returns plain text, `json_object` returns any JSON object, and `json_schema` returns JSON that matches `structured_output_schema`. */
		output_format?: 'text' | 'json_object' | 'json_schema';
		/** Structured output schema, used when `output_format` is `json_schema`. Example: `{"name": "verdict", "strict": true, "schema": {"type": "object", "properties": {"approved": {"type": "boolean"}}, "required": ["approved"], "additionalProperties": false}}`. */
		structured_output_schema?: {
			/** Schema name. */
			name: string;
			description?: string;
			/** Require the model to follow the schema exactly. */
			strict?: boolean;
			/** JSON Schema for the output. The root must be `type: "object"` with `properties`. */
			schema: {
				type: 'object';
				properties: Record<string, StatsigJsonValue>;
			};
		} | null;
		eval_model?: string;
		top_p?: number;
		frequency_penalty?: number;
		presence_penalty?: number;
		/** Most tokens a completion can generate: a whole number from 1 to the model's output limit. A higher value returns a 400. Without your own API key for `provider`, Start Prompt Version Evaluation Job also returns a 400 when `max_tokens` is above 16,384. */
		max_tokens?: number;
		description?: string;
	};
	'prompts.versions.delete': {
		versionId: string;
		/** id */
		id: string;
	};
	'prompts.versions.get': {
		versionId: string;
		/** id */
		id: string;
	};
	'prompts.versions.list': {
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'prompts.versions.update': {
		versionId: string;
		/** id */
		id: string;
		prompts?: Array<{
			content: string;
			role: 'system' | 'user' | 'assistant';
		}>;
		temperature?: number;
		model?: string;
		name?: string;
		provider?: string;
		workflow_body?: {
			type: 'JSON';
			value: string;
		} | null;
		/** Offline-eval workflow URL. Empty or null removes it. Changing it clears the stored workflow_headers and auth_workflow_headers unless they are sent in the same request. */
		workflow_url?: string | null;
		/** Headers sent with each workflow request. Replaces the stored list when present. */
		workflow_headers?: Array<{
			name: string;
			value: string;
		}>;
		/** Secret headers sent with each workflow request, such as an API key. Replaces the stored list when present, so send every header with its value. Statsig doesn't return them. */
		auth_workflow_headers?: Array<{
			name: string;
			value: string;
		}>;
		/** JSON path to the completion in the workflow response, such as `output.text`. */
		workflow_output_json_field?: string | null;
		/** JSON path to the input token count in the workflow response. */
		workflow_input_tokens_json_field?: string | null;
		/** JSON path to the output token count in the workflow response. */
		workflow_output_tokens_json_field?: string | null;
		/** Rows sent per workflow request. */
		workflow_batch_size?: number | null;
		/** `text` returns plain text, `json_object` returns any JSON object, and `json_schema` returns JSON that matches `structured_output_schema`. */
		output_format?: 'text' | 'json_object' | 'json_schema';
		/** Structured output schema, used when `output_format` is `json_schema`. Example: `{"name": "verdict", "strict": true, "schema": {"type": "object", "properties": {"approved": {"type": "boolean"}}, "required": ["approved"], "additionalProperties": false}}`. */
		structured_output_schema?: {
			/** Schema name. */
			name: string;
			description?: string;
			/** Require the model to follow the schema exactly. */
			strict?: boolean;
			/** JSON Schema for the output. The root must be `type: "object"` with `properties`. */
			schema: {
				type: 'object';
				properties: Record<string, StatsigJsonValue>;
			};
		} | null;
		eval_model?: string;
		top_p?: number;
		frequency_penalty?: number;
		presence_penalty?: number;
		/** Most tokens a completion can generate: a whole number from 1 to the model's output limit. A higher value returns a 400. Without your own API key for `provider`, Start Prompt Version Evaluation Job also returns a 400 when `max_tokens` is above 16,384. */
		max_tokens?: number;
		/** Set to Live to promote the version, Candidate to serve it to code for shadow runs, Archive to retire it, or Draft to stop serving it. */
		type?: 'Live' | 'Candidate' | 'Archive' | 'Draft';
	};
	'prompts.versionsEvalRuns.get': {
		/** Prompt id or name */
		id: string;
		/** Prompt version ID */
		versionId: string;
		/** Eval run ID */
		runId: string;
	};
	'prompts.versionsEvalRuns.list': {
		versionId: string;
		/** id */
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'prompts.versionsEvalRunsResults.list': {
		/** Prompt id or name */
		id: string;
		/** Prompt version ID */
		versionId: string;
		/** Eval run ID */
		runId: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'prompts.versionsStartEvals.create': {
		versionId: string;
		/** id */
		id: string;
	};
	'prompts.versionsStopEvals.create': {
		versionId: string;
		/** id */
		id: string;
	};
	'releasePipelineTriggers.abort.replace': {
		id: string;
	};
	'releasePipelineTriggers.approve.replace': {
		id: string;
		/** Phase ID to ensure the correct state of the pipeline is updated */
		phaseID: string;
	};
	'releasePipelineTriggers.get': {
		id: string;
	};
	'releasePipelineTriggers.list': {
		/** Filter by Release Pipeline ID */
		releasePipelineID?: string;
		/** Filter by Gate ID */
		gateID?: string;
		/** Filter by Dynamic Config ID */
		dynamicConfigID?: string;
		/** Filter by Status */
		status?:
			| (
					| 'IN_PROGRESS'
					| 'PAUSED'
					| 'ABORTED'
					| 'COMPLETED'
					| 'WAITING_FOR_REVIEW'
			  )
			| Array<
					| 'IN_PROGRESS'
					| 'PAUSED'
					| 'ABORTED'
					| 'COMPLETED'
					| 'WAITING_FOR_REVIEW'
			  >;
		/** Filter by the start date of the date range of the trigger's creation date in UTC, inclusive */
		startDate?: string;
		/** Filter by the end date of the date range of the trigger's creation date in UTC, inclusive (i.e. until the end of the day); defaults to today's date if not provided */
		endDate?: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'releasePipelineTriggers.pause.replace': {
		id: string;
		/** Phase ID to ensure the correct state of the pipeline is updated */
		phaseID: string;
	};
	'releasePipelineTriggers.rollout.replace': {
		id: string;
	};
	'releasePipelineTriggers.skip.replace': {
		id: string;
		/** Phase ID to ensure the correct state of the pipeline is updated */
		phaseID: string;
	};
	'releasePipelineTriggers.unpause.replace': {
		id: string;
		/** Phase ID to ensure the correct state of the pipeline is updated */
		phaseID: string;
	};
	'releasePipelines.create': {
		/** Pipeline Name */
		name: string;
		/** Phases of the release pipeline that will be executed in order. */
		phases?: Array<{
			/** Phase ID */
			id?: string;
			/** Phase Name */
			name: string;
			/** Time interval in milliseconds for this phase */
			timeIntervalMs: number;
			/** Whether this phase requires review to proceed */
			requiredReview: boolean;
			/** Rules to apply in this phase */
			rules: Array<{
				/** The Statsig ID of this rule. */
				id?: string;
				/** The name of this rule. */
				name: string;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				/** The environments this rule is enabled for. */
				environments?: Array<string> | null;
			}>;
		}>;
		/** A notice that will be displayed to the user on the config page when the release pipeline is triggered */
		triggerNotice?: string | null;
	};
	'releasePipelines.delete': {
		id: string;
	};
	'releasePipelines.get': {
		id: string;
	};
	'releasePipelines.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'releasePipelines.replace': {
		id: string;
		/** Pipeline Name */
		name?: string;
		/** Phases of the release pipeline that will be executed in order. */
		phases?: Array<{
			/** Phase ID */
			id?: string;
			/** Phase Name */
			name: string;
			/** Time interval in milliseconds for this phase */
			timeIntervalMs: number;
			/** Whether this phase requires review to proceed */
			requiredReview: boolean;
			/** Rules to apply in this phase */
			rules: Array<{
				/** The Statsig ID of this rule. */
				id?: string;
				/** The name of this rule. */
				name: string;
				/** An array of Condition objects. */
				conditions: Array<{
					targetValue?:
						| (Array<string> | Array<number> | string | number)
						| null;
					operator?:
						| 'any'
						| 'none'
						| 'any_case_sensitive'
						| 'none_case_sensitive'
						| 'str_contains_any'
						| 'str_contains_none'
						| 'gt'
						| 'lt'
						| 'lte'
						| 'gte'
						| 'version_gt'
						| 'version_lt'
						| 'version_gte'
						| 'version_lte'
						| 'version_eq'
						| 'after'
						| 'before'
						| 'on'
						| 'is_null'
						| 'is_not_null'
						| 'str_matches'
						| 'encoded_any'
						| 'array_contains_any'
						| 'array_contains_none'
						| 'array_contains_all'
						| 'not_array_contains_all';
					field?: string | null;
					customID?: string | null;
					type:
						| 'app_version'
						| 'browser_name'
						| 'browser_version'
						| 'country'
						| 'custom_field'
						| 'email'
						| 'environment_tier'
						| 'fails_gate'
						| 'fails_segment'
						| 'ip_address'
						| 'locale'
						| 'os_name'
						| 'os_version'
						| 'passes_gate'
						| 'passes_segment'
						| 'public'
						| 'time'
						| 'unit_id'
						| 'user_id'
						| 'user_agent'
						| 'url'
						| 'javascript'
						| 'device_model'
						| 'target_app'
						| 'experiment_group';
				}>;
				/** The environments this rule is enabled for. */
				environments?: Array<string> | null;
			}>;
		}>;
		/** A notice that will be displayed to the user on the config page when the release pipeline is triggered */
		triggerNotice?: string | null;
	};
	'reloadSchedules.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Type of entity to list. Each request lists one type. */
		entityType: 'experiment' | 'gate' | 'holdout';
		/** When `true`, returns only entities the scheduler selects (`eligible: true`). When omitted or `false`, returns every entity with a scheduled reload hour. */
		eligible?: boolean;
		/** Returns only entities scheduled at this UTC hour, from 0 to 23. */
		hour?: number;
	};
	'reports.list': {
		/** report type */
		type: 'first_exposures' | 'pulse_daily' | 'topline_impact_daily';
		/** date for the report */
		date: string;
	};
	'roles.create': {
		/** The name of the role. */
		name: string;
		/** The permissions of the role. */
		permissions: {
			invitation_access?: boolean;
			create_configs?: boolean;
			edit_or_delete_configs?: boolean;
			delete_configs?: boolean;
			launch_to_production?: boolean;
			launch_or_disable_configs?: boolean;
			start_experiments?: boolean;
			create_or_edit_templates?: boolean;
			create_or_edit_dashboards?: boolean;
			create_teams?: boolean;
			edit_dynamic_config_schemas?: boolean;
			create_release_pipelines?: boolean;
			approve_required_review_release_pipeline_phase?: boolean;
			self_approve_review?: boolean;
			approve_reviews?: boolean;
			bypass_reviews_for_overrides?: boolean;
			bypass_precommit_webhook?: boolean;
			metric_management?: boolean;
			event_dimensions_access?: boolean;
			verify_metrics?: boolean;
			use_metrics_explorer?: boolean;
			local_metrics?: boolean;
			manage_alerts?: boolean;
			integrations_edit_access?: boolean;
			source_connection_and_creation?: boolean;
			whn_connection?: boolean;
			data_warehouse_ingestion_and_exports_edit_access?: boolean;
			edit_and_tag_configs_with_core_tag?: boolean;
			reset_experiments?: boolean;
			manual_whn_reload?: boolean;
		};
	};
	'roles.delete': {
		/** id */
		id: string;
	};
	'roles.get': {
		/** id */
		id: string;
	};
	'roles.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'roles.update': {
		/** id */
		id: string;
		/** The permissions of the role. */
		permissions: {
			invitation_access?: boolean;
			create_configs?: boolean;
			edit_or_delete_configs?: boolean;
			delete_configs?: boolean;
			launch_to_production?: boolean;
			launch_or_disable_configs?: boolean;
			start_experiments?: boolean;
			create_or_edit_templates?: boolean;
			create_or_edit_dashboards?: boolean;
			create_teams?: boolean;
			edit_dynamic_config_schemas?: boolean;
			create_release_pipelines?: boolean;
			approve_required_review_release_pipeline_phase?: boolean;
			self_approve_review?: boolean;
			approve_reviews?: boolean;
			bypass_reviews_for_overrides?: boolean;
			bypass_precommit_webhook?: boolean;
			metric_management?: boolean;
			event_dimensions_access?: boolean;
			verify_metrics?: boolean;
			use_metrics_explorer?: boolean;
			local_metrics?: boolean;
			manage_alerts?: boolean;
			integrations_edit_access?: boolean;
			source_connection_and_creation?: boolean;
			whn_connection?: boolean;
			data_warehouse_ingestion_and_exports_edit_access?: boolean;
			edit_and_tag_configs_with_core_tag?: boolean;
			reset_experiments?: boolean;
			manual_whn_reload?: boolean;
		};
	};
	'segments.addIds.update': {
		/** id */
		id: string;
		ids: Array<string>;
		version?: number;
	};
	'segments.archive.replace': {
		/** id */
		id: string;
	};
	'segments.conditional.create': {
		/** id */
		id: string;
		body: StatsigSegmentRulesDtoInput;
	};
	'segments.create': {
		/** name of the segment */
		name: string;
		/** optional id of the segment (defaults to name) */
		id?: string;
		/** description of the segment */
		description?: string;
		/** type of the segment */
		type?: 'id_list' | 'rule_based' | 'analysis_list' | 'user_store_id_list';
		/** type of id */
		idType?: string;
		/** optional tags for categorization */
		tags?: Array<string>;
		/** the Statsig ID of the creator of this segment */
		creatorID?: string | null;
		/** the email of the creator of this segment */
		creatorEmail?: string | null;
		/** optional name identifier for the responsible team (enterprise only) */
		team?: string | null;
		/** optional identifier for the responsible team (enterprise only) */
		teamID?: string | null;
		/** Rule Object */
		rules?: Array<{
			/** The name of this rule. */
			name: string;
			/** Of the users that meet the conditions of this rule, what percent should return true. */
			passPercentage: number;
			conditions: Array<{
				targetValue?: (Array<string> | Array<number> | string | number) | null;
				operator?:
					| 'any'
					| 'none'
					| 'any_case_sensitive'
					| 'none_case_sensitive'
					| 'str_contains_any'
					| 'str_contains_none'
					| 'gt'
					| 'lt'
					| 'lte'
					| 'gte'
					| 'version_gt'
					| 'version_lt'
					| 'version_gte'
					| 'version_lte'
					| 'version_eq'
					| 'after'
					| 'before'
					| 'on'
					| 'is_null'
					| 'is_not_null'
					| 'str_matches'
					| 'encoded_any'
					| 'array_contains_any'
					| 'array_contains_none'
					| 'array_contains_all'
					| 'not_array_contains_all';
				field?: string | null;
				customID?: string | null;
				type:
					| 'app_version'
					| 'browser_name'
					| 'browser_version'
					| 'country'
					| 'custom_field'
					| 'email'
					| 'environment_tier'
					| 'fails_segment'
					| 'ip_address'
					| 'os_name'
					| 'os_version'
					| 'passes_segment'
					| 'unit_id'
					| 'user_id';
			}>;
			/** The environments this rule is enabled for. */
			environments?: Array<string> | null;
			/** The Statsig ID of this rule. */
			id?: string;
			/** The base ID of this rule, i.e. without any added metadata. Will remain the exact same throughout */
			baseID?: string;
			/** The return value of the rule. */
			returnValue?: Record<string, StatsigJsonValue>;
		}>;
	};
	'segments.delete': {
		/** id */
		id: string;
	};
	'segments.get': {
		/** id */
		id: string;
	};
	'segments.idList.deleteMany': {
		/** id */
		id: string;
		/** Up to 100,000 IDs for Mongo-backed lists; enrolled Bigtable-backed lists accept up to 5,000,000 IDs. */
		ids: Array<string>;
	};
	'segments.idList.list': {
		id: string;
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Continue after this raw ID; use the returned nextCursor for stable ascending traversal */
		after?: string;
	};
	'segments.idList.reset': {
		/** id */
		id: string;
		/** Up to 100,000 IDs for Mongo-backed lists; enrolled Bigtable-backed lists accept up to 5,000,000 IDs. */
		ids: Array<string>;
	};
	'segments.idList.update': {
		/** id */
		id: string;
		/** Up to 100,000 IDs for Mongo-backed lists; enrolled Bigtable-backed lists accept up to 5,000,000 IDs. */
		ids: Array<string>;
	};
	'segments.idListOperations.get': {
		id: string;
		operationID: string;
	};
	'segments.idlistMetadata.get': {
		id: string;
	};
	'segments.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'segments.removeIds.update': {
		/** id */
		id: string;
		ids: Array<string>;
		version?: number;
	};
	'segments.reviews.delete': {
		id: string;
		reviewID: string;
	};
	'segments.reviewsCommit.replace': {
		id: string;
		reviewID: string;
		/** Skip the configured pre-commit webhook and apply the reviewed change immediately. Personal keys require the `bypass_precommit_webhook` permission. An omitted value bypasses automatically for ownerless `omni_read_write` Console API keys; set to `false` to run the configured webhook workflow. */
		bypass_webhook?: boolean;
	};
	'segments.team.replace': {
		id: string;
		/** Assigns an existing team in your project. Set `null` to remove the team, unless your project requires teams. */
		teamID: string | null;
	};
	'settings.project.create': {
		/** The name of the project. */
		name: string;
		/** The visibility type of the project. */
		visibility: 'OPEN' | 'CLOSED' | 'EXTERNAL';
		/** The default unit ID type of the project for newly created gates, experiments, and metrics. If not provided, there will be no default unit type. */
		default_unit_type?: string;
	};
	'settings.project.get': Record<string, never>;
	'settings.reviews.create': {
		/** Whether config reviews are required. */
		is_config_review_required: boolean;
		/** Whether metric reviews are required. */
		is_metric_review_required: boolean;
		/** Whether metric reviews are only required for verified metrics. */
		is_metric_review_required_on_verified_only: boolean;
		/** Whether analysis-only experiment reviews are required. Only applicable to WHN projects. */
		is_whn_analysis_only_review_required?: boolean;
		/** Whether metric/assignment/entity property source reviews are required. Only applicable to WHN projects. */
		is_whn_source_review_required?: boolean;
	};
	'settings.reviews.get': Record<string, never>;
	'settings.roles.create': {
		/** The name of the default project role. This is the role that will be initially assigned to new users joining the project. */
		default_project_role: string;
	};
	'settings.roles.get': Record<string, never>;
	'settings.teams.create': {
		/** Whether a team is required on each new config. */
		require_teams_on_configs: boolean;
	};
	'settings.teams.get': Record<string, never>;
	'tags.create': {
		name: string;
		description: string;
		isCore?: boolean;
	};
	'tags.delete': {
		/** Opaque tag ID returned by tag creation, or the tag name. Exact ID matches take precedence over name matches. */
		id: string;
	};
	'tags.get': {
		/** Opaque tag ID returned by tag creation, or the tag name. Exact ID matches take precedence over name matches. */
		id: string;
	};
	'tags.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'tags.update': {
		/** Opaque tag ID returned by tag creation, or the tag name. Exact ID matches take precedence over name matches. */
		id: string;
		name?: string;
		description?: string;
		isCore?: boolean;
	};
	'targetApp.create': {
		/** name of the target app */
		name: string;
		/** a description of the target app */
		description: string;
		/** Gate IDs to assign to target app(s) */
		gates?: Array<string>;
		/** Dynamic Config IDs to assign to target app(s) */
		dynamicConfigs?: Array<string>;
		/** Experiment IDs to assign to target app(s) */
		experiments?: Array<string>;
		/** Layer IDs to assign to target app(s) */
		layers?: Array<string>;
		/** Parameter Store IDs to assign to target app(s) */
		parameterStores?: Array<string>;
	};
	'targetApp.delete': {
		/** id of target app */
		id: string;
	};
	'targetApp.get': {
		/** id */
		id: string;
	};
	'targetApp.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'targetApp.update': {
		/** id */
		id: string;
		/** name of the target app */
		name?: string;
		/** a description of the target app */
		description?: string;
	};
	'targetApp.updateMany': {
		/** target app ids */
		targetApps: Array<string>;
		/** Gate IDs to assign to target app(s) */
		gates?: Array<string>;
		/** Dynamic Config IDs to assign to target app(s) */
		dynamicConfigs?: Array<string>;
		/** Experiment IDs to assign to target app(s) */
		experiments?: Array<string>;
		/** Layer IDs to assign to target app(s) */
		layers?: Array<string>;
		/** Parameter Store IDs to assign to target app(s) */
		parameterStores?: Array<string>;
	};
	'unitIdTypes.create': {
		/** The name of the unit id type. */
		name: string;
		/** The description of the unit id type. */
		description?: string;
	};
	'unitIdTypes.delete': {
		/** id */
		id: string;
	};
	'unitIdTypes.get': {
		/** id */
		id: string;
	};
	'unitIdTypes.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'unitIdTypes.update': {
		/** id */
		id: string;
		/** The description of the unit id type. */
		description: string;
	};
	'users.create': {
		/** email */
		email: string;
		/** Update the user's role. Can be 'Admin', 'Read Only', 'Member', or any custom role name. */
		role?: string;
		/** Update the user's first name. */
		firstName?: string;
		/** Update the user's last name. */
		lastName?: string;
	};
	'users.get': {
		/** email */
		email: string;
	};
	'users.id.get': {
		/** id */
		id: string;
	};
	'users.invite.create': {
		/** Role assigned to the invited users. Can be 'Admin', 'Read Only', 'Member', or any custom role name. */
		role: string;
		/** List of email addresses to send invitations to. Invitee Emails must have the same domain to your company email domain. */
		emails: Array<string>;
		/** Optional list of teams that the invited users will be associated with. */
		teams?: Array<string>;
	};
	'users.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
		/** Whether to include stale company-user membership edges. Defaults to false, which returns only effective current members (matching the Settings UI). */
		include_stale_members?: boolean;
	};
	'users.teams.create': {
		/** The name of the team. */
		name: string;
		/** Description of the team. */
		description?: string;
		/** Array of member email addresses in the team. */
		members: Array<string>;
		/** Array of admin email addresses in the team. */
		admins: Array<string>;
		/** Default gate metrics for the team. */
		defaultGateMetrics: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default primary metrics for experiments in the team. */
		defaultExperimentPrimaryMetrics: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default secondary metrics for experiments in the team. */
		defaultExperimentSecondaryMetrics: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default holdout metrics for the team. */
		defaultHoldoutMetrics: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Who can change team configurations: "anyone" or "team_only". */
		changeTeamConfigs: 'anyone' | 'team_only';
		/** Who can review and approve changes: "anyone", "team_only", or "admin_only". */
		reviewApproval: 'anyone' | 'team_only' | 'admin_only';
		/** Default target applications for the team. */
		defaultTargetApplications: Array<string>;
		/** Default holdout ID for the team, if applicable. */
		defaultHoldoutID?: string | null;
		/** Whether reviews are required for changes, if applicable. */
		requireReviews?: boolean | null;
		/** Whether gate templates are required for the team, if applicable. */
		requireGateTemplates?: boolean | null;
		/** Whether experiment templates are required for the team, if applicable. */
		requireExperimentTemplates?: boolean | null;
		/** Whether dynamic config templates are required for the team, if applicable. */
		requireDynamicConfigTemplates?: boolean | null;
	};
	'users.teams.delete': {
		/** id */
		id: string;
	};
	'users.teams.get': {
		/** id */
		id: string;
	};
	'users.teams.list': {
		/** Results per page */
		limit?: string | number;
		/** Page number */
		page?: string | number;
	};
	'users.teams.update': {
		/** id */
		id: string;
		/** The name of the team. */
		name?: string;
		/** Description of the team. */
		description?: string;
		/** Array of member email addresses in the team. */
		members?: Array<string>;
		/** Array of admin email addresses in the team. */
		admins?: Array<string>;
		/** Default gate metrics for the team. */
		defaultGateMetrics?: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default primary metrics for experiments in the team. */
		defaultExperimentPrimaryMetrics?: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default secondary metrics for experiments in the team. */
		defaultExperimentSecondaryMetrics?: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Default holdout metrics for the team. */
		defaultHoldoutMetrics?: Array<{
			/** The name of the metric. */
			name: string;
			/** The type of the metric. */
			type: string;
		}>;
		/** Who can change team configurations: "anyone" or "team_only". */
		changeTeamConfigs?: 'anyone' | 'team_only';
		/** Who can review and approve changes: "anyone", "team_only", or "admin_only". */
		reviewApproval?: 'anyone' | 'team_only' | 'admin_only';
		/** Default target applications for the team. */
		defaultTargetApplications?: Array<string>;
		/** Default holdout ID for the team, if applicable. */
		defaultHoldoutID?: string | null;
		/** Whether reviews are required for changes, if applicable. */
		requireReviews?: boolean | null;
		/** Whether gate templates are required for the team, if applicable. */
		requireGateTemplates?: boolean | null;
		/** Whether experiment templates are required for the team, if applicable. */
		requireExperimentTemplates?: boolean | null;
		/** Whether dynamic config templates are required for the team, if applicable. */
		requireDynamicConfigTemplates?: boolean | null;
	};
	'whConnections.update': {
		databricks?: {
			host?: string;
			path?: string;
			accessToken?: string;
			/** Statsig will use this Database to save intermediate tables in the experimentation pipeline. Must be a database that the service user has write access to. */
			stagingDatabase?: string;
			oauthClientID?: string | null;
			/** An optional separate path that Statsig will use to run interactive queries made from the Console. */
			consoleComputePath?: string | null;
		};
		snowflake?: {
			accountName?: string;
			serviceUserName?: string;
			serviceUserPassword?: string;
			privateKey?: string | null;
			keyPassPhrase?: string | null;
			/** The database containing the staging schema */
			stagingDatabaseName?: string;
			/** Statsig will use this Schema to save intermediate tables in the experimentation pipeline. Must be a schema that the service user has write access to. */
			stagingSchemaName?: string;
			/** The warehouse that Statsig will use to run queries. Must be a warehouse that the service user has access to. */
			computeWarehouse?: string;
			/** An optional warehouse that Statsig will use to run interactive queries made from the Console. */
			consoleComputeWarehouse?: string | null;
		};
		bigquery?: {
			/** Private key for a first-party service account to use for the BigQuery connection. */
			privateKey?: string;
			/** The project that Statsig will use to run queries. */
			project?: string;
			/** An optional project that Statsig will use to run interactive queries made from the Console. */
			consoleComputeProject?: string;
			/** Statsig will use this dataset to save intermediate tables in the experimentation pipeline. Must be a dataset that the service user has write access to. */
			stagingDataset?: string;
		};
		redshift?: {
			/** The name of the Redshift cluster. */
			host?: string;
			/** The port of the Redshift cluster. */
			port?: number;
			/** The database of the Redshift cluster. */
			database?: string;
			/** The username of the admin of the Redshift cluster. */
			username?: string;
			/** The password of the admin. */
			password?: string;
			/** The schema to use for staging tables. */
			stagingSchema?: string;
			useSshTunnel?: boolean;
			sshUsername?: string;
			sshPort?: number;
			sshHost?: string;
			sshPrivateKey?: string;
			sshPublicKey?: string;
			/** Whether to verify CA over SSL. */
			verifyCA?: boolean;
			/** Hostname to check the Redshift server certificate against when host is a load balancer, CNAME, or proxy. An empty string clears it. */
			tlsServerName?: string;
			/** Whether to use an IAM role to connect to the Redshift cluster. */
			useAssumeRole?: boolean;
			roleArn?: string;
			/** The AWS region of your Redshift cluster. Needed if using an IAM Role to connect. */
			region?: string;
		};
		athena?: {
			/** The AWS region of your resources. */
			region?: string;
			/** The name of your S3 bucket. */
			bucket?: string;
			/** The name of your Athena Data Source/Catalog. */
			dataCatalog?: string;
			/** Whether to specify the Data Catalog when making calls to your Athena instance via the SDK. This can be helpful to avoid needing to specify the same catalog in SQL for all queries. */
			useCatalogInQueryContext?: boolean;
			/** The name of the database to use for staging tables. */
			database?: string;
			/** The S3 location for Athena query results. */
			queryResultLocation?: string;
			/** The name of the Athena Workgroup to use for query results. */
			workgroup?: string;
			roleArn?: string;
		};
	};
};

export type StatsigOperationOutputs = {
	'alerts.create': StatsigSingleDataResponse & {
		data?: StatsigAlertDetailsSchemaDto | null;
	};
	'alerts.delete': {
		message?: string | null;
	};
	'alerts.events.get': StatsigSingleDataResponse & {
		data?: StatsigAlertEventSchemaDto | null;
	};
	'alerts.events.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigAlertEventSchemaDto> | null;
	};
	'alerts.get': StatsigSingleDataResponse & {
		data?: StatsigAlertDetailsSchemaDto | null;
	};
	'alerts.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigAlertSchemaDto> | null;
	};
	'alerts.mute.create': StatsigSingleDataResponse & {
		data?: StatsigAlertDetailsSchemaDto | null;
	};
	'alerts.unmute.create': StatsigSingleDataResponse & {
		data?: StatsigAlertDetailsSchemaDto | null;
	};
	'alerts.update': StatsigSingleDataResponse & {
		data?: StatsigAlertDetailsSchemaDto | null;
	};
	'auditLogs.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigAuditLogDto> | null;
	};
	'autotunes.create': StatsigSingleDataResponse & {
		data?: StatsigAutotuneExperimentDto | null;
	};
	'autotunes.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'autotunes.get': StatsigSingleDataResponse & {
		data?: StatsigAutotuneExperimentDto | null;
	};
	'autotunes.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigAutotuneExperimentDto> | null;
	};
	'autotunes.makeDecision.replace': {
		message?: string | null;
	};
	'autotunes.overrides.create': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.overrides.delete': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.overrides.get': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.overrides.update': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.overridesConditional.delete': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.overridesUserID.delete': StatsigSingleDataResponse & {
		data?: StatsigAutotuneOverridesDto | null;
	};
	'autotunes.replace': StatsigSingleDataResponse & {
		data?: StatsigAutotuneExperimentDto | null;
	};
	'autotunes.reset': {
		message?: string | null;
	};
	'autotunes.reviews.create': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'autotunes.reviews.delete': {
		message?: string | null;
	};
	'autotunes.reviews.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'autotunes.reviews.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExperimentReviewEnvelopeDto> | null;
	};
	'autotunes.reviews.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'autotunes.reviewsApprove.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'autotunes.reviewsCommit.replace': {
		message?: string | null;
		/** Current review status after the commit attempt. A non-final webhook status means the reviewed change was not applied. */
		status?: string | null;
	};
	'autotunes.reviewsReject.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'autotunes.scheduleStart.create': {
		message?: string | null;
	};
	'autotunes.start': {
		message?: string | null;
	};
	'autotunes.team.replace': {
		message?: string | null;
	};
	'autotunes.update': StatsigSingleDataResponse & {
		data?: StatsigAutotuneExperimentDto | null;
	};
	'changeValidation.create': {
		message?: string | null;
	};
	'changeValidation.message.update': {
		message?: string | null;
	};
	'company.list': StatsigSingleDataResponse & {
		data?: StatsigCompanyInfoResponseDto | null;
	};
	'dashboards.create': StatsigSingleDataResponse & {
		data?: StatsigDashboardCreateResponseDto | null;
	};
	'dashboards.get': StatsigSingleDataResponse & {
		data?:
			| (
					| StatsigDashboardReadResponseDto
					| StatsigDashboardEditableResponseDto
					| StatsigDashboardReferencesResponseDto
			  )
			| null;
	};
	'dashboards.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigDashboardListItemResponseDto> | null;
	};
	'dashboards.update': StatsigSingleDataResponse & {
		data?: StatsigDashboardMutationResponseDto | null;
	};
	'dashboards.widgets.create': StatsigSingleDataResponse & {
		data?: StatsigDashboardAddWidgetsResponseDto | null;
	};
	'dashboards.widgets.delete': StatsigSingleDataResponse & {
		data?: StatsigDashboardMutationResponseDto | null;
	};
	'dashboards.widgets.replace': StatsigSingleDataResponse & {
		data?: StatsigDashboardReplaceWidgetsResponseDto | null;
	};
	'dashboards.widgets.update': StatsigSingleDataResponse & {
		data?: StatsigDashboardMutationResponseDto | null;
	};
	'dashboards.widgetsResults.get': StatsigSingleDataResponse & {
		data?: StatsigDashboardWidgetResultsResponseDto | null;
	};
	'dynamicConfigs.archive.replace': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.create': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'dynamicConfigs.disable': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.eligibleReviewers.get': StatsigSingleDataResponse & {
		data?: StatsigEligibleReviewersDto | null;
	};
	'dynamicConfigs.enable': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.get': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigDynamicConfigDto> | null;
	};
	'dynamicConfigs.replace': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.reviews.create': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'dynamicConfigs.reviews.delete': {
		message?: string | null;
	};
	'dynamicConfigs.reviews.get': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'dynamicConfigs.reviews.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigReviewEnvelopeDto> | null;
	};
	'dynamicConfigs.reviews.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'dynamicConfigs.reviewsApprove.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'dynamicConfigs.reviewsCommit.replace': {
		message?: string | null;
		/** Current review status after the commit attempt. A non-final webhook status means the reviewed change was not applied. */
		status?: string | null;
	};
	'dynamicConfigs.reviewsReject.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'dynamicConfigs.rule.delete': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.rule.get': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigRuleDto | null;
	};
	'dynamicConfigs.rule.update': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.rules.get': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigDynamicConfigRulesDto> | null;
	};
	'dynamicConfigs.unarchive.replace': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.update': StatsigSingleDataResponse & {
		data?: StatsigDynamicConfigDto | null;
	};
	'dynamicConfigs.versions.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigDynamicConfigDto> | null;
	};
	'environments.create': StatsigSingleDataResponse & {
		data?: StatsigEnvironmentsContractDto | null;
	};
	'environments.list': StatsigSingleDataResponse & {
		data?: StatsigEnvironmentsContractDto | null;
	};
	'evalDatasets.create': StatsigSingleDataResponse & {
		data?: StatsigEvalDatasetResponseDto | null;
	};
	'evalDatasets.delete': {
		message?: string | null;
	};
	'evalDatasets.get': StatsigSingleDataResponse & {
		data?: StatsigEvalDatasetResponseDto | null;
	};
	'evalDatasets.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalDatasetResponseDto> | null;
	};
	'evalDatasets.rows.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalDatasetRowDto> | null;
	};
	'evalDatasets.update': StatsigSingleDataResponse & {
		data?: StatsigEvalDatasetResponseDto | null;
	};
	'evalGraders.create': StatsigSingleDataResponse & {
		data?: StatsigEvalGraderResponseDto | null;
	};
	'evalGraders.delete': {
		message?: string | null;
	};
	'evalGraders.get': StatsigSingleDataResponse & {
		data?: StatsigEvalGraderResponseDto | null;
	};
	'evalGraders.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalGraderResponseDto> | null;
	};
	'evalGraders.update': StatsigSingleDataResponse & {
		data?: StatsigEvalGraderResponseDto | null;
	};
	'evals.create': StatsigSingleDataResponse & {
		data?: StatsigEvalResponseDto | null;
	};
	'evals.delete': {
		message?: string | null;
	};
	'evals.get': StatsigSingleDataResponse & {
		data?: StatsigEvalResponseDto | null;
	};
	'evals.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalResponseDto> | null;
	};
	'evals.replace': StatsigSingleDataResponse & {
		data?: StatsigEvalRunResponseDto | null;
	};
	'evals.runs.get': StatsigSingleDataResponse & {
		data?: StatsigEvalRunResponseDto | null;
	};
	'evals.runs.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalRunResponseDto> | null;
	};
	'evals.runsResults.get': StatsigSingleDataResponse & {
		data?: StatsigEvalRunResultsResponseDto | null;
	};
	'evals.runsResultsRows.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalRunRowDto> | null;
	};
	'evals.sendResults.create': StatsigSingleDataResponse & {
		data?: StatsigEvalRunResponseDto | null;
	};
	'events.get': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigLoggedEventDto> | null;
	};
	'events.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigLoggedEventDto> | null;
	};
	'events.metrics.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalMetricDefinitionContractDto> | null;
	};
	'experiments.abandon.replace': {
		message?: string | null;
	};
	'experiments.alerts.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentAlertsResponseDto | null;
	};
	'experiments.alertsResolve.create': StatsigSingleDataResponse & {
		data?: StatsigResolveGuardrailAlertResponseDto | null;
	};
	'experiments.allVariantPulseResults.list': StatsigSingleDataResponse & {
		data?: StatsigExperimentAllVariantPulseResultsDto | null;
	};
	'experiments.archive.replace': {
		message?: string | null;
	};
	'experiments.assignmentSource.create': StatsigSingleDataResponse & {
		data?: StatsigAssignmentSourceContractDto | null;
	};
	'experiments.assignmentSource.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'experiments.assignmentSource.update': StatsigSingleDataResponse & {
		data?: StatsigAssignmentSourceContractDto | null;
	};
	'experiments.assignmentSources.create': StatsigSingleDataResponse & {
		data?: StatsigAssignmentSourceContractDto | null;
	};
	'experiments.assignmentSources.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigAssignmentSourceContractDto> | null;
	};
	'experiments.cancelScheduledStop.create': {
		message?: string | null;
	};
	'experiments.codeCleanup.create': {
		message?: string | null;
	};
	'experiments.context.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentContextResponseDto | null;
	};
	'experiments.create': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.cumulativeExposures.get': StatsigSingleDataResponse & {
		data?: StatsigCumulativeExposureResponseDto | null;
	};
	'experiments.deferDecision.replace': {
		message?: string | null;
	};
	'experiments.delete':
		| (StatsigSingleDataResponse & {
				data?: StatsigExternalExperimentDto | null;
		  })
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'experiments.diagnosticsChecks.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentChecksDiagnosticsDto | null;
	};
	'experiments.dimensionalExposures.get': StatsigSingleDataResponse & {
		data?: StatsigDimensionalExposureResponseDto | null;
	};
	'experiments.disableGroups.create': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.editScheduledStop.create': {
		message?: string | null;
	};
	'experiments.eligibleReviewers.get': StatsigSingleDataResponse & {
		data?: StatsigEligibleReviewersDto | null;
	};
	'experiments.enableGroups.create': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.entityProperties.create': StatsigSingleDataResponse & {
		data?: StatsigEntityPropertySourceDto | null;
	};
	'experiments.entityProperties.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEntityPropertySourceDto> | null;
	};
	'experiments.entityProperty.create': StatsigSingleDataResponse & {
		data?: StatsigEntityPropertySourceDto | null;
	};
	'experiments.entityProperty.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'experiments.entityProperty.get': StatsigSingleDataResponse & {
		data?: StatsigEntityPropertySourceDto | null;
	};
	'experiments.entityProperty.update': StatsigSingleDataResponse & {
		data?: StatsigEntityPropertySourceDto | null;
	};
	'experiments.get': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalExperimentDto> | null;
	};
	'experiments.loadPulse.create': {
		message?: string | null;
	};
	'experiments.makeDecision.replace': {
		message?: string | null;
	};
	'experiments.metricBackfills.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentMetricBackfillsResponseDto | null;
	};
	'experiments.overrides.create': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.overrides.delete': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.overrides.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.overrides.update': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.overridesConditional.delete': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.overridesUserID.delete': StatsigSingleDataResponse & {
		data?: StatsigExperimentOverridesDto | null;
	};
	'experiments.pulseLoadHistory.get': StatsigSingleDataResponse & {
		data?: StatsigPulseLoadHistoryDetailsDto | null;
	};
	'experiments.pulseLoadHistory.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigPulseLoadHistoryDto> | null;
	};
	'experiments.pulseLoadHistoryCancel.create': {
		message?: string | null;
	};
	'experiments.pulseMetricResult.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentPulseMetricResultDto | null;
	};
	'experiments.pulseResults.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentPulseResultsDto | null;
	};
	'experiments.qualifyingEvents.create': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'experiments.qualifyingEvents.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'experiments.qualifyingEvents.get': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'experiments.qualifyingEvents.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigMetricSourceReadContractDto> | null;
	};
	'experiments.qualifyingEvents.replace': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'experiments.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.reset': {
		message?: string | null;
	};
	'experiments.restartAsNew.create': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.reviews.create': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'experiments.reviews.delete': {
		message?: string | null;
	};
	'experiments.reviews.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'experiments.reviews.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExperimentReviewEnvelopeDto> | null;
	};
	'experiments.reviews.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'experiments.reviewsApprove.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'experiments.reviewsCommit.replace': {
		message?: string | null;
		/** Current review status after the commit attempt. A non-final webhook status means the reviewed change was not applied. */
		status?: string | null;
	};
	'experiments.reviewsReject.replace': StatsigSingleDataResponse & {
		data?: StatsigExperimentReviewEnvelopeDto | null;
	};
	'experiments.scheduleStart.create': {
		message?: string | null;
	};
	'experiments.scheduleStop.create': {
		message?: string | null;
	};
	'experiments.start': {
		message?: string | null;
	};
	'experiments.summaryCharts.get': StatsigSingleDataResponse & {
		data?: StatsigExperimentSummaryChartsDto | null;
	};
	'experiments.unarchive.replace': {
		message?: string | null;
	};
	'experiments.update': StatsigSingleDataResponse & {
		data?: StatsigExternalExperimentDto | null;
	};
	'experiments.versions.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalExperimentDto> | null;
	};
	'exports.getStatus': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExportStatusRowDto> | null;
	};
	'exposureCount.list': StatsigSingleDataResponse & {
		data?: StatsigExposureCountDto | null;
	};
	'gates.alertsResolve.create': StatsigSingleDataResponse & {
		data?: StatsigResolveGuardrailAlertResponseDto | null;
	};
	'gates.archive.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.checks.get': StatsigSingleDataResponse & {
		data?: StatsigGateChecksDto | null;
	};
	'gates.codeCleanup.create': {
		message?: string | null;
	};
	'gates.create': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'gates.disable': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.dynamicConfigReferences.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigDynamicConfigDto> | null;
	};
	'gates.eligibleReviewers.get': StatsigSingleDataResponse & {
		data?: StatsigEligibleReviewersDto | null;
	};
	'gates.enable': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.experimentReferences.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalExperimentDto> | null;
	};
	'gates.gateReferences.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalGateDto> | null;
	};
	'gates.get': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.launch.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalGateDto> | null;
	};
	'gates.loadPulse.create': {
		message?: string | null;
	};
	'gates.overrides.create': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'gates.overrides.delete': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'gates.overrides.get': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'gates.overrides.update': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'gates.overridesUserID.delete': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'gates.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.reviews.create': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'gates.reviews.delete': {
		message?: string | null;
	};
	'gates.reviews.get': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'gates.reviews.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigReviewEnvelopeDto> | null;
	};
	'gates.reviews.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'gates.reviewsApprove.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'gates.reviewsCommit.replace': {
		message?: string | null;
		/** Current review status after the commit attempt. A non-final webhook status means the reviewed change was not applied. */
		status?: string | null;
	};
	'gates.reviewsReject.replace': StatsigSingleDataResponse & {
		data?: StatsigReviewEnvelopeDto | null;
	};
	'gates.rule.create': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.rules.delete': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.rules.get': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigGateRulesDto> | null;
	};
	'gates.rules.update': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.rulesPulseLoadHistory.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigPulseLoadHistoryDto> | null;
	};
	'gates.rulesPulseResults.get': StatsigSingleDataResponse & {
		data?: StatsigGatePulseResultsDto | null;
	};
	'gates.unarchive.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.update': StatsigSingleDataResponse & {
		data?: StatsigExternalGateDto | null;
	};
	'gates.versions.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalGateDto> | null;
	};
	'holdouts.create': StatsigSingleDataResponse & {
		data?: StatsigHoldoutDto | null;
	};
	'holdouts.delete':
		| (StatsigSingleDataResponse & {
				data?: StatsigHoldoutDto | null;
		  })
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'holdouts.get': StatsigSingleDataResponse & {
		data?: StatsigHoldoutDto | null;
	};
	'holdouts.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigHoldoutDto> | null;
	};
	'holdouts.overrides.create': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'holdouts.overrides.delete': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'holdouts.overrides.get': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'holdouts.overrides.update': StatsigSingleDataResponse & {
		data?: StatsigOverrideDto | null;
	};
	'holdouts.pulseResults.get': StatsigSingleDataResponse & {
		data?: StatsigGatePulseResultsDto | null;
	};
	'holdouts.replace': StatsigSingleDataResponse & {
		data?: StatsigHoldoutDto | null;
	};
	'holdouts.team.replace': {
		message?: string | null;
	};
	'holdouts.update': StatsigSingleDataResponse & {
		data?: StatsigHoldoutDto | null;
	};
	'ingestion.backfill.create': StatsigSingleDataResponse & {
		data?: StatsigIngestionBackfillDataDto | null;
	};
	'ingestion.connectionDatabricks.create': StatsigSingleDataResponse & {
		data?: StatsigIngestionDto | null;
	};
	'ingestion.create': StatsigSingleDataResponse & {
		data?: StatsigIngestionDto | null;
	};
	'ingestion.delete': StatsigSingleDataResponse & {
		data?: StatsigIngestionDto | null;
	};
	'ingestion.eventsCount.get': StatsigSingleDataResponse & {
		data?: StatsigIngestionEventCountResponseDto | null;
	};
	'ingestion.eventsDelta.get': StatsigSingleDataResponse & {
		data?: StatsigIngestionEventDeltaResponseDto | null;
	};
	'ingestion.getStatus': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigIngestionStatusDto> | null;
	};
	'ingestion.list': StatsigSingleDataResponse & {
		data?: StatsigIngestionDto | null;
	};
	'ingestion.runs.get': StatsigSingleDataResponse & {
		data?: StatsigIngestionRunDataContractDto | null;
	};
	'ingestion.runs.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigIngestionRunDataContractDto> | null;
	};
	'ingestion.schedule.create': StatsigSingleDataResponse & {
		data?: StatsigIngestionScheduleDto | null;
	};
	'ingestion.schedule.get': StatsigSingleDataResponse & {
		data?: StatsigIngestionScheduleDto | null;
	};
	'ingestion.update': StatsigSingleDataResponse & {
		data?: StatsigIngestionDto | null;
	};
	'keys.create': StatsigSingleDataResponse & {
		data?: StatsigKeyDto | null;
	};
	'keys.deactivate': {
		message?: string | null;
	};
	'keys.delete': {
		message?: string | null;
	};
	'keys.get': StatsigSingleDataResponse & {
		data?: StatsigKeyDto | null;
	};
	'keys.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigKeyDto> | null;
	};
	'keys.rotate': StatsigSingleDataResponse & {
		data?: StatsigKeyDto | null;
	};
	'keys.update': StatsigSingleDataResponse & {
		data?: StatsigKeyDto | null;
	};
	'layers.create': StatsigSingleDataResponse & {
		data?: StatsigLayerContractDto | null;
	};
	'layers.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'layers.experiments.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalExperimentDto> | null;
	};
	'layers.get': StatsigSingleDataResponse & {
		data?: StatsigLayerContractDto | null;
	};
	'layers.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigLayerContractDto> | null;
	};
	'layers.overrides.create': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.overrides.delete': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.overrides.get': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.overrides.update': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.overridesConditional.delete': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.overridesUserID.delete': StatsigSingleDataResponse & {
		data?: StatsigLayerOverridesDto | null;
	};
	'layers.replace': StatsigSingleDataResponse & {
		data?: StatsigLayerContractDto | null;
	};
	'layers.team.replace': {
		message?: string | null;
	};
	'layers.update': StatsigSingleDataResponse & {
		data?: StatsigLayerContractDto | null;
	};
	'logs.list': StatsigCursorPaginationResponseWithMessage & {
		data?: Array<StatsigLogEntryDto> | null;
		/** Echoes the column ids requested via the `columns` query param, in order. */
		columns?: Array<string> | null;
	};
	'metrics.cancelArchive.replace': {
		message?: string | null;
	};
	'metrics.create': StatsigSingleDataResponse & {
		data?: StatsigExternalMetricDefinitionContractDto | null;
	};
	'metrics.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'metrics.experiments.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalExperimentDto> | null;
	};
	'metrics.get': StatsigSingleDataResponse & {
		data?: StatsigExternalMetricDefinitionContractDto | null;
	};
	'metrics.getByNameAndType': StatsigSingleDataResponse & {
		data?: StatsigExternalMetricDefinitionContractDto | null;
	};
	'metrics.list.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalMetricDefinitionContractDto> | null;
	};
	'metrics.listIncluded': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigMetricValuesDto> | null;
	};
	'metrics.metricSource.create': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'metrics.metricSource.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'metrics.metricSource.get': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'metrics.metricSource.replace': StatsigSingleDataResponse & {
		data?: StatsigMetricSourceReadContractDto | null;
	};
	'metrics.metricSourceList.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigMetricSourceReadContractDto> | null;
	};
	'metrics.metricSourceMetrics.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalMetricDefinitionContractDto> | null;
	};
	'metrics.reload.create': {
		message?: string | null;
	};
	'metrics.replace': StatsigSingleDataResponse & {
		data?: StatsigExternalMetricDefinitionContractDto | null;
	};
	'metrics.scheduleArchive.replace': {
		message?: string | null;
	};
	'metrics.sql.get': StatsigSingleDataResponse & {
		data?: StatsigMetricSQLDto | null;
	};
	'metrics.unarchive.replace': {
		message?: string | null;
	};
	'metrics.values.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigMetricValueDto> | null;
	};
	'overrides.list': StatsigSingleDataResponse & {
		data?: StatsigOverridesAuditDto | null;
	};
	'paramStores.create': StatsigSingleDataResponse & {
		data?: StatsigParamStoreDto | null;
	};
	'paramStores.delete': {
		message?: string | null;
	};
	'paramStores.get': StatsigSingleDataResponse & {
		data?: StatsigParamStoreDto | null;
	};
	'paramStores.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigParamStoreDto> | null;
	};
	'paramStores.replace': StatsigSingleDataResponse & {
		data?: StatsigParamStoreDto | null;
	};
	'paramStores.team.replace': {
		message?: string | null;
	};
	'project.list': StatsigSingleDataResponse & {
		data?: StatsigExternalProjectDto | null;
	};
	'project.usageBillingReport.get': FileOutput;
	'prompts.create': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptDto | null;
	};
	'prompts.delete': {
		message?: string | null;
	};
	'prompts.evalSettings.get': StatsigSingleDataResponse & {
		data?: StatsigAIConfigEvalSettingsDto | null;
	};
	'prompts.evalSettings.update': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptDto | null;
	};
	'prompts.get': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptDto | null;
	};
	'prompts.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalPromptDto> | null;
	};
	'prompts.update': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptDto | null;
	};
	'prompts.versions.create': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptVersionDto | null;
	};
	'prompts.versions.delete': {
		message?: string | null;
	};
	'prompts.versions.get': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptVersionDto | null;
	};
	'prompts.versions.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigExternalPromptVersionDto> | null;
	};
	'prompts.versions.update': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptVersionDto | null;
	};
	'prompts.versionsEvalRuns.get': StatsigSingleDataResponse & {
		data?: StatsigPromptVersionEvalRunDto | null;
	};
	'prompts.versionsEvalRuns.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigPromptVersionEvalRunDto> | null;
	};
	'prompts.versionsEvalRunsResults.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigEvalRunRowDto> | null;
	};
	'prompts.versionsStartEvals.create': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptVersionDto | null;
	};
	'prompts.versionsStopEvals.create': StatsigSingleDataResponse & {
		data?: StatsigExternalPromptVersionDto | null;
	};
	'releasePipelineTriggers.abort.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.approve.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.get': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigReleasePipelineTriggerResponseDto> | null;
	};
	'releasePipelineTriggers.pause.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.rollout.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.skip.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelineTriggers.unpause.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineTriggerResponseDto | null;
	};
	'releasePipelines.create': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineDto | null;
	};
	'releasePipelines.delete': {
		message?: string | null;
	};
	'releasePipelines.get': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineDto | null;
	};
	'releasePipelines.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigReleasePipelineDto> | null;
	};
	'releasePipelines.replace': StatsigSingleDataResponse & {
		data?: StatsigReleasePipelineDto | null;
	};
	'reloadSchedules.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigReloadScheduleDto> | null;
	};
	'reports.list': StatsigSingleDataResponse & {
		data?: StatsigReportDto | null;
	};
	'roles.create': StatsigSingleDataResponse & {
		data?: StatsigRoleContractDto | null;
	};
	'roles.delete': {
		message?: string | null;
	};
	'roles.get': StatsigSingleDataResponse & {
		data?: StatsigRoleContractDto | null;
	};
	'roles.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigRoleContractDto> | null;
	};
	'roles.update': StatsigSingleDataResponse & {
		data?: StatsigRoleContractDto | null;
	};
	'segments.addIds.update': {
		message?: string | null;
	};
	'segments.archive.replace': StatsigSingleDataResponse & {
		data?: StatsigSegmentDto | null;
	};
	'segments.conditional.create': StatsigSingleDataResponse & {
		data?: StatsigSegmentDto | null;
	};
	'segments.create': StatsigSingleDataResponse & {
		data?: StatsigSegmentDto | null;
	};
	'segments.delete':
		| {
				message?: string | null;
		  }
		| (StatsigSingleDataResponse & {
				data?: StatsigDeletionReviewDto | null;
		  });
	'segments.get': StatsigSingleDataResponse & {
		data?: StatsigSegmentDto | null;
	};
	'segments.idList.deleteMany': {
		message?: string | null;
	};
	'segments.idList.list': StatsigPaginationResponseWithMessage & {
		data?: StatsigIDListDto | null;
	};
	'segments.idList.reset': {
		message?: string | null;
	};
	'segments.idList.update': {
		message?: string | null;
	};
	'segments.idListOperations.get': StatsigSingleDataResponse & {
		data?: StatsigIDListOperationStatusDto | null;
	};
	'segments.idlistMetadata.get': StatsigSingleDataResponse & {
		data?: StatsigIDListMetadataDto | null;
	};
	'segments.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigSegmentDto> | null;
	};
	'segments.removeIds.update': {
		message?: string | null;
	};
	'segments.reviews.delete': {
		message?: string | null;
	};
	'segments.reviewsCommit.replace': {
		message?: string | null;
		/** Current review status after the commit attempt. A non-final webhook status means the reviewed change was not applied. */
		status?: string | null;
	};
	'segments.team.replace': {
		message?: string | null;
	};
	'settings.project.create': StatsigSingleDataResponse & {
		data?: StatsigSettingsProjectContractDto | null;
	};
	'settings.project.get': StatsigSingleDataResponse & {
		data?: StatsigSettingsProjectContractDto | null;
	};
	'settings.reviews.create': StatsigSingleDataResponse & {
		data?: StatsigSettingsReviewsContractDto | null;
	};
	'settings.reviews.get': StatsigSingleDataResponse & {
		data?: StatsigSettingsReviewsContractDto | null;
	};
	'settings.roles.create': StatsigSingleDataResponse & {
		data?: StatsigSettingsRolesContractDto | null;
	};
	'settings.roles.get': StatsigSingleDataResponse & {
		data?: StatsigSettingsRolesContractDto | null;
	};
	'settings.teams.create': StatsigSingleDataResponse & {
		data?: StatsigSettingsTeamsContractDto | null;
	};
	'settings.teams.get': StatsigSingleDataResponse & {
		data?: StatsigSettingsTeamsContractDto | null;
	};
	'tags.create': StatsigSingleDataResponse & {
		data?: StatsigTagDto | null;
	};
	'tags.delete': {
		message?: string | null;
	};
	'tags.get': StatsigSingleDataResponse & {
		data?: StatsigTagDto | null;
	};
	'tags.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigTagDto> | null;
	};
	'tags.update': StatsigSingleDataResponse & {
		data?: StatsigTagDto | null;
	};
	'targetApp.create': StatsigSingleDataResponse & {
		data?: StatsigTargetAppDto | null;
	};
	'targetApp.delete': {
		message?: string | null;
	};
	'targetApp.get': StatsigSingleDataResponse & {
		data?: StatsigTargetAppDto | null;
	};
	'targetApp.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigTargetAppDto> | null;
	};
	'targetApp.update': {
		message?: string | null;
	};
	'targetApp.updateMany': {
		message?: string | null;
	};
	'unitIdTypes.create': StatsigSingleDataResponse & {
		data?: StatsigUnitIdTypeContractDto | null;
	};
	'unitIdTypes.delete': {
		message?: string | null;
	};
	'unitIdTypes.get': StatsigSingleDataResponse & {
		data?: StatsigUnitIdTypeContractDto | null;
	};
	'unitIdTypes.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigUnitIdTypeContractDto> | null;
	};
	'unitIdTypes.update': StatsigSingleDataResponse & {
		data?: StatsigUnitIdTypeContractDto | null;
	};
	'users.create': StatsigSingleDataResponse & {
		data?: StatsigUserContractDto | null;
	};
	'users.get': StatsigSingleDataResponse & {
		data?: StatsigUserContractDto | null;
	};
	'users.id.get': StatsigSingleDataResponse & {
		data?: StatsigUserContractDto | null;
	};
	'users.invite.create': {
		message?: string | null;
	};
	'users.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigUserContractDto> | null;
	};
	'users.teams.create': StatsigSingleDataResponse & {
		data?: StatsigTeamDto | null;
	};
	'users.teams.delete': {
		message?: string | null;
	};
	'users.teams.get': StatsigSingleDataResponse & {
		data?: StatsigTeamDto | null;
	};
	'users.teams.list': StatsigPaginationResponseWithMessage & {
		data?: Array<StatsigTeamDtoWithoutMembersDto> | null;
	};
	'users.teams.update': StatsigSingleDataResponse & {
		data?: StatsigTeamDto | null;
	};
	'whConnections.update': {
		message?: string | null;
	};
};
