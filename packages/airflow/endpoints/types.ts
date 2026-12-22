import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelDagTagResponse2 = z.looseObject({
	name: z.string().nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
});
const modelDAGResponse1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
	is_paused: z.boolean().nullish(),
	scheduling_state: z.string().nullish(),
	is_stale: z.boolean().nullish(),
	last_parsed_time: z.string().nullish(),
	last_parse_duration: numeric.nullish(),
	last_expired: z.string().nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	relative_fileloc: z.string().nullish(),
	fileloc: z.string().nullish(),
	timetable_summary: z.string().nullish(),
	timetable_description: z.string().nullish(),
	timetable_partitioned: z.boolean().nullish(),
	timetable_periodic: z.boolean().nullish(),
	tags: z.array(modelDagTagResponse2).nullish(),
	max_active_tasks: numeric.nullish(),
	max_active_runs: numeric.nullish(),
	max_consecutive_failed_dag_runs: numeric.nullish(),
	has_task_concurrency_limits: z.boolean().nullish(),
	has_import_errors: z.boolean().nullish(),
	next_dagrun_logical_date: z.string().nullish(),
	next_dagrun_data_interval_start: z.string().nullish(),
	next_dagrun_data_interval_end: z.string().nullish(),
	next_dagrun_run_after: z.string().nullish(),
	allowed_run_types: z.array(z.string()).nullish(),
	is_backfillable: z.boolean().nullish(),
});
const modelDAGCollectionResponse = z.looseObject({
	dags: z.array(modelDAGResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagScheduleAssetReference2 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelTaskOutletAssetReference2 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelTaskInletAssetReference2 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const modelAssetAliasResponse2 = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
});
const modelAssetWatcherResponse2 = z.looseObject({
	name: z.string().nullish(),
	trigger_id: numeric.nullish(),
	created_date: z.string().nullish(),
});
const modelAssetResponse1 = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	scheduled_dags: z.array(modelDagScheduleAssetReference2).nullish(),
	producing_tasks: z.array(modelTaskOutletAssetReference2).nullish(),
	consuming_tasks: z.array(modelTaskInletAssetReference2).nullish(),
	aliases: z.array(modelAssetAliasResponse2).nullish(),
	watchers: z.array(modelAssetWatcherResponse2).nullish(),
	last_asset_event: z
		.looseObject({ id: numeric.nullish(), timestamp: z.string().nullish() })
		.nullish(),
});
const modelAssetCollectionResponse = z.looseObject({
	assets: z.array(modelAssetResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelAssetAliasResponse1 = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
});
const modelAssetAliasCollectionResponse = z.looseObject({
	asset_aliases: z.array(modelAssetAliasResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagRunAssetReference2 = z.looseObject({
	run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	logical_date: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	state: z.string().nullish(),
	data_interval_start: z.string().nullish(),
	data_interval_end: z.string().nullish(),
	partition_key: z.string().nullish(),
	triggering: z.boolean().nullish(),
});
const modelAssetEventResponse1 = z.looseObject({
	id: numeric.nullish(),
	asset_id: numeric.nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
	source_task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_map_index: numeric.nullish(),
	source_task_instance_id: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	source_region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_region_index: numeric.nullish(),
	created_dagruns: z.array(modelDagRunAssetReference2).nullish(),
	timestamp: z.string().nullish(),
	partition_key: z.string().nullish(),
});
const modelAssetEventCollectionResponse = z.looseObject({
	asset_events: z.array(modelAssetEventResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelQueuedEventResponse1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	asset_id: numeric.nullish(),
	created_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const modelQueuedEventCollectionResponse = z.looseObject({
	queued_events: z.array(modelQueuedEventResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagScheduleAssetReference1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelTaskOutletAssetReference1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelTaskInletAssetReference1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const modelAssetWatcherResponse1 = z.looseObject({
	name: z.string().nullish(),
	trigger_id: numeric.nullish(),
	created_date: z.string().nullish(),
});
const modelAssetResponse = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	scheduled_dags: z.array(modelDagScheduleAssetReference1).nullish(),
	producing_tasks: z.array(modelTaskOutletAssetReference1).nullish(),
	consuming_tasks: z.array(modelTaskInletAssetReference1).nullish(),
	aliases: z.array(modelAssetAliasResponse1).nullish(),
	watchers: z.array(modelAssetWatcherResponse1).nullish(),
	last_asset_event: z
		.looseObject({ id: numeric.nullish(), timestamp: z.string().nullish() })
		.nullish(),
});
const modelQueuedEventResponse = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	asset_id: numeric.nullish(),
	created_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const modelBackfillResponse1 = z.looseObject({
	id: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	from_date: z.string().nullish(),
	to_date: z.string().nullish(),
	is_paused: z.boolean().nullish(),
	reprocess_behavior: z.string().nullish(),
	max_active_runs: numeric.nullish(),
	created_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const modelBackfillCollectionResponse = z.looseObject({
	backfills: z.array(modelBackfillResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelBackfillResponse = z.looseObject({
	id: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	from_date: z.string().nullish(),
	to_date: z.string().nullish(),
	is_paused: z.boolean().nullish(),
	reprocess_behavior: z.string().nullish(),
	max_active_runs: numeric.nullish(),
	created_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const modelBackfillDagRunResponse1 = z.looseObject({
	id: numeric.nullish(),
	backfill_id: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	logical_date: z.string().nullish(),
	partition_key: z.string().nullish(),
	sort_ordinal: numeric.nullish(),
	exception_reason: z.string().nullish(),
	dag_run_state: z.string().nullish(),
});
const modelBackfillDagRunCollectionResponse = z.looseObject({
	backfill_dag_runs: z.array(modelBackfillDagRunResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagVersionResponse1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	version_number: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	created_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	bundle_url: z.string().nullish(),
});
const modelDAGRunResponse = z.looseObject({
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	logical_date: z.string().nullish(),
	queued_at: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	data_interval_start: z.string().nullish(),
	data_interval_end: z.string().nullish(),
	run_after: z.string().nullish(),
	last_scheduling_decision: z.string().nullish(),
	run_type: z.string().nullish(),
	state: z.string().nullish(),
	triggered_by: z.string().nullish(),
	triggering_user_name: z.string().nullish(),
	note: z.string().nullish(),
	dag_versions: z.array(modelDagVersionResponse1).nullish(),
	bundle_version: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	partition_key: z.string().nullish(),
	partition_date: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelDagVersionResponse2 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	version_number: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	created_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	bundle_url: z.string().nullish(),
});
const modelDAGRunResponse1 = z.looseObject({
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	logical_date: z.string().nullish(),
	queued_at: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	data_interval_start: z.string().nullish(),
	data_interval_end: z.string().nullish(),
	run_after: z.string().nullish(),
	last_scheduling_decision: z.string().nullish(),
	run_type: z.string().nullish(),
	state: z.string().nullish(),
	triggered_by: z.string().nullish(),
	triggering_user_name: z.string().nullish(),
	note: z.string().nullish(),
	dag_versions: z.array(modelDagVersionResponse2).nullish(),
	bundle_version: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	partition_key: z.string().nullish(),
	partition_date: z.string().nullish(),
	team_name: z.string().nullish(),
});
const modelDAGRunCollectionResponse = z.looseObject({
	dag_runs: z.array(modelDAGRunResponse1).nullish(),
	total_entries: numeric.nullish(),
	total_entries_limit: numeric.nullish(),
	next_cursor: z.string().nullish(),
	previous_cursor: z.string().nullish(),
});
const modelDagBundleResponse1 = z.looseObject({
	name: z.string().nullish(),
	active: z.boolean().nullish(),
	version: z.string().nullish(),
	last_refreshed: z.string().nullish(),
	bundle_url: z.string().nullish(),
	team_name: z.string().nullish(),
	import_error_count: numeric.nullish(),
});
const modelDagBundleCollectionResponse = z.looseObject({
	dag_bundles: z.array(modelDagBundleResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagBundleDetailResponse = z.looseObject({
	name: z.string().nullish(),
	active: z.boolean().nullish(),
	version: z.string().nullish(),
	last_refreshed: z.string().nullish(),
	bundle_url: z.string().nullish(),
	team_name: z.string().nullish(),
	import_error_count: numeric.nullish(),
	dag_count: numeric.nullish(),
});
const modelDagStatsStateResponse2 = z.looseObject({
	state: z.string().nullish(),
	count: numeric.nullish(),
});
const modelDagStatsResponse1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
	stats: z.array(modelDagStatsStateResponse2).nullish(),
});
const modelDagStatsCollectionResponse = z.looseObject({
	dags: z.array(modelDagStatsResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDAGWarningResponse1 = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	timestamp: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const modelDAGWarningCollectionResponse = z.looseObject({
	dag_warnings: z.array(modelDAGWarningResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagTagResponse1 = z.looseObject({
	name: z.string().nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
});
const modelDAGResponse = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
	is_paused: z.boolean().nullish(),
	scheduling_state: z.string().nullish(),
	is_stale: z.boolean().nullish(),
	last_parsed_time: z.string().nullish(),
	last_parse_duration: numeric.nullish(),
	last_expired: z.string().nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	relative_fileloc: z.string().nullish(),
	fileloc: z.string().nullish(),
	timetable_summary: z.string().nullish(),
	timetable_description: z.string().nullish(),
	timetable_partitioned: z.boolean().nullish(),
	timetable_periodic: z.boolean().nullish(),
	tags: z.array(modelDagTagResponse1).nullish(),
	max_active_tasks: numeric.nullish(),
	max_active_runs: numeric.nullish(),
	max_consecutive_failed_dag_runs: numeric.nullish(),
	has_task_concurrency_limits: z.boolean().nullish(),
	has_import_errors: z.boolean().nullish(),
	next_dagrun_logical_date: z.string().nullish(),
	next_dagrun_data_interval_start: z.string().nullish(),
	next_dagrun_data_interval_end: z.string().nullish(),
	next_dagrun_run_after: z.string().nullish(),
	allowed_run_types: z.array(z.string()).nullish(),
	is_backfillable: z.boolean().nullish(),
});
const modelExtraLinkCollectionResponse = z.looseObject({
	extra_links: z.record(z.string(), z.string().nullable()),
	total_entries: numeric.nullish(),
});
const modelJobResponse1 = z.looseObject({
	id: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	state: z.string().nullish(),
	job_type: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	latest_heartbeat: z.string().nullish(),
	executor_class: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	team_names: z.array(z.string()).nullish(),
	bundle_names: z.array(z.string()).nullish(),
	dag_display_name: z.string().nullish(),
});
const modelJobCollectionResponse = z.looseObject({
	jobs: z.array(modelJobResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelPoolResponse = z.looseObject({
	name: z.string().nullish(),
	slots: numeric.nullish(),
	include_deferred: z.boolean().nullish(),
	occupied_slots: numeric.nullish(),
	running_slots: numeric.nullish(),
	queued_slots: numeric.nullish(),
	scheduled_slots: numeric.nullish(),
	open_slots: numeric.nullish(),
	deferred_slots: numeric.nullish(),
	team_name: z.string().nullish(),
});
const modelPoolResponse1 = z.looseObject({
	name: z.string().nullish(),
	slots: numeric.nullish(),
	include_deferred: z.boolean().nullish(),
	occupied_slots: numeric.nullish(),
	running_slots: numeric.nullish(),
	queued_slots: numeric.nullish(),
	scheduled_slots: numeric.nullish(),
	open_slots: numeric.nullish(),
	deferred_slots: numeric.nullish(),
	team_name: z.string().nullish(),
});
const modelPoolCollectionResponse = z.looseObject({
	pools: z.array(modelPoolResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelAssetStateStoreResponse1 = z.looseObject({
	key: z.string(),
	value: z.json(),
	updated_at: z.string().nullish(),
	last_updated_by: z
		.looseObject({
			kind: z.string().nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			map_index: numeric.nullish(),
			task_instance_id: z
				.union([z.string().min(1), z.number().int()])
				.nullish(),
			region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			region_index: numeric.nullish(),
			try_number: numeric.nullish(),
		})
		.nullish(),
});
const modelAssetStateStoreCollectionResponse = z.looseObject({
	asset_state_store: z.array(modelAssetStateStoreResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelAssetStateStoreResponse = z.looseObject({
	key: z.string(),
	value: z.json(),
	updated_at: z.string().nullish(),
	last_updated_by: z
		.looseObject({
			kind: z.string().nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			map_index: numeric.nullish(),
			task_instance_id: z
				.union([z.string().min(1), z.number().int()])
				.nullish(),
			region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			region_index: numeric.nullish(),
			try_number: numeric.nullish(),
		})
		.nullish(),
});
const modelTaskStateStoreResponse1 = z.looseObject({
	key: z.string(),
	value: z.json(),
	updated_at: z.string().nullish(),
	expires_at: z.string().nullish(),
});
const modelTaskStateStoreCollectionResponse = z.looseObject({
	task_state_store: z.array(modelTaskStateStoreResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelTaskStateStoreResponse = z.looseObject({
	key: z.string(),
	value: z.json(),
	updated_at: z.string().nullish(),
	expires_at: z.string().nullish(),
});
const modelTaskInstanceResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	region_index: numeric.nullish(),
	in_loop: z.boolean().nullish(),
	loop_iteration: z
		.looseObject({
			loop_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			iteration: numeric.nullish(),
		})
		.nullish(),
	logical_date: z.string().nullish(),
	run_after: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	try_number: numeric.nullish(),
	max_tries: numeric.nullish(),
	dag_display_name: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	queue: z.string().nullish(),
	priority_weight: numeric.nullish(),
	operator: z.string().nullish(),
	operator_name: z.string().nullish(),
	queued_when: z.string().nullish(),
	scheduled_when: z.string().nullish(),
	pid: numeric.nullish(),
	executor: z.string().nullish(),
	note: z.string().nullish(),
	rendered_map_index: z.string().nullish(),
	trigger: z
		.looseObject({
			id: numeric.nullish(),
			classpath: z.string().nullish(),
			kwargs: z.string().nullish(),
			created_date: z.string().nullish(),
			queue: z.string().nullish(),
			triggerer_id: numeric.nullish(),
		})
		.nullish(),
	triggerer_job: z
		.looseObject({
			id: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			state: z.string().nullish(),
			job_type: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			latest_heartbeat: z.string().nullish(),
			executor_class: z.string().nullish(),
			hostname: z.string().nullish(),
			unixname: z.string().nullish(),
			team_names: z.array(z.string()).nullish(),
			bundle_names: z.array(z.string()).nullish(),
			dag_display_name: z.string().nullish(),
		})
		.nullish(),
	dag_version: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			version_number: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			bundle_name: z.string().nullish(),
			bundle_version: z.string().nullish(),
			created_at: z.string().nullish(),
			dag_display_name: z.string().nullish(),
			bundle_url: z.string().nullish(),
		})
		.nullish(),
	team_name: z.string().nullish(),
	state_reason: z.string().nullish(),
	retry_at: z.string().nullish(),
});
const modelTaskInstanceResponse1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	region_index: numeric.nullish(),
	in_loop: z.boolean().nullish(),
	loop_iteration: z
		.looseObject({
			loop_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			iteration: numeric.nullish(),
		})
		.nullish(),
	logical_date: z.string().nullish(),
	run_after: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	try_number: numeric.nullish(),
	max_tries: numeric.nullish(),
	dag_display_name: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	queue: z.string().nullish(),
	priority_weight: numeric.nullish(),
	operator: z.string().nullish(),
	operator_name: z.string().nullish(),
	queued_when: z.string().nullish(),
	scheduled_when: z.string().nullish(),
	pid: numeric.nullish(),
	executor: z.string().nullish(),
	note: z.string().nullish(),
	rendered_map_index: z.string().nullish(),
	trigger: z
		.looseObject({
			id: numeric.nullish(),
			classpath: z.string().nullish(),
			kwargs: z.string().nullish(),
			created_date: z.string().nullish(),
			queue: z.string().nullish(),
			triggerer_id: numeric.nullish(),
		})
		.nullish(),
	triggerer_job: z
		.looseObject({
			id: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			state: z.string().nullish(),
			job_type: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			latest_heartbeat: z.string().nullish(),
			executor_class: z.string().nullish(),
			hostname: z.string().nullish(),
			unixname: z.string().nullish(),
			team_names: z.array(z.string()).nullish(),
			bundle_names: z.array(z.string()).nullish(),
			dag_display_name: z.string().nullish(),
		})
		.nullish(),
	dag_version: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			version_number: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			bundle_name: z.string().nullish(),
			bundle_version: z.string().nullish(),
			created_at: z.string().nullish(),
			dag_display_name: z.string().nullish(),
			bundle_url: z.string().nullish(),
		})
		.nullish(),
	team_name: z.string().nullish(),
	state_reason: z.string().nullish(),
	retry_at: z.string().nullish(),
});
const modelTaskInstanceCollectionResponse = z.looseObject({
	task_instances: z.array(modelTaskInstanceResponse1).nullish(),
	total_entries: numeric.nullish(),
	total_entries_limit: numeric.nullish(),
	next_cursor: z.string().nullish(),
	previous_cursor: z.string().nullish(),
});
const modelTaskDependencyResponse1 = z.looseObject({
	name: z.string().nullish(),
	reason: z.string().nullish(),
});
const modelTaskDependencyCollectionResponse = z.looseObject({
	dependencies: z.array(modelTaskDependencyResponse1).nullish(),
});
const modelTaskInstanceHistoryResponse1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	region_index: numeric.nullish(),
	loop_iteration: z
		.looseObject({
			loop_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			iteration: numeric.nullish(),
		})
		.nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	try_number: numeric.nullish(),
	max_tries: numeric.nullish(),
	dag_display_name: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	queue: z.string().nullish(),
	priority_weight: numeric.nullish(),
	operator: z.string().nullish(),
	operator_name: z.string().nullish(),
	queued_when: z.string().nullish(),
	scheduled_when: z.string().nullish(),
	pid: numeric.nullish(),
	executor: z.string().nullish(),
	dag_version: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			version_number: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			bundle_name: z.string().nullish(),
			bundle_version: z.string().nullish(),
			created_at: z.string().nullish(),
			dag_display_name: z.string().nullish(),
			bundle_url: z.string().nullish(),
		})
		.nullish(),
	note: z.string().nullish(),
	state_reason: z.string().nullish(),
	retry_at: z.string().nullish(),
});
const modelTaskInstanceHistoryCollectionResponse = z.looseObject({
	task_instances: z.array(modelTaskInstanceHistoryResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelTaskInstanceHistoryResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	region_index: numeric.nullish(),
	loop_iteration: z
		.looseObject({
			loop_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			iteration: numeric.nullish(),
		})
		.nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	try_number: numeric.nullish(),
	max_tries: numeric.nullish(),
	dag_display_name: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	queue: z.string().nullish(),
	priority_weight: numeric.nullish(),
	operator: z.string().nullish(),
	operator_name: z.string().nullish(),
	queued_when: z.string().nullish(),
	scheduled_when: z.string().nullish(),
	pid: numeric.nullish(),
	executor: z.string().nullish(),
	dag_version: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			version_number: numeric.nullish(),
			dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			bundle_name: z.string().nullish(),
			bundle_version: z.string().nullish(),
			created_at: z.string().nullish(),
			dag_display_name: z.string().nullish(),
			bundle_url: z.string().nullish(),
		})
		.nullish(),
	note: z.string().nullish(),
	state_reason: z.string().nullish(),
	retry_at: z.string().nullish(),
});
const modelTaskResponse1 = z.looseObject({
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	owner: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	trigger_rule: z.string().nullish(),
	depends_on_past: z.boolean().nullish(),
	wait_for_downstream: z.boolean().nullish(),
	retries: numeric.nullish(),
	queue: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	execution_timeout: z
		.looseObject({
			__type: z.string().nullish(),
			days: numeric.nullish(),
			seconds: numeric.nullish(),
			microseconds: numeric.nullish(),
		})
		.nullish(),
	retry_delay: z
		.looseObject({
			__type: z.string().nullish(),
			days: numeric.nullish(),
			seconds: numeric.nullish(),
			microseconds: numeric.nullish(),
		})
		.nullish(),
	retry_exponential_backoff: z.union([numeric, z.boolean()]).nullish(),
	priority_weight: numeric.nullish(),
	weight_rule: z.string().nullish(),
	ui_color: z.string().nullish(),
	ui_fgcolor: z.string().nullish(),
	template_fields: z.array(z.string()).nullish(),
	downstream_task_ids: z.array(z.string()).nullish(),
	operator_name: z.string().nullish(),
	is_mapped: z.boolean().nullish(),
	extra_links: z.array(z.string()).nullish(),
});
const modelTaskCollectionResponse = z.looseObject({
	tasks: z.array(modelTaskResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelTaskResponse = z.looseObject({
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	owner: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	trigger_rule: z.string().nullish(),
	depends_on_past: z.boolean().nullish(),
	wait_for_downstream: z.boolean().nullish(),
	retries: numeric.nullish(),
	queue: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	execution_timeout: z
		.looseObject({
			__type: z.string().nullish(),
			days: numeric.nullish(),
			seconds: numeric.nullish(),
			microseconds: numeric.nullish(),
		})
		.nullish(),
	retry_delay: z
		.looseObject({
			__type: z.string().nullish(),
			days: numeric.nullish(),
			seconds: numeric.nullish(),
			microseconds: numeric.nullish(),
		})
		.nullish(),
	retry_exponential_backoff: z.union([numeric, z.boolean()]).nullish(),
	priority_weight: numeric.nullish(),
	weight_rule: z.string().nullish(),
	ui_color: z.string().nullish(),
	ui_fgcolor: z.string().nullish(),
	template_fields: z.array(z.string()).nullish(),
	downstream_task_ids: z.array(z.string()).nullish(),
	operator_name: z.string().nullish(),
	is_mapped: z.boolean().nullish(),
	extra_links: z.array(z.string()).nullish(),
});
const modelDAGTagCollectionResponse = z.looseObject({
	tags: z.array(z.string()).nullish(),
	total_entries: numeric.nullish(),
});
const modelDagVersionDiffSerializerVersions1 = z.looseObject({
	base: numeric.nullish(),
	target: numeric.nullish(),
});
const modelDagVersionDiffChangeResponse1 = z.looseObject({
	path: z.string().nullish(),
	operation: z.string().nullish(),
	category: z.string().nullish(),
	impact: z.string().nullish(),
	occurrence_count: numeric.nullish(),
	before_digest: z.string().nullish(),
	after_digest: z.string().nullish(),
});
const modelDagVersionDiffResponse = z.looseObject({
	diff_schema_version: numeric.nullish(),
	base_version_number: numeric.nullish(),
	target_version_number: numeric.nullish(),
	serializer_versions: modelDagVersionDiffSerializerVersions1.nullish(),
	mode: z.string().nullish(),
	unavailable_reason: z.string().nullish(),
	values_status: z.string().nullish(),
	truncated: z.boolean().nullish(),
	total_changes: numeric.nullish(),
	changes: z.array(modelDagVersionDiffChangeResponse1).nullish(),
});
const modelDagVersionResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	version_number: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	created_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	bundle_url: z.string().nullish(),
});
const modelDAGVersionCollectionResponse = z.looseObject({
	dag_versions: z.array(modelDagVersionResponse1).nullish(),
	total_entries: numeric.nullish(),
});
const modelHITLUser1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
});
const modelHITLDetail = z.looseObject({
	options: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	defaults: z.array(z.string()).nullish(),
	multiple: z.boolean().nullish(),
	assigned_users: z.array(modelHITLUser1).nullish(),
	created_at: z.string().nullish(),
	responded_by_user: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	responded_at: z.string().nullish(),
	chosen_options: z.array(z.string()).nullish(),
	response_received: z.boolean().nullish(),
	task_instance: modelTaskInstanceResponse1.nullish(),
});
const modelHITLDetailHistory = z.looseObject({
	options: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	defaults: z.array(z.string()).nullish(),
	multiple: z.boolean().nullish(),
	assigned_users: z.array(modelHITLUser1).nullish(),
	created_at: z.string().nullish(),
	responded_by_user: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	responded_at: z.string().nullish(),
	chosen_options: z.array(z.string()).nullish(),
	response_received: z.boolean().nullish(),
	task_instance: modelTaskInstanceHistoryResponse1.nullish(),
});
const modelHITLUser2 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
});
const modelTaskInstanceResponse2 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	region_index: numeric.nullish(),
	in_loop: z.boolean().nullish(),
	logical_date: z.string().nullish(),
	run_after: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	state: z.string().nullish(),
	try_number: numeric.nullish(),
	max_tries: numeric.nullish(),
	dag_display_name: z.string().nullish(),
	hostname: z.string().nullish(),
	unixname: z.string().nullish(),
	pool: z.string().nullish(),
	pool_slots: numeric.nullish(),
	queue: z.string().nullish(),
	priority_weight: numeric.nullish(),
	operator: z.string().nullish(),
	operator_name: z.string().nullish(),
	queued_when: z.string().nullish(),
	scheduled_when: z.string().nullish(),
	pid: numeric.nullish(),
	executor: z.string().nullish(),
	note: z.string().nullish(),
	rendered_map_index: z.string().nullish(),
	team_name: z.string().nullish(),
	state_reason: z.string().nullish(),
	retry_at: z.string().nullish(),
});
const modelHITLDetail1 = z.looseObject({
	options: z.array(z.string()).nullish(),
	subject: z.string().nullish(),
	defaults: z.array(z.string()).nullish(),
	multiple: z.boolean().nullish(),
	assigned_users: z.array(modelHITLUser2).nullish(),
	created_at: z.string().nullish(),
	responded_by_user: z
		.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	responded_at: z.string().nullish(),
	chosen_options: z.array(z.string()).nullish(),
	response_received: z.boolean().nullish(),
	task_instance: modelTaskInstanceResponse2.nullish(),
});
const modelHITLDetailCollection = z.looseObject({
	hitl_details: z.array(modelHITLDetail1).nullish(),
	total_entries: numeric.nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestCreateAssetEventsBody = z.looseObject({
	asset_id: z.union([z.string().min(1), z.number().int()]),
	partition_key: z.string().nullable().optional(),
	extra: jsonObject.optional(),
	access_control: jsonObject.nullable().optional(),
});
const responseAssetEventResponse = z.looseObject({
	id: numeric.nullish(),
	asset_id: numeric.nullish(),
	uri: z.string().nullish(),
	name: z.string().nullish(),
	group: z.string().nullish(),
	extra: jsonObject.nullish(),
	source_task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_map_index: numeric.nullish(),
	source_task_instance_id: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	source_region_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	source_region_index: numeric.nullish(),
	created_dagruns: z.array(jsonObject).nullish(),
	timestamp: z.string().nullish(),
	partition_key: z.string().nullish(),
});
const requestMaterializeAssetBody = z.looseObject({
	dag_run_id: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	data_interval_start: z.string().nullable().optional(),
	data_interval_end: z.string().nullable().optional(),
	logical_date: z.string().nullable().optional(),
	run_after: z.string().nullable().optional(),
	conf: jsonObject.nullable().optional(),
	note: z.string().nullable().optional(),
	partition_key: z.string().nullable().optional(),
	bundle_version: z.string().nullable().optional(),
	drain_dag: z.boolean().optional(),
});
const responseDAGRunResponse = z.looseObject({
	dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	logical_date: z.string().nullish(),
	queued_at: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	duration: numeric.nullish(),
	data_interval_start: z.string().nullish(),
	data_interval_end: z.string().nullish(),
	run_after: z.string().nullish(),
	last_scheduling_decision: z.string().nullish(),
	run_type: z.string().nullish(),
	state: z.string().nullish(),
	triggered_by: z.string().nullish(),
	triggering_user_name: z.string().nullish(),
	conf: jsonObject.nullish(),
	note: z.string().nullish(),
	dag_versions: z.array(jsonObject).nullish(),
	bundle_version: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	partition_key: z.string().nullish(),
	partition_date: z.string().nullish(),
	team_name: z.string().nullish(),
});
const requestBackfillPostBody = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]),
	from_date: z.string(),
	to_date: z.string(),
	run_backwards: z.boolean().optional(),
	dag_run_conf: jsonObject.nullable().optional(),
	reprocess_behavior: z.enum(['failed', 'completed', 'none']).optional(),
	max_active_runs: z.number().int().min(1.0).optional(),
	run_on_latest_version: z.boolean().nullable().optional(),
	drain_dag: z.boolean().optional(),
});
const responseBackfillResponse = z.looseObject({
	id: numeric.nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	from_date: z.string().nullish(),
	to_date: z.string().nullish(),
	dag_run_conf: jsonObject.nullish(),
	is_paused: z.boolean().nullish(),
	reprocess_behavior: z.string().nullish(),
	max_active_runs: numeric.nullish(),
	created_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	dag_display_name: z.string().nullish(),
});
const responseDryRunBackfillCollectionResponse = z.looseObject({
	backfills: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const requestConnectionBody = z.looseObject({
	connection_id: z.union([z.string().min(1), z.number().int()]),
	conn_type: z.string(),
	description: z.string().nullable().optional(),
	host: z.string().nullable().optional(),
	login: z.string().nullable().optional(),
	schema: z.string().nullable().optional(),
	port: z.number().int().nullable().optional(),
	password: z.string().nullable().optional(),
	extra: z.string().nullable().optional(),
	team_name: z.string().nullable().optional(),
});
const responseConnectionResponse = z.looseObject({
	connection_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	conn_type: z.string().nullish(),
	description: z.string().nullish(),
	host: z.string().nullish(),
	login: z.string().nullish(),
	schema: z.string().nullish(),
	port: numeric.nullish(),
	extra: z.string().nullish(),
	team_name: z.string().nullish(),
});
const requestBulkBodyConnectionBody = z.looseObject({
	actions: z.array(jsonValue),
});
const responseBulkResponse = z.looseObject({
	create: jsonObject.nullish(),
	update: jsonObject.nullish(),
	delete: jsonObject.nullish(),
});
const requestDAGRunPatchBody = z.looseObject({
	state: z.enum(['queued', 'success', 'failed']).nullable().optional(),
	note: z.string().nullable().optional(),
});
const requestBulkBodyBulkDAGRunBody = z.looseObject({
	actions: z.array(jsonValue),
});
const requestDAGRunClearBody = z.looseObject({
	dry_run: z.boolean().optional(),
	only_failed: z.boolean().optional(),
	only_new: z.boolean().optional(),
	run_on_latest_version: z.boolean().nullable().optional(),
	note: z.string().nullable().optional(),
});
const requestDAGRunsBatchBody = z.looseObject({
	order_by: z.string().nullable().optional(),
	page_offset: z.number().int().min(0.0).optional(),
	page_limit: z.number().int().min(0.0).optional(),
	dag_ids: z.array(z.string()).nullable().optional(),
	states: z
		.array(z.enum(['queued', 'running', 'success', 'failed']))
		.nullable()
		.optional(),
	run_after_gte: z.string().nullable().optional(),
	run_after_gt: z.string().nullable().optional(),
	run_after_lte: z.string().nullable().optional(),
	run_after_lt: z.string().nullable().optional(),
	logical_date_gte: z.string().nullable().optional(),
	logical_date_gt: z.string().nullable().optional(),
	logical_date_lte: z.string().nullable().optional(),
	logical_date_lt: z.string().nullable().optional(),
	start_date_gte: z.string().nullable().optional(),
	start_date_gt: z.string().nullable().optional(),
	start_date_lte: z.string().nullable().optional(),
	start_date_lt: z.string().nullable().optional(),
	end_date_gte: z.string().nullable().optional(),
	end_date_gt: z.string().nullable().optional(),
	end_date_lte: z.string().nullable().optional(),
	end_date_lt: z.string().nullable().optional(),
	duration_gte: z.number().nullable().optional(),
	duration_gt: z.number().nullable().optional(),
	duration_lte: z.number().nullable().optional(),
	duration_lt: z.number().nullable().optional(),
	conf_contains: z.string().nullable().optional(),
});
const responseDAGRunCollectionResponse = z.looseObject({
	dag_runs: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
	total_entries_limit: numeric.nullish(),
	next_cursor: z.string().nullish(),
	previous_cursor: z.string().nullish(),
});
const requestBulkDAGRunClearBody = z.looseObject({
	partition_key: z.string().nullable().optional(),
	partition_date_start: z.string().nullable().optional(),
	partition_date_end: z.string().nullable().optional(),
	dry_run: z.boolean().optional(),
	only_failed: z.boolean().optional(),
	only_new: z.boolean().optional(),
	run_on_latest_version: z.boolean().nullable().optional(),
	note: z.string().nullable().optional(),
	dag_runs: z.array(jsonObject).optional(),
});
const requestClearPartitionsBody = z.looseObject({
	partition_key: z.string().nullable().optional(),
	partition_date_start: z.string().nullable().optional(),
	partition_date_end: z.string().nullable().optional(),
	run_id: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	clear_task_instances: z.boolean().optional(),
	dry_run: z.boolean().optional(),
});
const responseClearPartitionsResponse = z.looseObject({
	dag_runs_cleared: numeric.nullish(),
	task_instances_cleared: numeric.nullish(),
	dry_run: z.boolean().nullish(),
});
const responseDagBundleFileCollectionResponse = z.looseObject({
	dag_bundle_files: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const requestDAGPatchBody = z.looseObject({
	is_paused: z.boolean().nullable().optional(),
	scheduling_state: z
		.enum(['active', 'draining', 'paused'])
		.nullable()
		.optional(),
});
const responseDAGCollectionResponse = z.looseObject({
	dags: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const responseDAGDetailsResponse = z.looseObject({
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_display_name: z.string().nullish(),
	is_paused: z.boolean().nullish(),
	scheduling_state: z.string().nullish(),
	is_stale: z.boolean().nullish(),
	last_parsed_time: z.string().nullish(),
	last_parse_duration: numeric.nullish(),
	last_expired: z.string().nullish(),
	bundle_name: z.string().nullish(),
	bundle_version: z.string().nullish(),
	relative_fileloc: z.string().nullish(),
	fileloc: z.string().nullish(),
	description: z.string().nullish(),
	timetable_summary: z.string().nullish(),
	timetable_description: z.string().nullish(),
	timetable_partitioned: z.boolean().nullish(),
	timetable_periodic: z.boolean().nullish(),
	tags: z.array(jsonObject).nullish(),
	max_active_tasks: numeric.nullish(),
	max_active_runs: numeric.nullish(),
	max_consecutive_failed_dag_runs: numeric.nullish(),
	has_task_concurrency_limits: z.boolean().nullish(),
	has_import_errors: z.boolean().nullish(),
	next_dagrun_logical_date: z.string().nullish(),
	next_dagrun_data_interval_start: z.string().nullish(),
	next_dagrun_data_interval_end: z.string().nullish(),
	next_dagrun_run_after: z.string().nullish(),
	allowed_run_types: z.array(z.string()).nullish(),
	owners: z.array(z.string()).nullish(),
	catchup: z.boolean().nullish(),
	dag_run_timeout: z.string().nullish(),
	asset_expression: jsonValue.nullish(),
	doc_md: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	is_paused_upon_creation: z.boolean().nullish(),
	params: jsonObject.nullish(),
	render_template_as_native_obj: z.boolean().nullish(),
	template_search_path: z.array(z.string()).nullish(),
	timezone: z.string().nullish(),
	last_parsed: z.string().nullish(),
	default_args: jsonObject.nullish(),
	rerun_with_latest_version: z.boolean().nullish(),
	owner_links: jsonObject.nullish(),
	is_favorite: z.boolean().nullish(),
	active_runs_count: numeric.nullish(),
	team_name: z.string().nullish(),
	latest_dag_version: jsonObject.nullish(),
	is_backfillable: z.boolean().nullish(),
	concurrency: numeric.nullish(),
});
const requestBulkBodyBulkDAGBody = z.looseObject({
	actions: z.array(jsonValue),
});
const responseEventLogResponse = z.looseObject({
	event_log_id: numeric.nullish(),
	when: z.string().nullish(),
	task_instance_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	dag_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	task_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	map_index: numeric.nullish(),
	try_number: numeric.nullish(),
	event: z.string().nullish(),
	logical_date: z.string().nullish(),
	owner: z.string().nullish(),
	owner_display_name: z.string().nullish(),
	extra: z.string().nullish(),
	dag_display_name: z.string().nullish(),
	task_display_name: z.string().nullish(),
	team_name: z.string().nullish(),
});
const responseEventLogCollectionResponse = z.looseObject({
	event_logs: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
	total_entries_limit: numeric.nullish(),
	next_cursor: z.string().nullish(),
	previous_cursor: z.string().nullish(),
});
const responseImportErrorResponse = z.looseObject({
	import_error_id: numeric.nullish(),
	timestamp: z.string().nullish(),
	filename: z.string().nullish(),
	source_reference: z.string().nullish(),
	bundle_name: z.string().nullish(),
	stack_trace: z.string().nullish(),
});
const responseImportErrorCollectionResponse = z.looseObject({
	import_errors: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const responsePluginCollectionResponse = z.looseObject({
	plugins: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const responsePluginImportErrorCollectionResponse = z.looseObject({
	import_errors: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const requestPoolPatchBody = z.looseObject({
	pool: z.string().nullable().optional(),
	slots: z.number().int().min(-1.0).nullable().optional(),
	description: z.string().nullable().optional(),
	include_deferred: z.boolean().nullable().optional(),
	team_name: z.string().nullable().optional(),
});
const responsePoolResponse = z.looseObject({
	name: z.string().nullish(),
	slots: numeric.nullish(),
	description: z.string().nullish(),
	include_deferred: z.boolean().nullish(),
	occupied_slots: numeric.nullish(),
	running_slots: numeric.nullish(),
	queued_slots: numeric.nullish(),
	scheduled_slots: numeric.nullish(),
	open_slots: numeric.nullish(),
	deferred_slots: numeric.nullish(),
	team_name: z.string().nullish(),
});
const requestPoolBody = z.looseObject({
	name: z.string(),
	slots: z.number().int().min(-1.0),
	description: z.string().nullable().optional(),
	include_deferred: z.boolean().optional(),
	team_name: z.string().nullable().optional(),
});
const requestBulkBodyPoolBody = z.looseObject({ actions: z.array(jsonValue) });
const responseProviderCollectionResponse = z.looseObject({
	providers: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});
const requestAssetStateStoreBody = z.looseObject({ value: jsonValue });
const requestTaskStateStoreBody = z.looseObject({
	value: jsonValue,
	expires_at: jsonValue.nullable().optional(),
});
const requestTaskStateStorePatchBody = z.looseObject({ value: jsonValue });
const requestPatchTaskInstanceBody = z.looseObject({
	new_state: z
		.enum([
			'removed',
			'scheduled',
			'queued',
			'running',
			'success',
			'restarting',
			'failed',
			'up_for_retry',
			'up_for_reschedule',
			'upstream_failed',
			'skipped',
			'deferred',
			'awaiting_input',
		])
		.nullable()
		.optional(),
	region_id: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	region_index: z.number().int().nullable().optional(),
	note: z.string().nullable().optional(),
	include_upstream: z.boolean().optional(),
	include_downstream: z.boolean().optional(),
	include_future: z.boolean().optional(),
	include_past: z.boolean().optional(),
});
const responseTaskInstanceCollectionResponse = z.looseObject({
	task_instances: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
	total_entries_limit: numeric.nullish(),
	next_cursor: z.string().nullish(),
	previous_cursor: z.string().nullish(),
});
const requestBulkBodyBulkTaskInstanceBody = z.looseObject({
	actions: z.array(jsonValue),
});
const requestTaskInstancesBatchBody = z.looseObject({
	dag_ids: z.array(z.string()).nullable().optional(),
	dag_run_ids: z.array(z.string()).nullable().optional(),
	task_ids: z.array(z.string()).nullable().optional(),
	state: z
		.array(
			z.enum([
				'removed',
				'scheduled',
				'queued',
				'running',
				'success',
				'restarting',
				'failed',
				'up_for_retry',
				'up_for_reschedule',
				'upstream_failed',
				'skipped',
				'deferred',
				'awaiting_input',
			]),
		)
		.nullable()
		.optional(),
	run_after_gte: z.string().nullable().optional(),
	run_after_gt: z.string().nullable().optional(),
	run_after_lte: z.string().nullable().optional(),
	run_after_lt: z.string().nullable().optional(),
	logical_date_gte: z.string().nullable().optional(),
	logical_date_gt: z.string().nullable().optional(),
	logical_date_lte: z.string().nullable().optional(),
	logical_date_lt: z.string().nullable().optional(),
	start_date_gte: z.string().nullable().optional(),
	start_date_gt: z.string().nullable().optional(),
	start_date_lte: z.string().nullable().optional(),
	start_date_lt: z.string().nullable().optional(),
	end_date_gte: z.string().nullable().optional(),
	end_date_gt: z.string().nullable().optional(),
	end_date_lte: z.string().nullable().optional(),
	end_date_lt: z.string().nullable().optional(),
	duration_gte: z.number().nullable().optional(),
	duration_gt: z.number().nullable().optional(),
	duration_lte: z.number().nullable().optional(),
	duration_lt: z.number().nullable().optional(),
	pool: z.array(z.string()).nullable().optional(),
	queue: z.array(z.string()).nullable().optional(),
	executor: z.array(z.string()).nullable().optional(),
	page_offset: z.number().int().min(0.0).optional(),
	page_limit: z.number().int().min(0.0).optional(),
	order_by: z.string().nullable().optional(),
});
const requestClearTaskInstancesBody = z.looseObject({
	dry_run: z.boolean().optional(),
	start_date: z.string().nullable().optional(),
	end_date: z.string().nullable().optional(),
	only_failed: z.boolean().optional(),
	only_running: z.boolean().optional(),
	reset_dag_runs: z.boolean().optional(),
	task_ids: z.array(jsonValue).nullable().optional(),
	task_group_id: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	task_instance_ids: z.array(z.string()).nullable().optional(),
	whole_expansion_ids: z.array(z.string()).optional(),
	include_later_loop_iterations: z.boolean().optional(),
	dag_run_id: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	include_upstream: z.boolean().optional(),
	include_downstream: z.boolean().optional(),
	include_future: z.boolean().optional(),
	include_past: z.boolean().optional(),
	run_on_latest_version: z.boolean().nullable().optional(),
	prevent_running_task: z.boolean().optional(),
	keep_task_state: z.boolean().optional(),
	note: z.string().nullable().optional(),
});
const requestVariableBody = z.looseObject({
	key: z.string(),
	value: jsonValue,
	description: z.string().nullable().optional(),
	team_name: z.string().nullable().optional(),
});
const responseVariableResponse = z.looseObject({
	key: z.string().nullish(),
	value: z.string().nullish(),
	description: z.string().nullish(),
	is_encrypted: z.boolean().nullish(),
	team_name: z.string().nullish(),
});
const requestBulkBodyVariableBody = z.looseObject({
	actions: z.array(jsonValue),
});
const responseTaskInstancesLogResponse = z.looseObject({
	content: jsonValue.nullish(),
});
const responseExternalLogUrlResponse = z.looseObject({
	url: z.string().nullish(),
});
const requestUpdateHITLDetailPayload = z.looseObject({
	chosen_options: z.array(z.string()),
	params_input: jsonObject.optional(),
	request_created_at: z.string().nullable().optional(),
});
const responseHITLDetailResponse = z.looseObject({
	responded_by: jsonObject.nullish(),
	responded_at: z.string().nullish(),
	chosen_options: z.array(z.string()).nullish(),
	params_input: jsonObject.nullish(),
});
const responseHealthInfoResponse = z.looseObject({
	metadatabase: jsonObject.nullish(),
	scheduler: jsonObject.nullish(),
	triggerer: jsonObject.nullish(),
	dag_processor: jsonObject.nullish(),
});
const responseVersionInfo = z.looseObject({
	version: z.string().nullish(),
	git_version: z.string().nullish(),
});

const responseConnectionCollectionResponse = z.looseObject({
	connections: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});

const responseVariableCollectionResponse = z.looseObject({
	variables: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});

const responseXComCollectionResponse = z.looseObject({
	xcom_entries: z.array(jsonObject).nullish(),
	total_entries: numeric.nullish(),
});

export const airflowEndpointInputSchemas = {
	'dags.list': z.strictObject({
		is_scheduled: z.boolean().optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		tags: z.union([z.string(), z.array(z.string())]).optional(),
		tags_match_mode: z.enum(['any', 'all']).optional(),
		owners: z.union([z.string(), z.array(z.string())]).optional(),
		dag_id_pattern: z.string().min(1).optional(),
		dag_id_prefix_pattern: z.string().min(1).optional(),
		dag_display_name_pattern: z.string().min(1).optional(),
		dag_display_name_prefix_pattern: z.string().min(1).optional(),
		exclude_stale: z.boolean().optional(),
		paused: z.boolean().optional(),
		has_import_errors: z.boolean().optional(),
		last_dag_run_state: z
			.enum(['queued', 'running', 'success', 'failed'])
			.optional(),
		bundle_name: z.string().min(1).optional(),
		bundle_version: z.string().min(1).optional(),
		has_asset_schedule: z.boolean().optional(),
		asset_dependency: z.string().min(1).optional(),
		dag_run_start_date_gte: z.string().min(1).optional(),
		dag_run_start_date_gt: z.string().min(1).optional(),
		dag_run_start_date_lte: z.string().min(1).optional(),
		dag_run_start_date_lt: z.string().min(1).optional(),
		dag_run_end_date_gte: z.string().min(1).optional(),
		dag_run_end_date_gt: z.string().min(1).optional(),
		dag_run_end_date_lte: z.string().min(1).optional(),
		dag_run_end_date_lt: z.string().min(1).optional(),
		dag_run_state: z.union([z.string(), z.array(z.string())]).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		is_favorite: z.boolean().optional(),
		timetable_type: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'assets.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		name_pattern: z.string().min(1).optional(),
		name_prefix_pattern: z.string().min(1).optional(),
		uri: z.union([z.string(), z.array(z.string())]).optional(),
		uri_pattern: z.string().min(1).optional(),
		uri_prefix_pattern: z.string().min(1).optional(),
		dag_ids: z.union([z.string(), z.array(z.string())]).optional(),
		only_active: z.boolean().optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'assets.getAliases': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		name_pattern: z.string().min(1).optional(),
		name_prefix_pattern: z.string().min(1).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'assets.getEvents': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		asset_id: z.union([z.string().min(1), z.number().int()]).optional(),
		source_dag_id: z.union([z.string().min(1), z.number().int()]).optional(),
		source_task_id: z.union([z.string().min(1), z.number().int()]).optional(),
		source_task_instance_id: z
			.union([z.string().min(1), z.number().int()])
			.optional(),
		source_run_id: z.union([z.string().min(1), z.number().int()]).optional(),
		source_map_index: z.number().int().optional(),
		partition_key: z.string().min(1).optional(),
		partition_key_regexp_pattern: z.string().min(1).optional(),
		name_pattern: z.string().min(1).optional(),
		name_prefix_pattern: z.string().min(1).optional(),
		extra: z.union([z.string(), z.array(z.string())]).optional(),
		timestamp_gte: z.string().min(1).optional(),
		timestamp_gt: z.string().min(1).optional(),
		timestamp_lte: z.string().min(1).optional(),
		timestamp_lt: z.string().min(1).optional(),
	}),
	'assets.getQueuedEvents': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().min(1).optional(),
	}),
	'assets.get': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.getAssetQueuedEvents': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().min(1).optional(),
	}),
	'dags.getAssetQueuedEvent': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		asset_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().min(1).optional(),
	}),
	'backfills.list': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'backfills.get': z.strictObject({
		backfill_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'backfills.listDagRuns': z.strictObject({
		backfill_id: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dags.getRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.getRuns': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		partition_date_gte: z.string().min(1).optional(),
		partition_date_lte: z.string().min(1).optional(),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		run_after_gte: z.string().min(1).optional(),
		run_after_gt: z.string().min(1).optional(),
		run_after_lte: z.string().min(1).optional(),
		run_after_lt: z.string().min(1).optional(),
		logical_date_gte: z.string().min(1).optional(),
		logical_date_gt: z.string().min(1).optional(),
		logical_date_lte: z.string().min(1).optional(),
		logical_date_lt: z.string().min(1).optional(),
		start_date_gte: z.string().min(1).optional(),
		start_date_gt: z.string().min(1).optional(),
		start_date_lte: z.string().min(1).optional(),
		start_date_lt: z.string().min(1).optional(),
		end_date_gte: z.string().min(1).optional(),
		end_date_gt: z.string().min(1).optional(),
		end_date_lte: z.string().min(1).optional(),
		end_date_lt: z.string().min(1).optional(),
		duration_gte: z.number().optional(),
		duration_gt: z.number().optional(),
		duration_lte: z.number().optional(),
		duration_lt: z.number().optional(),
		updated_at_gte: z.string().min(1).optional(),
		updated_at_gt: z.string().min(1).optional(),
		updated_at_lte: z.string().min(1).optional(),
		updated_at_lt: z.string().min(1).optional(),
		conf_contains: z.string().min(1).optional(),
		run_type: z.union([z.string(), z.array(z.string())]).optional(),
		state: z.union([z.string(), z.array(z.string())]).optional(),
		dag_version: z.union([z.string(), z.array(z.string())]).optional(),
		bundle_version: z.string().min(1).optional(),
		teams: z.union([z.string(), z.array(z.string())]).optional(),
		tags: z.union([z.string(), z.array(z.string())]).optional(),
		tags_match_mode: z.enum(['any', 'all']).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		run_id_pattern: z.string().min(1).optional(),
		run_id_prefix_pattern: z.string().min(1).optional(),
		triggering_user_name_pattern: z.string().min(1).optional(),
		triggering_user_name_prefix_pattern: z.string().min(1).optional(),
		dag_id_pattern: z.string().min(1).optional(),
		dag_id_prefix_pattern: z.string().min(1).optional(),
		partition_key_pattern: z.string().min(1).optional(),
		partition_key_prefix_pattern: z.string().min(1).optional(),
		consuming_asset_pattern: z.string().min(1).optional(),
	}),
	'dags.getUpstreamAssetEvents': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dagBundles.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dagBundles.get': z.strictObject({ bundle_name: z.string().min(1) }),
	'dagStats.list': z.strictObject({
		dag_ids: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dagWarnings.list': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]).optional(),
		warning_type: z.string().min(1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dags.get': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.getExtraLinks': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		try_number: z.number().int().optional(),
	}),
	'jobs.list': z.strictObject({
		start_date_gte: z.string().min(1).optional(),
		start_date_gt: z.string().min(1).optional(),
		start_date_lte: z.string().min(1).optional(),
		start_date_lt: z.string().min(1).optional(),
		end_date_gte: z.string().min(1).optional(),
		end_date_gt: z.string().min(1).optional(),
		end_date_lte: z.string().min(1).optional(),
		end_date_lt: z.string().min(1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		job_state: z.string().min(1).optional(),
		dag_id: z.union([z.string().min(1), z.number().int()]).optional(),
		job_type: z.string().min(1).optional(),
		hostname: z.string().min(1).optional(),
		executor_class: z.string().min(1).optional(),
		teams: z.union([z.string(), z.array(z.string())]).optional(),
		is_alive: z.boolean().optional(),
	}),
	'pools.get': z.strictObject({ pool_name: z.string().min(1) }),
	'pools.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		pool_name_pattern: z.string().min(1).optional(),
		pool_name_prefix_pattern: z.string().min(1).optional(),
	}),
	'assets.listStateStore': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'assets.getStateStore': z.strictObject({
		key: z.string().min(1),
		asset_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.listTaskStateStore': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'dags.getTaskStateStore': z.strictObject({
		key: z.string().min(1),
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getTaskInstance': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getMappedTaskInstances': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		run_after_gte: z.string().min(1).optional(),
		run_after_gt: z.string().min(1).optional(),
		run_after_lte: z.string().min(1).optional(),
		run_after_lt: z.string().min(1).optional(),
		logical_date_gte: z.string().min(1).optional(),
		logical_date_gt: z.string().min(1).optional(),
		logical_date_lte: z.string().min(1).optional(),
		logical_date_lt: z.string().min(1).optional(),
		start_date_gte: z.string().min(1).optional(),
		start_date_gt: z.string().min(1).optional(),
		start_date_lte: z.string().min(1).optional(),
		start_date_lt: z.string().min(1).optional(),
		end_date_gte: z.string().min(1).optional(),
		end_date_gt: z.string().min(1).optional(),
		end_date_lte: z.string().min(1).optional(),
		end_date_lt: z.string().min(1).optional(),
		updated_at_gte: z.string().min(1).optional(),
		updated_at_gt: z.string().min(1).optional(),
		updated_at_lte: z.string().min(1).optional(),
		updated_at_lt: z.string().min(1).optional(),
		duration_gte: z.number().optional(),
		duration_gt: z.number().optional(),
		duration_lte: z.number().optional(),
		duration_lt: z.number().optional(),
		state: z.union([z.string(), z.array(z.string())]).optional(),
		pool: z.union([z.string(), z.array(z.string())]).optional(),
		pool_name_pattern: z.string().min(1).optional(),
		pool_name_prefix_pattern: z.string().min(1).optional(),
		queue: z.union([z.string(), z.array(z.string())]).optional(),
		queue_name_pattern: z.string().min(1).optional(),
		queue_name_prefix_pattern: z.string().min(1).optional(),
		executor: z.union([z.string(), z.array(z.string())]).optional(),
		version_number: z.union([z.string(), z.array(z.string())]).optional(),
		try_number: z.union([z.string(), z.array(z.string())]).optional(),
		operator: z.union([z.string(), z.array(z.string())]).optional(),
		operator_name_pattern: z.string().min(1).optional(),
		operator_name_prefix_pattern: z.string().min(1).optional(),
		map_index: z.union([z.string(), z.array(z.string())]).optional(),
		rendered_map_index_pattern: z.string().min(1).optional(),
		rendered_map_index_prefix_pattern: z.string().min(1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dags.getTaskInstanceDependenciesByMapIndex': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getTaskInstanceDependencies': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getTaskInstanceTries': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getMappedTaskInstanceTries': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getMappedTaskInstance': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getTaskInstances': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		loop_id: z.union([z.string().min(1), z.number().int()]).optional(),
		iteration: z.number().int().min(1).optional(),
		cursor: z.string().min(1).optional(),
		task_id: z.union([z.string().min(1), z.number().int()]).optional(),
		run_after_gte: z.string().min(1).optional(),
		run_after_gt: z.string().min(1).optional(),
		run_after_lte: z.string().min(1).optional(),
		run_after_lt: z.string().min(1).optional(),
		logical_date_gte: z.string().min(1).optional(),
		logical_date_gt: z.string().min(1).optional(),
		logical_date_lte: z.string().min(1).optional(),
		logical_date_lt: z.string().min(1).optional(),
		start_date_gte: z.string().min(1).optional(),
		start_date_gt: z.string().min(1).optional(),
		start_date_lte: z.string().min(1).optional(),
		start_date_lt: z.string().min(1).optional(),
		end_date_gte: z.string().min(1).optional(),
		end_date_gt: z.string().min(1).optional(),
		end_date_lte: z.string().min(1).optional(),
		end_date_lt: z.string().min(1).optional(),
		updated_at_gte: z.string().min(1).optional(),
		updated_at_gt: z.string().min(1).optional(),
		updated_at_lte: z.string().min(1).optional(),
		updated_at_lt: z.string().min(1).optional(),
		duration_gte: z.number().optional(),
		duration_gt: z.number().optional(),
		duration_lte: z.number().optional(),
		duration_lt: z.number().optional(),
		task_display_name_pattern: z.string().min(1).optional(),
		task_display_name_prefix_pattern: z.string().min(1).optional(),
		task_group_id: z.union([z.string().min(1), z.number().int()]).optional(),
		dag_id_pattern: z.string().min(1).optional(),
		dag_id_prefix_pattern: z.string().min(1).optional(),
		run_id_pattern: z.string().min(1).optional(),
		run_id_prefix_pattern: z.string().min(1).optional(),
		state: z.union([z.string(), z.array(z.string())]).optional(),
		pool: z.union([z.string(), z.array(z.string())]).optional(),
		pool_name_pattern: z.string().min(1).optional(),
		pool_name_prefix_pattern: z.string().min(1).optional(),
		queue: z.union([z.string(), z.array(z.string())]).optional(),
		queue_name_pattern: z.string().min(1).optional(),
		queue_name_prefix_pattern: z.string().min(1).optional(),
		executor: z.union([z.string(), z.array(z.string())]).optional(),
		version_number: z.union([z.string(), z.array(z.string())]).optional(),
		teams: z.union([z.string(), z.array(z.string())]).optional(),
		try_number: z.union([z.string(), z.array(z.string())]).optional(),
		operator: z.union([z.string(), z.array(z.string())]).optional(),
		operator_name_pattern: z.string().min(1).optional(),
		operator_name_prefix_pattern: z.string().min(1).optional(),
		map_index: z.union([z.string(), z.array(z.string())]).optional(),
		rendered_map_index_pattern: z.string().min(1).optional(),
		rendered_map_index_prefix_pattern: z.string().min(1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dags.getTaskInstanceTryDetails': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		task_try_number: z.number().int(),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getMappedTaskInstanceTryDetails': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		task_try_number: z.number().int(),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getTasks': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		order_by: z.string().min(1).optional(),
	}),
	'dags.getTask': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		version_number: z.number().int().optional(),
	}),
	'dagTags.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		tag_name_pattern: z.string().min(1).optional(),
		tag_name_prefix_pattern: z.string().min(1).optional(),
	}),
	'dags.getVersionDiff': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		base_version_number: z.number().int(),
		target_version_number: z.number().int(),
		max_changes: z.number().int().max(5000).optional(),
	}),
	'dags.getVersion': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		version_number: z.number().int(),
	}),
	'dags.getVersions': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		version_number: z.number().int().optional(),
		bundle_name: z.string().min(1).optional(),
		bundle_version: z.string().min(1).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dags.getHitlDetail': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
	}),
	'dags.getHitlDetailTryDetail': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		try_number: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
	}),
	'dags.getHitlDetails': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.union([z.string(), z.array(z.string())]).optional(),
		dag_id_pattern: z.string().min(1).optional(),
		dag_id_prefix_pattern: z.string().min(1).optional(),
		task_id: z.union([z.string().min(1), z.number().int()]).optional(),
		task_id_pattern: z.string().min(1).optional(),
		task_id_prefix_pattern: z.string().min(1).optional(),
		map_index: z.number().int().optional(),
		state: z.union([z.string(), z.array(z.string())]).optional(),
		teams: z.union([z.string(), z.array(z.string())]).optional(),
		response_received: z.boolean().optional(),
		responded_by_user_id: z.union([z.string(), z.array(z.string())]).optional(),
		responded_by_user_name: z
			.union([z.string(), z.array(z.string())])
			.optional(),
		subject_search: z.string().min(1).optional(),
		body_search: z.string().min(1).optional(),
		created_at_gte: z.string().min(1).optional(),
		created_at_gt: z.string().min(1).optional(),
		created_at_lte: z.string().min(1).optional(),
		created_at_lt: z.string().min(1).optional(),
	}),
	'runs.trigger': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: z.strictObject({
			logical_date: z.string().nullable(),
			dag_run_id: z.union([z.string().min(1), z.number().int()]).nullish(),
			conf: z.record(z.string(), z.json()).nullish(),
			note: z.string().nullish(),
			run_after: z.string().nullish(),
			data_interval_start: z.string().nullish(),
			data_interval_end: z.string().nullish(),
			partition_key: z.string().nullish(),
			bundle_version: z.string().nullish(),
			drain_dag: z.boolean().optional(),
		}),
	}),
	'dags.setPaused': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: z.strictObject({ is_paused: z.boolean() }),
	}),
	'assets.getAlias': z.strictObject({
		asset_alias_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'assets.createEvent': z.strictObject({ body: requestCreateAssetEventsBody }),
	'assets.materializeAsset': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
		body: requestMaterializeAssetBody,
	}),
	'assets.deleteQueuedEvents': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().optional(),
	}),
	'dags.deleteAssetQueuedEvents': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().optional(),
	}),
	'dags.deleteAssetQueuedEvent': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		asset_id: z.union([z.string().min(1), z.number().int()]),
		before: z.string().optional(),
	}),
	'backfills.create': z.strictObject({ body: requestBackfillPostBody }),
	'backfills.pauseBackfill': z.strictObject({
		backfill_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'backfills.unpauseBackfill': z.strictObject({
		backfill_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'backfills.cancel': z.strictObject({
		backfill_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'backfills.createDryRun': z.strictObject({ body: requestBackfillPostBody }),
	'connections.delete': z.strictObject({
		connection_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'connections.update': z.strictObject({
		connection_id: z.union([z.string().min(1), z.number().int()]),
		update_mask: z.array(z.string()).optional(),
		body: requestConnectionBody,
	}),
	'connections.create': z.strictObject({ body: requestConnectionBody }),
	'connections.bulk': z.strictObject({ body: requestBulkBodyConnectionBody }),
	'connections.createDefaultConnections': z.strictObject({}),
	'dags.deleteRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.patchRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		update_mask: z.array(z.string()).optional(),
		body: requestDAGRunPatchBody,
	}),
	'dags.bulkRuns': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: requestBulkBodyBulkDAGRunBody,
	}),
	'dags.clearDagRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		body: requestDAGRunClearBody.extend({ dry_run: z.boolean() }),
	}),
	'dags.listRunsBatch': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: requestDAGRunsBatchBody,
	}),
	'dags.clearDagRuns': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: requestBulkDAGRunClearBody.extend({ dry_run: z.boolean() }),
	}),
	'dags.clearDagRunPartitions': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: requestClearPartitionsBody,
	}),
	'dagBundles.getFiles': z.strictObject({
		bundle_name: z.string().min(1),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'dags.update': z.strictObject({
		update_mask: z.array(z.string()).optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		tags: z.array(z.string()).optional(),
		tags_match_mode: z.enum(['any', 'all']).optional(),
		owners: z.array(z.string()).optional(),
		dag_id_pattern: z.string().optional(),
		dag_id_prefix_pattern: z.string().optional(),
		exclude_stale: z.boolean().optional(),
		paused: z.boolean().optional(),
		body: requestDAGPatchBody,
	}),
	'dags.delete': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.getDetails': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.bulk': z.strictObject({ body: requestBulkBodyBulkDAGBody }),
	'dags.favoriteDag': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.unfavoriteDag': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'eventLogs.get': z.strictObject({
		event_log_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'eventLogs.list': z.strictObject({
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		cursor: z.string().optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.array(z.string()).optional(),
		dag_id: z.union([z.string().min(1), z.number().int()]).optional(),
		task_id: z.union([z.string().min(1), z.number().int()]).optional(),
		task_instance_id: z.union([z.string().min(1), z.number().int()]).optional(),
		run_id: z.union([z.string().min(1), z.number().int()]).optional(),
		map_index: z.number().int().optional(),
		try_number: z.number().int().optional(),
		owner: z.string().optional(),
		event: z.string().optional(),
		excluded_events: z.array(z.string()).optional(),
		included_events: z.array(z.string()).optional(),
		before: z.string().optional(),
		after: z.string().optional(),
		dag_id_pattern: z.string().optional(),
		task_id_pattern: z.string().optional(),
		run_id_pattern: z.string().optional(),
		owner_pattern: z.string().optional(),
		owner_display_name_pattern: z.string().optional(),
		event_pattern: z.string().optional(),
		dag_id_prefix_pattern: z.string().optional(),
		task_id_prefix_pattern: z.string().optional(),
		run_id_prefix_pattern: z.string().optional(),
		owner_prefix_pattern: z.string().optional(),
		owner_display_name_prefix_pattern: z.string().optional(),
		event_prefix_pattern: z.string().optional(),
		teams: z.array(z.string()).optional(),
	}),
	'importErrors.get': z.strictObject({
		import_error_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'importErrors.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.array(z.string()).optional(),
		filename_pattern: z.string().optional(),
		filename_prefix_pattern: z.string().optional(),
		filename: z.string().optional(),
		bundle_name: z.string().optional(),
	}),
	'plugins.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'plugins.importErrors': z.strictObject({}),
	'pools.delete': z.strictObject({ pool_name: z.string().min(1) }),
	'pools.update': z.strictObject({
		pool_name: z.string().min(1),
		update_mask: z.array(z.string()).optional(),
		body: requestPoolPatchBody,
	}),
	'pools.create': z.strictObject({ body: requestPoolBody }),
	'pools.bulk': z.strictObject({ body: requestBulkBodyPoolBody }),
	'providers.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'assets.clearAssetStateStore': z.strictObject({
		asset_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'assets.setStateStore': z.strictObject({
		key: z.string().min(1),
		asset_id: z.union([z.string().min(1), z.number().int()]),
		body: requestAssetStateStoreBody,
	}),
	'assets.deleteStateStore': z.strictObject({
		key: z.string().min(1),
		asset_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dags.clearTaskStateStore': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().min(-1).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		all_map_indices: z.boolean().optional(),
	}),
	'dags.patchTaskStateStore': z.strictObject({
		key: z.string().min(1),
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		body: requestTaskStateStorePatchBody,
	}),
	'dags.deleteTaskStateStore': z.strictObject({
		key: z.string().min(1),
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.patchTaskInstance': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		update_mask: z.array(z.string()).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'dags.deleteTaskInstance': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.patchTaskInstanceByMapIndex': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		update_mask: z.array(z.string()).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'dags.bulkTaskInstances': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		body: requestBulkBodyBulkTaskInstanceBody,
	}),
	'dags.listTaskInstancesBatch': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		body: requestTaskInstancesBatchBody,
	}),
	'dags.clearTaskInstances': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		body: requestClearTaskInstancesBody.extend({ dry_run: z.boolean() }),
	}),
	'dags.patchTaskGroupInstances': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		group_id: z.union([z.string().min(1), z.number().int()]),
		update_mask: z.array(z.string()).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'dags.patchTaskGroupInstancesDryRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		group_id: z.union([z.string().min(1), z.number().int()]),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'dags.patchTaskInstanceDryRunByMapIndex': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		update_mask: z.array(z.string()).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'dags.patchTaskInstanceDryRun': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int().optional(),
		update_mask: z.array(z.string()).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestPatchTaskInstanceBody,
	}),
	'variables.delete': z.strictObject({ variable_key: z.string().min(1) }),
	'variables.update': z.strictObject({
		variable_key: z.string().min(1),
		update_mask: z.array(z.string()).optional(),
		body: requestVariableBody,
	}),
	'variables.create': z.strictObject({ body: requestVariableBody }),
	'variables.bulk': z.strictObject({ body: requestBulkBodyVariableBody }),
	'dags.getLog': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		try_number: z.number().int().min(0),
		full_content: z.boolean().optional(),
		token: z.string().optional(),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.getExternalLogUrl': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		try_number: z.number().int(),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
	}),
	'dags.reparse': z.strictObject({ file_token: z.string().min(1) }),
	'dags.updateHitlDetail': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		map_index: z.number().int(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().optional(),
		body: requestUpdateHITLDetailPayload,
	}),
	'monitor.getHealth': z.strictObject({}),
	'version.list': z.strictObject({}),
	'tasks.downloadLog': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		try_number: z.number().int().nonnegative(),
		map_index: z.number().int().optional(),
		full_content: z.boolean().optional(),
		token: z.string().optional(),
	}),
	'connections.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.array(z.string()).optional(),
		connection_id_pattern: z.string().optional(),
		connection_id_prefix_pattern: z.string().optional(),
	}),
	'connections.get': z.strictObject({
		connection_id: z.union([z.string().min(1), z.number().int()]),
	}),
	'variables.list': z.strictObject({
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		order_by: z.array(z.string()).optional(),
		variable_key_pattern: z.string().optional(),
		variable_key_prefix_pattern: z.string().optional(),
	}),
	'variables.get': z.strictObject({ variable_key: z.string().min(1) }),
	'xcom.list': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		xcom_key: z.string().optional(),
		map_index: z.number().int().min(-1).optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		exclude_internal_keys: z.boolean().optional(),
		limit: z.number().int().min(0).optional(),
		offset: z.number().int().min(0).optional(),
		xcom_key_pattern: z.string().optional(),
		xcom_key_prefix_pattern: z.string().optional(),
		dag_display_name_pattern: z.string().optional(),
		dag_display_name_prefix_pattern: z.string().optional(),
		run_id_pattern: z.string().optional(),
		run_id_prefix_pattern: z.string().optional(),
		task_id_pattern: z.string().optional(),
		task_id_prefix_pattern: z.string().optional(),
		map_index_filter: z.number().int().optional(),
		logical_date_gte: z.string().optional(),
		logical_date_gt: z.string().optional(),
		logical_date_lte: z.string().optional(),
		logical_date_lt: z.string().optional(),
		run_after_gte: z.string().optional(),
		run_after_gt: z.string().optional(),
		run_after_lte: z.string().optional(),
		run_after_lt: z.string().optional(),
		teams: z.array(z.string()).optional(),
		order_by: z.array(z.string()).optional(),
	}),
	'xcom.get': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		task_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		xcom_key: z.string().min(1),
		map_index: z.number().int().optional(),
		region_id: z.union([z.string().min(1), z.number().int()]).optional(),
		region_index: z.number().int().min(-1).optional(),
		deserialize: z.boolean().optional(),
		stringify: z.boolean().optional(),
	}),
	'dags.updateRunNote': z.strictObject({
		dag_id: z.union([z.string().min(1), z.number().int()]),
		dag_run_id: z.union([z.string().min(1), z.number().int()]),
		body: z.strictObject({ note: z.string().max(1000).nullable() }),
	}),
};
export const airflowEndpointOutputSchemas = {
	'dags.list': modelDAGCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'dags') != null,
			'Missing dags list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dags'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'assets.list': modelAssetCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['assets'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'assets.getAliases': modelAssetAliasCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['asset_aliases'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'assets.getEvents': modelAssetEventCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['asset_events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'assets.getQueuedEvents': modelQueuedEventCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['queued_events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'assets.get': modelAssetResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				[
					'aliases',
					'consuming_tasks',
					'producing_tasks',
					'scheduled_dags',
					'watchers',
				].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getAssetQueuedEvents': modelQueuedEventCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['queued_events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getAssetQueuedEvent': modelQueuedEventResponse,
	'backfills.list': modelBackfillCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['backfills'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'backfills.get': modelBackfillResponse,
	'backfills.listDagRuns': modelBackfillDagRunCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['backfill_dag_runs'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getRun': modelDAGRunResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['dag_versions'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getRuns': modelDAGRunCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['dag_runs'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getUpstreamAssetEvents': modelAssetEventCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['asset_events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dagBundles.list': modelDagBundleCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dag_bundles'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dagBundles.get': modelDagBundleDetailResponse,
	'dagStats.list': modelDagStatsCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'dags') != null,
			'Missing dags list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dags'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dagWarnings.list': modelDAGWarningCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dag_warnings'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.get': modelDAGResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['owners', 'tags'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.getExtraLinks': modelExtraLinkCollectionResponse,
	'jobs.list': modelJobCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'jobs') != null,
			'Missing jobs list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['jobs'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'pools.get': modelPoolResponse,
	'pools.list': modelPoolCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['pools'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'assets.listStateStore': modelAssetStateStoreCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['asset_state_store'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'assets.getStateStore': modelAssetStateStoreResponse,
	'dags.listTaskStateStore': modelTaskStateStoreCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['task_state_store'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getTaskStateStore': modelTaskStateStoreResponse,
	'dags.getTaskInstance': modelTaskInstanceResponse,
	'dags.getMappedTaskInstances': modelTaskInstanceCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['task_instances'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.getTaskInstanceDependenciesByMapIndex':
		modelTaskDependencyCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dependencies'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getTaskInstanceDependencies':
		modelTaskDependencyCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['dependencies'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getTaskInstanceTries':
		modelTaskInstanceHistoryCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['task_instances'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getMappedTaskInstanceTries':
		modelTaskInstanceHistoryCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['task_instances'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.getMappedTaskInstance': modelTaskInstanceResponse,
	'dags.getTaskInstances': modelTaskInstanceCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['task_instances'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.getTaskInstanceTryDetails': modelTaskInstanceHistoryResponse,
	'dags.getMappedTaskInstanceTryDetails': modelTaskInstanceHistoryResponse,
	'dags.getTasks': modelTaskCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['tasks'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getTask': modelTaskResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['extra_links'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dagTags.list': modelDAGTagCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['tags'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dags.getVersionDiff': modelDagVersionDiffResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['changes'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getVersion': modelDagVersionResponse,
	'dags.getVersions': modelDAGVersionCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['dag_versions'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getHitlDetail': modelHITLDetail.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['options'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getHitlDetailTryDetail': modelHITLDetailHistory.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['options'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.getHitlDetails': modelHITLDetailCollection.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['hitl_details'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'runs.trigger': modelDAGRunResponse.refine(
		(v) =>
			v != null &&
			typeof v === 'object' &&
			Reflect.get(v, 'dag_run_id') != null,
		'Missing job or run identifier',
	),
	'dags.setPaused': modelDAGResponse,
	'assets.getAlias': jsonObject,
	'assets.createEvent': z.union([
		responseAssetEventResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'assets.materializeAsset': z.union([
		responseDAGRunResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'assets.deleteQueuedEvents': z.null(),
	'dags.deleteAssetQueuedEvents': z.null(),
	'dags.deleteAssetQueuedEvent': z.null(),
	'backfills.create': z.union([
		responseBackfillResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'backfills.pauseBackfill': responseBackfillResponse,
	'backfills.unpauseBackfill': responseBackfillResponse,
	'backfills.cancel': responseBackfillResponse,
	'backfills.createDryRun': responseDryRunBackfillCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['backfills'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'connections.delete': z.null(),
	'connections.update': responseConnectionResponse,
	'connections.create': z.union([
		responseConnectionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'connections.bulk': responseBulkResponse,
	'connections.createDefaultConnections': z.null(),
	'dags.deleteRun': z.null(),
	'dags.patchRun': responseDAGRunResponse,
	'dags.bulkRuns': responseBulkResponse,
	'dags.clearDagRun': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'dags.listRunsBatch': responseDAGRunCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['dag_runs'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'dags.clearDagRuns': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'dags.clearDagRunPartitions': z.union([
		responseClearPartitionsResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'dagBundles.getFiles': responseDagBundleFileCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['dag_bundle_files'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.update': responseDAGCollectionResponse,
	'dags.delete': z.null(),
	'dags.getDetails': responseDAGDetailsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['owners', 'tags'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.bulk': responseBulkResponse,
	'dags.favoriteDag': z.null(),
	'dags.unfavoriteDag': z.null(),
	'eventLogs.get': responseEventLogResponse,
	'eventLogs.list': responseEventLogCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['event_logs'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'importErrors.get': responseImportErrorResponse,
	'importErrors.list': responseImportErrorCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['import_errors'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'plugins.list': responsePluginCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['plugins'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'plugins.importErrors': responsePluginImportErrorCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['import_errors'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'pools.delete': z.null(),
	'pools.update': responsePoolResponse,
	'pools.create': z.union([
		responsePoolResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'pools.bulk': responseBulkResponse,
	'providers.list': responseProviderCollectionResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['providers'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'assets.clearAssetStateStore': z.null(),
	'assets.setStateStore': z.null(),
	'assets.deleteStateStore': z.null(),
	'dags.clearTaskStateStore': z.null(),
	'dags.patchTaskStateStore': z.null(),
	'dags.deleteTaskStateStore': z.null(),
	'dags.patchTaskInstance': responseTaskInstanceCollectionResponse,
	'dags.deleteTaskInstance': z.null(),
	'dags.patchTaskInstanceByMapIndex': responseTaskInstanceCollectionResponse,
	'dags.bulkTaskInstances': responseBulkResponse,
	'dags.listTaskInstancesBatch': responseTaskInstanceCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['task_instances'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'dags.clearTaskInstances': z.union([
		responseTaskInstanceCollectionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'dags.patchTaskGroupInstances': responseTaskInstanceCollectionResponse,
	'dags.patchTaskGroupInstancesDryRun':
		responseTaskInstanceCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['task_instances'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.patchTaskInstanceDryRunByMapIndex':
		responseTaskInstanceCollectionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['task_instances'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'dags.patchTaskInstanceDryRun': responseTaskInstanceCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['task_instances'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'variables.delete': z.null(),
	'variables.update': responseVariableResponse,
	'variables.create': z.union([
		responseVariableResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'variables.bulk': responseBulkResponse,
	'dags.getLog': responseTaskInstancesLogResponse,
	'dags.getExternalLogUrl': responseExternalLogUrlResponse,
	'dags.reparse': z.null(),
	'dags.updateHitlDetail': responseHITLDetailResponse,
	'monitor.getHealth': responseHealthInfoResponse,
	'version.list': responseVersionInfo.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'tasks.downloadLog': FileOutputSchema,
	'connections.list': responseConnectionCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['connections'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'connections.get': responseConnectionResponse,
	'variables.list': responseVariableCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['variables'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'variables.get': responseVariableResponse,
	'xcom.list': responseXComCollectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['xcom_entries'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'xcom.get': z.looseObject({ key: z.string(), value: z.json().optional() }),
	'dags.updateRunNote': responseDAGRunResponse,
};
