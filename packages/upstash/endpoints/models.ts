// Response models from the Upstash Developer API OpenAPI reference. Resource reads
// select documented metadata because upstream also returns connection credentials.
import { z } from 'zod';
export const DatabaseSchema = z.object({
	database_id: z.string(),
	database_name: z.string().nullish(),
	database_type: z.string().nullish(),
	region: z.string().nullish(),
	port: z.number().int().nullish(),
	creation_time: z.number().int().nullish(),
	state: z.string().nullish(),
	endpoint: z.string().nullish(),
	tls: z.boolean().nullish(),
	db_daily_bandwidth_limit: z.number().int().nullish(),
	db_max_clients: z.number().int().nullish(),
	db_max_request_size: z.number().int().nullish(),
	db_disk_threshold: z.number().int().nullish(),
	db_max_entry_size: z.number().int().nullish(),
	db_memory_threshold: z.number().int().nullish(),
	db_max_commands_per_second: z.number().int().nullish(),
	db_request_limit: z.number().int().nullish(),
	type: z.string().nullish(),
	budget: z.number().int().nullish(),
	primary_region: z.string().nullish(),
	primary_members: z.array(z.string()).nullish(),
	all_members: z.array(z.string()).nullish(),
	eviction: z.boolean().nullish(),
	auto_upgrade: z.boolean().nullish(),
	consistent: z.boolean().nullish(),
	modifying_state: z.string().nullish(),
	db_resource_size: z.string().nullish(),
	db_type: z.string().nullish(),
	db_conn_idle_timeout: z.number().int().nullish(),
	db_lua_timeout: z.number().int().nullish(),
	db_lua_credits_per_min: z.number().int().nullish(),
	db_store_max_idle: z.number().int().nullish(),
	db_max_loads_per_sec: z.number().int().nullish(),
	db_acl_enabled: z.union([z.boolean(), z.enum(['true', 'false'])]).nullish(),
	db_acl_default_user_status: z
		.union([z.boolean(), z.enum(['true', 'false'])])
		.nullish(),
	db_eviction: z.boolean().nullish(),
	last_plan_upgrade_time: z.number().int().nullish(),
	replicas: z.number().int().nullish(),
	user_email: z.string().nullish(),
	daily_backup_enabled: z.boolean().nullish(),
	read_regions: z.array(z.string()).nullish(),
	securityAddons: z
		.object({
			ipWhitelisting: z.boolean().nullish(),
			vpcPeering: z.boolean().nullish(),
			privateLink: z.boolean().nullish(),
			tlsMutualAuth: z.boolean().nullish(),
			encryptionAtRest: z.boolean().nullish(),
		})
		.nullish(),
	prometheus_enabled: z
		.union([z.boolean(), z.enum(['true', 'false'])])
		.nullish(),
	prod_pack_enabled: z.boolean().nullish(),
});

export const TimeSeriesDataSchema = z.object({ x: z.string(), y: z.number() });

export const LuaScriptStatSchema = z.object({
	sha: z.string().nullish(),
	script_name: z.string().nullish(),
	count: z.number().nullish(),
	failures: z.number().nullish(),
	timeouts: z.number().nullish(),
	memory_limits: z.number().nullish(),
	command_count: z.number().nullish(),
	avg_duration_ns: z.number().nullish(),
	max_duration_ns: z.number().nullish(),
	avg_lua_duration_ns: z.number().nullish(),
	avg_command_duration_ns: z.number().nullish(),
	avg_allocated_bytes: z.number().nullish(),
	max_allocated_bytes: z.number().nullish(),
});

export const SlowCommandStatSchema = z.object({
	command: z.string().nullish(),
	count: z.number().nullish(),
	max_ms: z.number().nullish(),
});

export const CommandCountSchema = z.object({
	metric_identifier: z.string().nullish(),
	data_points: z.array(TimeSeriesDataSchema).nullish(),
});

export const DatabaseStatsSchema = z.object({
	monitor_count: TimeSeriesDataSchema.nullish(),
	daily_net_commands: z.number().int().nullish(),
	daily_read_requests: z.number().int().nullish(),
	daily_write_requests: z.number().int().nullish(),
	connection_count: z.array(TimeSeriesDataSchema).nullish(),
	keyspace: z.array(TimeSeriesDataSchema).nullish(),
	throughput: z.array(TimeSeriesDataSchema).nullish(),
	diskusage: z.array(TimeSeriesDataSchema).nullish(),
	latency_p50: z.array(TimeSeriesDataSchema).nullish(),
	latencymean: z.array(TimeSeriesDataSchema).nullish(),
	latency_99: z.array(TimeSeriesDataSchema).nullish(),
	read_latency_p50: z.array(TimeSeriesDataSchema).nullish(),
	read_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	read_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	write_latency_p50: z.array(TimeSeriesDataSchema).nullish(),
	write_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	write_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	hits: z.array(TimeSeriesDataSchema).nullish(),
	misses: z.array(TimeSeriesDataSchema).nullish(),
	read: z.array(TimeSeriesDataSchema).nullish(),
	write: z.array(TimeSeriesDataSchema).nullish(),
	dailyrequests: z.array(TimeSeriesDataSchema).nullish(),
	days: z.array(z.string()).nullish(),
	dailybilling: z.array(TimeSeriesDataSchema).nullish(),
	dailybandwidth: z.number().int().nullish(),
	bandwidths: z.array(TimeSeriesDataSchema).nullish(),
	total_monthly_bandwidth: z.number().int().nullish(),
	total_monthly_requests: z.number().int().nullish(),
	total_monthly_read_requests: z.number().int().nullish(),
	total_monthly_write_requests: z.number().int().nullish(),
	total_monthly_script_requests: z.number().int().nullish(),
	queue_optimized: z.boolean().nullish(),
	total_monthly_storage: z.number().int().nullish(),
	current_storage: z.number().int().nullish(),
	total_monthly_billing: z.number().nullish(),
	rest_conn_count: z.array(TimeSeriesDataSchema).nullish(),
	latency_p90: z.array(TimeSeriesDataSchema).nullish(),
	command_latency_p50: z.array(TimeSeriesDataSchema).nullish(),
	command_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	wait_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	disk_load_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	disk_loads: z.array(TimeSeriesDataSchema).nullish(),
	lua_latency_p50: z.array(TimeSeriesDataSchema).nullish(),
	lua_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	lua_scripts: z.array(LuaScriptStatSchema).nullish(),
	lua_script_count: z.number().nullish(),
	slow_commands: z.array(SlowCommandStatSchema).nullish(),
	acl_user_logins: z
		.array(
			z.object({
				username: z.string().nullish(),
				logins: z.number().nullish(),
			}),
		)
		.nullish(),
	command_counts: z.array(CommandCountSchema).nullish(),
});

export const ClientNetworkSchema = z.object({
	prefix: z.string().nullish(),
	entry_region: z.string().nullish(),
	provider: z.string().nullish(),
	region: z.string().nullish(),
	count: z.number().nullish(),
	weight: z.number().nullish(),
	share: z.number().nullish(),
	idle_seconds: z.number().nullish(),
});

export const TelemetryShareSchema = z.object({
	name: z.string().nullish(),
	count: z.number().nullish(),
	share: z.number().nullish(),
});

export const TrafficRouteSchema = z.object({
	proxy_region: z.string().nullish(),
	member_region: z.string().nullish(),
	http_requests: z.number().nullish(),
	tcp_connections_opened: z.number().nullish(),
	tcp_connections: z.number().nullish(),
	ingress_bytes: z.number().nullish(),
	egress_bytes: z.number().nullish(),
	errors: z.number().nullish(),
	cross_region: z.boolean().nullish(),
});

export const DatabaseTrafficSchema = z.object({
	period: z.string().nullish(),
	database_region: z.string().nullish(),
	client_network_window: z.string().nullish(),
	client_networks: z.array(ClientNetworkSchema).nullish(),
	client_network_evictions: z.number().nullish(),
	telemetry_window: z.string().nullish(),
	telemetry: z
		.object({
			sdks: z.array(TelemetryShareSchema).nullish(),
			platforms: z.array(TelemetryShareSchema).nullish(),
			runtimes: z.array(TelemetryShareSchema).nullish(),
			retries: z
				.object({
					requests: z.number().nullish(),
					retried: z.number().nullish(),
					rate: z.number().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	routes_window: z.string().nullish(),
	routes: z.array(TrafficRouteSchema).nullish(),
	entry_regions: z
		.array(
			z.object({ region: z.string().nullish(), share: z.number().nullish() }),
		)
		.nullish(),
	cross_region_share: z.number().nullish(),
	commands: z
		.object({
			rest_commands: z.number().nullish(),
			script_commands: z.number().nullish(),
		})
		.nullish(),
});

export const InsightGroupSchema = z.object({
	key: z.string().nullish(),
	label: z.string().nullish(),
	kind: z.string().nullish(),
});

export const InsightPointSchema = z.object({
	x: z.string().nullish(),
	y: z.number().nullish(),
});

export const InsightAnomalySchema = z.object({
	start: z.string().nullish(),
	end: z.string().nullish(),
	peak: z.string().nullish(),
	peak_value: z.number().nullish(),
	baseline: z.number().nullish(),
	change: z.number().nullish(),
});

export const DatabaseInsightsSchema = z.object({
	groups: z.array(InsightGroupSchema).nullish(),
	metrics: z
		.record(z.string(), z.record(z.string(), z.array(InsightPointSchema)))
		.nullish(),
	comparison_window: z.string().nullish(),
	comparison: z
		.record(
			z.string(),
			z.record(
				z.string(),
				z.object({
					current: z.number().nullish(),
					previous: z.number().nullish(),
				}),
			),
		)
		.nullish(),
	counters: z
		.record(
			z.string(),
			z.object({
				total: z.number().nullish(),
				last_at: z.string().nullish(),
				series: z.array(InsightPointSchema).nullish(),
			}),
		)
		.nullish(),
	anomalies: z.record(z.string(), z.array(InsightAnomalySchema)).nullish(),
});

export const BackupAnalysisSchema = z.object({
	analysis_state: z.string().nullish(),
	report: z.record(z.string(), z.json()).nullish(),
});

export const BackupSchema = z.object({
	database_id: z.string().nullish(),
	customer_id: z.string().nullish(),
	name: z.string().nullish(),
	backup_id: z.string(),
	creation_time: z.number().int().nullish(),
	state: z.string().nullish(),
	backup_size: z.number().int().nullish(),
	analysis_state: z.string().nullish(),
	daily_backup: z.union([z.boolean(), z.enum(['true', 'false'])]).nullish(),
	hourly_backup: z.union([z.boolean(), z.enum(['true', 'false'])]).nullish(),
	internal_backup_tag: z.string().nullish(),
});

export const TeamSchema = z.object({
	team_id: z.string(),
	team_name: z.string().nullish(),
	copy_cc: z.boolean().nullish(),
});

export const AuditLogSchema = z.object({
	log_id: z.string(),
	customer_id: z.string().nullish(),
	actor: z.string().nullish(),
	timestamp: z.number().int().nullish(),
	action: z.number().int().nullish(),
	action_string: z.string().nullish(),
	source: z.string().nullish(),
	entity: z.string().nullish(),
	secondary_entity: z.string().nullish(),
	third_entity: z.string().nullish(),
	readable_format: z.string().nullish(),
	ip: z.string().nullish(),
	ttl: z.number().int().nullish(),
	reason: z.string().nullish(),
	notes: z.string().nullish(),
});

export const TeamMemberSchema = z.object({
	team_id: z.string().nullish(),
	team_name: z.string().nullish(),
	member_email: z.string(),
	member_role: z.string().nullish(),
	copy_cc: z.boolean().nullish(),
});

export const VectorIndexSchema = z.object({
	customer_id: z.string().nullish(),
	id: z.string(),
	name: z.string().nullish(),
	similarity_function: z.string().nullish(),
	dimension_count: z.number().nullish(),
	embedding_model: z.string().nullish(),
	sparse_embedding_model: z.string().nullish(),
	endpoint: z.string().nullish(),
	type: z.string().nullish(),
	region: z.string().nullish(),
	max_vector_count: z.number().nullish(),
	max_daily_updates: z.number().nullish(),
	max_daily_queries: z.number().nullish(),
	max_monthly_bandwidth: z.number().nullish(),
	max_writes_per_second: z.number().nullish(),
	max_query_per_second: z.number().nullish(),
	max_reads_per_request: z.number().nullish(),
	max_writes_per_request: z.number().nullish(),
	max_total_metadata_size: z.number().nullish(),
	reserved_price: z.number().nullish(),
	creation_time: z.number().nullish(),
	index_type: z.string().nullish(),
	throughput_vector: z.array(TimeSeriesDataSchema).nullish(),
});

export const GlobalStatsSchema = z.object({
	record_count: z.number().int().nullish(),
	request: z.number().int().nullish(),
	bandwidth: z.number().int().nullish(),
	storage: z.number().int().nullish(),
	billing: z.number().nullish(),
	rerank_count: z.number().int().nullish(),
});

export const VectorStatsSchema = z.object({
	pending_index_count: z.number().int().nullish(),
	current_vector_count: z.number().int().nullish(),
	daily_query_count: z.number().int().nullish(),
	daily_update_count: z.number().int().nullish(),
	monthly_query_count: z.number().int().nullish(),
	monthly_update_count: z.number().int().nullish(),
	monthly_bandwidth_usage: z.number().int().nullish(),
	storage_usage: z.number().int().nullish(),
	monthly_cost: z.number().nullish(),
	daily_update_requests: z.array(TimeSeriesDataSchema).nullish(),
	daily_query_requests: z.array(TimeSeriesDataSchema).nullish(),
	daily_bandwidths: z.array(TimeSeriesDataSchema).nullish(),
	days: z.array(z.string()).nullish(),
	query_throughput: z.array(TimeSeriesDataSchema).nullish(),
	update_throughput: z.array(TimeSeriesDataSchema).nullish(),
	query_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	query_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	update_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	update_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	embeds_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	embeds_latency_99: z.array(TimeSeriesDataSchema).nullish(),
	vector_count: z.array(TimeSeriesDataSchema).nullish(),
	data_size: z.array(TimeSeriesDataSchema).nullish(),
	daily_rerank_count: z.number().int().nullish(),
	monthly_rerank_count: z.number().int().nullish(),
	daily_rerank_requests: z.array(TimeSeriesDataSchema).nullish(),
	rerank_latency_mean: z.array(TimeSeriesDataSchema).nullish(),
	rerank_latency_99: z.array(TimeSeriesDataSchema).nullish(),
});

export const SearchIndexSchema = z.object({
	customer_id: z.string().nullish(),
	id: z.string(),
	name: z.string().nullish(),
	endpoint: z.string().nullish(),
	type: z.string().nullish(),
	region: z.string().nullish(),
	vercel_email: z.string().nullish(),
	max_vector_count: z.number().int().nullish(),
	max_monthly_reranks: z.number().int().nullish(),
	max_daily_updates: z.number().int().nullish(),
	max_daily_queries: z.number().int().nullish(),
	max_monthly_bandwidth: z.number().int().nullish(),
	max_writes_per_second: z.number().int().nullish(),
	max_query_per_second: z.number().int().nullish(),
	max_reads_per_request: z.number().int().nullish(),
	max_writes_per_request: z.number().int().nullish(),
	creation_time: z.number().int().nullish(),
	input_enrichment_enabled: z.boolean().nullish(),
	throughput_vector: z.array(TimeSeriesDataSchema).nullish(),
});

export const QStashUserSchema = z.object({
	customer_id: z.string().nullish(),
	id: z.string(),
	has_next_token: z.boolean().nullish(),
	active: z.boolean().nullish(),
	state: z.string().nullish(),
	modifying_state: z.string().nullish(),
	last_plan_upgrade_time: z.number().int().nullish(),
	max_message_size: z.number().int().nullish(),
	max_requests_per_day: z.number().int().nullish(),
	max_requests_per_day_hard: z.number().int().nullish(),
	max_endpoints_per_topic: z.number().int().nullish(),
	max_requests_per_second: z.number().int().nullish(),
	max_dlq_size: z.number().int().nullish(),
	max_retries: z.number().int().nullish(),
	max_topics: z.number().int().nullish(),
	max_schedules: z.number().int().nullish(),
	max_events_size: z.number().int().nullish(),
	max_dlq_retention_time_milis: z.number().int().nullish(),
	max_delay: z.number().int().nullish(),
	max_parallelism: z.number().int().nullish(),
	max_global_parallelism: z.number().int().nullish(),
	max_queues: z.number().int().nullish(),
	max_bandwidth_per_second: z.number().int().nullish(),
	prod_pack_enabled: z.boolean().nullish(),
	prometheus_enabled: z
		.union([z.boolean(), z.enum(['true', 'false'])])
		.nullish(),
	timeout: z.number().int().nullish(),
	type: z.string().nullish(),
	region: z.string().nullish(),
	reserved_type: z.string().nullish(),
	reserved_price: z.number().int().nullish(),
	created_by: z.string().nullish(),
	creation_time: z.number().int().nullish(),
	deletion_time: z.number().int().nullish(),
	budget: z.number().int().nullish(),
	enterprise: z.object({ enabled: z.boolean().nullish() }).nullish(),
});

export const QStashNextTokenSchema = z.object({
	id: z.string().nullish(),
	next_token: z.string(),
	next_read_only_token: z.string(),
});

export const TimeSeriesWithIdSchema = z.object({
	id: z.string().nullish(),
	data_points: z.array(TimeSeriesDataSchema).nullish(),
});

export const QStashStatsSchema = z.object({
	days: z.array(z.string()).nullish(),
	daily_requests: z
		.array(
			z.object({
				x: z.string().nullish(),
				y: z.number().nullish(),
				workflow_message: z.number().int().nullish(),
				workflow_run: z.number().int().nullish(),
			}),
		)
		.nullish(),
	daily_billings: z.array(TimeSeriesDataSchema).nullish(),
	daily_bandwidths: z.array(TimeSeriesDataSchema).nullish(),
	daily_used: z.array(TimeSeriesDataSchema).nullish(),
	daily_used_workflow: z.array(TimeSeriesDataSchema).nullish(),
	daily_qstash_messages: z.array(TimeSeriesWithIdSchema).nullish(),
	daily_workflow_messages: z.array(TimeSeriesWithIdSchema).nullish(),
	dlq_message_count: z.number().int().nullish(),
	daily_bandwidth_used: z.array(TimeSeriesDataSchema).nullish(),
	total_monthly_billing: z.number().nullish(),
});
