// API contracts from https://api.flagsmith.com/api/v1/swagger.json.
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
const outUserList = z.looseObject({
	id: numeric.nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	last_login: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
});
const outOrganisationSerializerBasic = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
});
const outEnvironmentSerializerLight = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric,
	minimum_change_request_approvals: numeric.nullable().nullish(),
	allow_client_traits: z.boolean().nullish(),
	banner_text: z.string().nullable().nullish(),
	banner_colour: z.string().nullable().nullish(),
	hide_disabled_flags: z.boolean().nullable().nullish(),
	use_mv_v2_evaluation: z.boolean().nullish(),
	use_identity_composite_key_for_hashing: z.boolean().nullish(),
	hide_sensitive_data: z.boolean().nullish(),
	use_v2_feature_versioning: z.boolean().nullish(),
	use_identity_overrides_in_local_eval: z.boolean().nullish(),
	is_creating: z.boolean().nullish(),
});
const outEdgeV2MigrationStatusEnum = z.string();
const outProjectList = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	organisation: numeric,
	hide_disabled_flags: z.boolean().nullish(),
	enable_dynamo_db: z.boolean().nullish(),
	migration_status: z.string().nullish(),
	use_edge_identities: z.boolean().nullish(),
	prevent_flag_defaults: z.boolean().nullish(),
	enable_realtime_updates: z.boolean().nullish(),
	only_allow_lower_case_feature_names: z.boolean().nullish(),
	feature_name_regex: z.string().nullable().nullish(),
	show_edge_identity_overrides_for_feature: z.boolean().nullish(),
	stale_flags_limit_days: numeric.nullish(),
	edge_v2_migration_status: outEdgeV2MigrationStatusEnum.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	enforce_feature_owners: z.boolean().nullish(),
});
const outAuditLogList = z.looseObject({
	id: numeric.nullish(),
	created_date: z.string().nullish(),
	log: z.string().nullish(),
	author: outUserList.nullish(),
	organisation: outOrganisationSerializerBasic.nullable().nullish(),
	environment: outEnvironmentSerializerLight.nullable().nullish(),
	project: outProjectList.nullable().nullish(),
	related_object_id: numeric.nullable().nullish(),
	related_object_uuid: z.string().nullable().nullish(),
	related_object_type: z.string().nullable().nullish(),
	is_system_event: z.boolean().nullish(),
});
const outPaginatedAuditLogListList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outAuditLogList),
});
const outChangeTypeEnum = z.string();
const outAuditLogRetrieve = z.looseObject({
	id: numeric.nullish(),
	created_date: z.string().nullish(),
	log: z.string().nullish(),
	author: outUserList.nullish(),
	organisation: outOrganisationSerializerBasic.nullable().nullish(),
	environment: outEnvironmentSerializerLight.nullable().nullish(),
	project: outProjectList.nullable().nullish(),
	related_object_id: numeric.nullable().nullish(),
	related_object_uuid: z.string().nullable().nullish(),
	related_object_type: z.string().nullable().nullish(),
	is_system_event: z.boolean().nullish(),
	change_details: z
		.array(
			z.looseObject({
				field: z.string().nullish(),
				old: z.union([z.string(), numeric, z.boolean()]).nullable().nullish(),
				new: z.union([z.string(), numeric, z.boolean()]).nullable().nullish(),
			}),
		)
		.nullish(),
	change_type: outChangeTypeEnum.nullish(),
});
const outEnvironmentFeatureVersionRetrieve = z.looseObject({
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	published: z.boolean().nullish(),
	live_from: z.string().nullable().nullish(),
	uuid: z.string(),
	is_live: z.boolean().nullish(),
	published_by: numeric.nullable().nullish(),
	created_by: numeric.nullable().nullish(),
	description: z.string().nullable().nullish(),
	previous_version_uuid: z.string().nullable().nullish(),
	feature: numeric.nullish(),
	environment: numeric.nullish(),
});
const outMetadata = z.looseObject({
	id: numeric.nullish(),
	model_field: numeric,
	field_value: z.string(),
});
const outEnvironmentSerializerWithMetadata = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric,
	minimum_change_request_approvals: numeric.nullable().nullish(),
	allow_client_traits: z.boolean().nullish(),
	banner_text: z.string().nullable().nullish(),
	banner_colour: z.string().nullable().nullish(),
	hide_disabled_flags: z.boolean().nullable().nullish(),
	use_mv_v2_evaluation: z.boolean().nullish(),
	use_identity_composite_key_for_hashing: z.boolean().nullish(),
	hide_sensitive_data: z.boolean().nullish(),
	use_v2_feature_versioning: z.boolean().nullish(),
	use_identity_overrides_in_local_eval: z.boolean().nullish(),
	is_creating: z.boolean().nullish(),
	metadata: z.array(outMetadata).nullish(),
});
const outPaginatedEnvironmentSerializerWithMetadataList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outEnvironmentSerializerWithMetadata),
});
const outCreateEnvironment = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric,
	minimum_change_request_approvals: numeric.nullable().nullish(),
	allow_client_traits: z.boolean().nullish(),
	banner_text: z.string().nullable().nullish(),
	banner_colour: z.string().nullable().nullish(),
	hide_disabled_flags: z.boolean().nullable().nullish(),
	use_mv_v2_evaluation: z.boolean().nullish(),
	use_identity_composite_key_for_hashing: z.boolean().nullish(),
	hide_sensitive_data: z.boolean().nullish(),
	use_v2_feature_versioning: z.boolean().nullish(),
	use_identity_overrides_in_local_eval: z.boolean().nullish(),
	is_creating: z.boolean().nullish(),
	metadata: z.array(outMetadata).nullish(),
});
const inMetadata = z.strictObject({
	model_field: z.number().int(),
	field_value: z.string().max(2000),
});
const inCreateEnvironment = z.strictObject({
	name: z.string().max(2000),
	description: z.string().max(20000).nullable().optional(),
	project: z.number().int(),
	allow_client_traits: z.boolean().optional(),
	banner_text: z.string().max(255).nullable().optional(),
	banner_colour: z.string().max(7).nullable().optional(),
	hide_disabled_flags: z.boolean().nullable().optional(),
	use_identity_composite_key_for_hashing: z.boolean().optional(),
	hide_sensitive_data: z.boolean().optional(),
	use_identity_overrides_in_local_eval: z.boolean().optional(),
	metadata: z.array(inMetadata).optional(),
});
const outEnvironmentRetrieveSerializerWithMetadata = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	allow_client_traits: z.boolean().nullish(),
	banner_text: z.string().nullable().nullish(),
	banner_colour: z.string().nullable().nullish(),
	hide_disabled_flags: z.boolean().nullable().nullish(),
	use_mv_v2_evaluation: z.boolean().nullish(),
	use_identity_composite_key_for_hashing: z.boolean().nullish(),
	hide_sensitive_data: z.boolean().nullish(),
	use_v2_feature_versioning: z.boolean().nullish(),
	use_identity_overrides_in_local_eval: z.boolean().nullish(),
	is_creating: z.boolean().nullish(),
	metadata: z.array(outMetadata).nullish(),
	total_segment_overrides: numeric.nullish(),
});
const outUpdateEnvironment = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	allow_client_traits: z.boolean().nullish(),
	banner_text: z.string().nullable().nullish(),
	banner_colour: z.string().nullable().nullish(),
	hide_disabled_flags: z.boolean().nullable().nullish(),
	use_mv_v2_evaluation: z.boolean().nullish(),
	use_identity_composite_key_for_hashing: z.boolean().nullish(),
	hide_sensitive_data: z.boolean().nullish(),
	use_v2_feature_versioning: z.boolean().nullish(),
	use_identity_overrides_in_local_eval: z.boolean().nullish(),
	is_creating: z.boolean().nullish(),
	metadata: z.array(outMetadata).nullish(),
});
const inPatchedUpdateEnvironment = z.strictObject({
	name: z.string().max(2000).optional(),
	description: z.string().max(20000).nullable().optional(),
	allow_client_traits: z.boolean().optional(),
	banner_text: z.string().max(255).nullable().optional(),
	banner_colour: z.string().max(7).nullable().optional(),
	hide_disabled_flags: z.boolean().nullable().optional(),
	use_identity_composite_key_for_hashing: z.boolean().optional(),
	hide_sensitive_data: z.boolean().optional(),
	use_identity_overrides_in_local_eval: z.boolean().optional(),
	metadata: z.array(inMetadata).optional(),
});
const outCloneEnvironment = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	project: numeric.nullish(),
});
const inCloneEnvironment = z.strictObject({
	name: z.string().max(2000),
	clone_feature_states_async: z.boolean().optional(),
});
const permissionDefinition = z.object({
	key: z.string(),
	description: z.string(),
	supports_tag: z.boolean().nullish(),
});
const outTraitKeys = z.looseObject({ keys: z.array(z.string()) });
const outSourceTypeEnum = z.string();
const outCohortMembershipCounts = z.looseObject({
	applied: numeric.nullish(),
	pending_add: numeric.nullish(),
	pending_remove: numeric.nullish(),
});
const outCohort = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	segment: numeric.nullish(),
	source_type: outSourceTypeEnum.nullish(),
	version: numeric.nullish(),
	created_at: z.string().nullish(),
	last_synced_at: z.string().nullable().nullish(),
	membership_counts: outCohortMembershipCounts.nullish(),
});
const inCohort = z.strictObject({
	name: z.string().max(2000),
	description: z.string().nullable().optional(),
	metadata: z.array(inMetadata).optional(),
});
const inPatchedCohort = z.strictObject({
	name: z.string().max(2000).optional(),
	description: z.string().nullable().optional(),
	metadata: z.array(inMetadata).optional(),
});
const outAggregationEnum = z.string();
const outDirectionEnum = z.string();
const outMetric = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	description: z.string().nullish(),
	aggregation: outAggregationEnum.nullish(),
	direction: outDirectionEnum.nullish(),
	definition: z.json(),
	experiments: z
		.array(
			z.looseObject({
				id: numeric,
				name: z.string(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outPaginatedMetricList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outMetric),
});
const outTypeD77Enum = z.string();
const outExperimentFeature = z.looseObject({
	id: numeric,
	name: z.string().nullish(),
	type: outTypeD77Enum.nullish(),
	initial_value: z.string().nullable().nullish(),
	multivariate_options: z.array(z.record(z.string(), z.json())).nullish(),
});
const outStatus7a8Enum = z.string();
const outExpectedDirectionEnum = z.string();
const outExperimentMetric = z.looseObject({
	id: numeric.nullish(),
	metric: numeric,
	metric_name: z.string().nullish(),
	aggregation: z.string().nullish(),
	direction: outDirectionEnum.nullish(),
	expected_direction: outExpectedDirectionEnum,
	created_at: z.string().nullish(),
});
const outRolloutDecisionEnum = z.string();
const outNullEnum = z.null();
const outExperimentList = z.looseObject({
	id: numeric.nullish(),
	feature: outExperimentFeature.nullish(),
	name: z.string(),
	hypothesis: z.string(),
	status: outStatus7a8Enum.nullish(),
	metrics: z.array(outExperimentMetric).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	started_at: z.string().nullable().nullish(),
	ended_at: z.string().nullable().nullish(),
	rollout_decision: z.union([outRolloutDecisionEnum, outNullEnum]).nullish(),
	rollout_variant: numeric.nullable().nullish(),
});
const outPaginatedExperimentListList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outExperimentList),
});
const outExperimentDetail = z.looseObject({
	id: numeric.nullish(),
	feature: outExperimentFeature.nullish(),
	name: z.string(),
	hypothesis: z.string(),
	status: outStatus7a8Enum.nullish(),
	metrics: z.array(outExperimentMetric).nullish(),
	experiment_rollout: z.record(z.string(), z.json()).nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	started_at: z.string().nullable().nullish(),
	ended_at: z.string().nullable().nullish(),
	rollout_decision: z.union([outRolloutDecisionEnum, outNullEnum]).nullish(),
	rollout_variant: numeric.nullable().nullish(),
});
const outExperiment = z.looseObject({
	id: numeric.nullish(),
	feature: numeric.nullish(),
	name: z.string(),
	hypothesis: z.string().nullish(),
	status: outStatus7a8Enum.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	started_at: z.string().nullable().nullish(),
	ended_at: z.string().nullable().nullish(),
	rollout_decision: z.union([outRolloutDecisionEnum, outNullEnum]).nullish(),
	rollout_variant: numeric.nullable().nullish(),
});
const outExperimentVariantResult = z.looseObject({
	variant: z.string().nullish(),
	evaluations: numeric.nullish(),
	conversions: numeric.nullish(),
	conversion_rate: numeric.nullish(),
});
const outExperimentStatistics = z.looseObject({
	p_value: numeric.nullish(),
	significant: z.boolean().nullish(),
	chance_to_win: z.record(z.string(), numeric).nullish(),
	lift: z.string().nullish(),
	winner: z.string().nullable().nullish(),
	recommendation: z.string().nullish(),
	sample_size_warning: z.string().nullable().nullish(),
});
const outExperimentResults = z.looseObject({
	feature: z.string().nullish(),
	variants: z.array(outExperimentVariantResult).nullish(),
	statistics: outExperimentStatistics.nullish(),
});
const outDependencyListFeature = z.looseObject({
	id: numeric,
	name: z.string(),
});
const outTypeC8eEnum = z.string();
const outOperator2a7Enum = z.string();
const outDependencyListSegmentCondition = z.looseObject({
	property: z.string().nullable().nullish(),
	operator: outOperator2a7Enum.nullish(),
	value: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
});
const outDependencyListSegmentRule = z.looseObject({
	type: outTypeC8eEnum,
	conditions: z.array(outDependencyListSegmentCondition),
	rules: z.array(z.json()).nullish(),
});
const outDependencyListReferencingSegment = z.looseObject({
	id: numeric,
	name: z.string(),
	rules: z.array(outDependencyListSegmentRule).nullish(),
	condition_json_path: z.string().nullish(),
	is_system: z.boolean().nullish(),
});
const outDependencyListDependencyEdge = z.looseObject({
	feature: outDependencyListFeature.nullish(),
	prerequisite: outDependencyListFeature.nullish(),
	segment: outDependencyListReferencingSegment.nullish(),
});
const outDependencyList = z.looseObject({
	results: z.array(outDependencyListDependencyEdge),
});
const outType975Enum = z.string();
const outBlankEnum = z.string();
const outFeatureStateValue = z.looseObject({
	type: z.union([outType975Enum, outBlankEnum, outNullEnum]),
	string_value: z.string().nullable().nullish(),
	integer_value: numeric.nullable().nullish(),
	boolean_value: z.boolean().nullable().nullish(),
});
const outCustomCreateSegmentOverrideFeatureSegment = z.looseObject({
	id: numeric.nullish(),
	segment: numeric,
	priority: numeric.nullish(),
	uuid: z.string().nullish(),
});
const outMultivariateFeatureStateValue = z.looseObject({
	id: numeric.nullish(),
	multivariate_feature_option: numeric,
	percentage_allocation: numeric,
});
const outCustomCreateSegmentOverrideFeatureState = z.looseObject({
	id: numeric.nullish(),
	feature: numeric.nullish(),
	enabled: z.boolean().nullish(),
	feature_state_value: outFeatureStateValue,
	feature_segment: outCustomCreateSegmentOverrideFeatureSegment
		.nullable()
		.nullish(),
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	live_from: z.string().nullable().nullish(),
	environment: numeric.nullable().nullish(),
	identity: numeric.nullable().nullish(),
	change_request: numeric.nullable().nullish(),
	multivariate_feature_state_values: z
		.array(outMultivariateFeatureStateValue)
		.nullish(),
});
const inType975Enum = z.enum(['int', 'unicode', 'bool']);
const inBlankEnum = z.enum(['']);
const inNullEnum = z.null();
const inFeatureStateValue = z.strictObject({
	type: z.union([inType975Enum, inBlankEnum, inNullEnum]).optional(),
	string_value: z.string().max(20000).nullable().optional(),
	integer_value: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	boolean_value: z.boolean().nullable().optional(),
});
const inCustomCreateSegmentOverrideFeatureSegment = z.strictObject({
	segment: z.number().int(),
	priority: z.number().int().min(0).optional(),
});
const inMultivariateFeatureStateValue = z.strictObject({
	multivariate_feature_option: z.number().int(),
	percentage_allocation: z.number().min(0).max(100),
});
const inCustomCreateSegmentOverrideFeatureState = z.strictObject({
	enabled: z.boolean().optional(),
	feature_state_value: inFeatureStateValue,
	feature_segment: inCustomCreateSegmentOverrideFeatureSegment
		.nullable()
		.optional(),
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
});
const outIdentity = z.looseObject({
	id: numeric.nullish(),
	identifier: z.string(),
});
const outFeatureStateSerializerWithIdentity = z.looseObject({
	id: numeric.nullish(),
	feature_state_value: z
		.union([z.string(), numeric, z.boolean()])
		.nullable()
		.nullish(),
	multivariate_feature_state_values: z
		.array(outMultivariateFeatureStateValue)
		.nullish(),
	identifier: z.string().nullish(),
	identity: outIdentity,
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	enabled: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	live_from: z.string().nullable().nullish(),
	version: numeric.nullable().nullish(),
	feature: numeric,
	environment: numeric.nullable().nullish(),
	feature_segment: numeric.nullable().nullish(),
	change_request: numeric.nullable().nullish(),
	environment_feature_version: z.string().nullable().nullish(),
});
const evaluatedValue = z.union([z.string(), z.number(), z.boolean()]);
// IdentityAllFeatureStatesSerializer returns the evaluated result, including
// the feature and optional winning segment, rather than a stored override.
const evaluatedState = z.object({
	feature: z.object({ id: numeric, name: z.string(), type: z.string() }),
	enabled: z.boolean(),
	feature_state_value: evaluatedValue.nullish(),
	overridden_by: z.enum(['SEGMENT', 'IDENTITY']).nullish(),
	segment: z.object({ id: numeric, name: z.string() }).nullish(),
	multivariate_feature_state_values: z
		.array(
			z.object({
				multivariate_feature_option: z.object({
					value: evaluatedValue.nullable(),
				}),
				percentage_allocation: numeric,
			}),
		)
		.nullish(),
});
const outPaginatedFeatureStateSerializerWithIdentityList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outFeatureStateSerializerWithIdentity),
});
const outFeatureStateSerializerBasic = z.looseObject({
	id: numeric.nullish(),
	feature_state_value: z
		.union([z.string(), numeric, z.boolean()])
		.nullable()
		.nullish(),
	multivariate_feature_state_values: z
		.array(outMultivariateFeatureStateValue)
		.nullish(),
	identifier: z.string().nullish(),
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	enabled: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	live_from: z.string().nullable().nullish(),
	version: numeric.nullable().nullish(),
	feature: numeric,
	environment: numeric.nullable().nullish(),
	identity: numeric.nullable().nullish(),
	feature_segment: numeric.nullable().nullish(),
	change_request: numeric.nullable().nullish(),
	environment_feature_version: z.string().nullable().nullish(),
});
const inFeatureStateSerializerBasic = z.strictObject({
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
	identifier: z.string().optional(),
	enabled: z.boolean().optional(),
	live_from: z.string().nullable().optional(),
	feature: z.number().int(),
	environment: z.number().int().nullable().optional(),
	identity: z.number().int().nullable().optional(),
	feature_segment: z.number().int().nullable().optional(),
	change_request: z.number().int().nullable().optional(),
	environment_feature_version: z.string().nullable().optional(),
});
const outFeatureStateSerializerCreate = z.looseObject({
	feature: numeric,
	enabled: z.boolean().nullish(),
});
const inPatchedFeatureStateSerializerCreate = z.strictObject({
	feature: z.number().int().optional(),
	enabled: z.boolean().optional(),
});
const outPaginatedIdentityList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outIdentity),
});
const outValueTypeEnum = z.string();
const outTrait = z.looseObject({
	id: numeric.nullish(),
	trait_key: z.string(),
	value_type: z.union([outValueTypeEnum, outBlankEnum, outNullEnum]).nullish(),
	integer_value: numeric.nullable().nullish(),
	string_value: z.string().nullable().nullish(),
	boolean_value: z.boolean().nullable().nullish(),
	float_value: numeric.nullable().nullish(),
	created_date: z.string().nullish(),
});
const outPaginatedTraitList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outTrait),
});
const outChangeRequestList = z.looseObject({
	id: numeric,
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullable().nullish(),
	user: numeric.nullable().nullish(),
	committed_at: z.string().nullable().nullish(),
	committed_by: numeric.nullable().nullish(),
	deleted_at: z.string().nullable().nullish(),
	live_from: z.string().nullable().nullish(),
	environment_feature_versions: z.array(z.string()).nullish(),
	ignore_conflicts: z.boolean().nullish(),
});
const outMetricItem = z.looseObject({
	value: numeric.nullish(),
	description: z.string().nullish(),
	name: z.string(),
	entity: z.string().nullish(),
	rank: numeric.nullish(),
});
const outEnvironmentMetrics = z.looseObject({
	metrics: z.array(outMetricItem),
});
const outPaginatedEnvironmentMetricsList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outEnvironmentMetrics),
});
const outWebhook = z.object({
	id: numeric,
	enabled: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outEnvironmentFeatureVersion = z.looseObject({
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	published: z.boolean().nullish(),
	live_from: z.string().nullable().nullish(),
	uuid: z.string(),
	is_live: z.boolean().nullish(),
	published_by: numeric.nullable().nullish(),
	created_by: numeric.nullable().nullish(),
	description: z.string().nullable().nullish(),
});
const outPaginatedEnvironmentFeatureVersionList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outEnvironmentFeatureVersion),
});
const outEnvironmentFeatureVersionCreate = z.looseObject({
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	published: z.boolean().nullish(),
	live_from: z.string().nullable().nullish(),
	uuid: z.string(),
	is_live: z.boolean().nullish(),
	published_by: numeric.nullable().nullish(),
	created_by: numeric.nullable().nullish(),
	description: z.string().nullable().nullish(),
});
const inCustomEnvironmentFeatureVersionFeatureState = z.strictObject({
	enabled: z.boolean().optional(),
	feature_state_value: inFeatureStateValue,
	feature_segment: inCustomCreateSegmentOverrideFeatureSegment
		.nullable()
		.optional(),
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
});
const inEnvironmentFeatureVersionCreate = z.strictObject({
	live_from: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	feature_states_to_create: z
		.array(inCustomEnvironmentFeatureVersionFeatureState)
		.nullable()
		.optional(),
	feature_states_to_update: z
		.array(inCustomEnvironmentFeatureVersionFeatureState)
		.nullable()
		.optional(),
	segment_ids_to_delete_overrides: z
		.array(z.number().int())
		.nullable()
		.optional(),
	publish_immediately: z.boolean().optional(),
});
const outCustomEnvironmentFeatureVersionFeatureState = z.looseObject({
	id: numeric.nullish(),
	feature: numeric.nullish(),
	enabled: z.boolean().nullish(),
	feature_state_value: outFeatureStateValue,
	feature_segment: outCustomCreateSegmentOverrideFeatureSegment
		.nullable()
		.nullish(),
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	live_from: z.string().nullable().nullish(),
	environment: numeric.nullable().nullish(),
	identity: numeric.nullable().nullish(),
	change_request: numeric.nullable().nullish(),
	multivariate_feature_state_values: z
		.array(outMultivariateFeatureStateValue)
		.nullish(),
});
const inPatchedCustomEnvironmentFeatureVersionFeatureState = z.strictObject({
	enabled: z.boolean().optional(),
	feature_state_value: inFeatureStateValue.optional(),
	feature_segment: inCustomCreateSegmentOverrideFeatureSegment
		.nullable()
		.optional(),
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
});
const outEnvironmentFeatureVersionPublish = z.looseObject({
	live_from: z.string(),
});
const inEnvironmentFeatureVersionPublish = z.strictObject({
	live_from: z.string().optional(),
});
const outSegmentManagedByEnum = z.string();
const outFeatureSegmentList = z.looseObject({
	id: numeric,
	uuid: z.string().nullish(),
	segment: numeric.nullish(),
	priority: numeric.nullish(),
	environment: numeric.nullish(),
	segment_name: z.string().nullish(),
	is_feature_specific: z.boolean().nullish(),
	is_system_segment: z.boolean().nullish(),
	segment_managed_by: z
		.union([outSegmentManagedByEnum, outBlankEnum])
		.nullish(),
});
const outPaginatedFeatureSegmentListList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outFeatureSegmentList),
});
const outFeatureSegmentCreate = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	feature: numeric.nullish(),
	segment: numeric.nullish(),
	environment: numeric.nullish(),
	priority: numeric.nullish(),
});
const inFeatureSegmentCreate = z.strictObject({
	feature: z.number().int(),
	segment: z.number().int(),
	environment: z.number().int(),
});
const outWritableNestedFeatureState = z.looseObject({
	id: numeric.nullish(),
	feature_state_value: outFeatureStateValue.nullish(),
	multivariate_feature_state_values: z
		.array(outMultivariateFeatureStateValue)
		.nullish(),
	identifier: z.string().nullish(),
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	enabled: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	live_from: z.string().nullable().nullish(),
	version: numeric.nullable().nullish(),
	feature: numeric,
	environment: numeric.nullable(),
	identity: numeric.nullable().nullish(),
	feature_segment: numeric.nullable().nullish(),
	change_request: numeric.nullable().nullish(),
	environment_feature_version: z.string().nullable().nullish(),
});
const outPaginatedWritableNestedFeatureStateList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outWritableNestedFeatureState),
});
const inWritableNestedFeatureState = z.strictObject({
	feature_state_value: inFeatureStateValue.optional(),
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
	identifier: z.string().optional(),
	enabled: z.boolean().optional(),
	live_from: z.string().nullable().optional(),
	feature: z.number().int(),
	environment: z.number().int().nullable(),
	identity: z.number().int().nullable().optional(),
	feature_segment: z.number().int().nullable().optional(),
	change_request: z.number().int().nullable().optional(),
	environment_feature_version: z.string().nullable().optional(),
});
const inPatchedWritableNestedFeatureState = z.strictObject({
	feature_state_value: inFeatureStateValue.optional(),
	multivariate_feature_state_values: z
		.array(inMultivariateFeatureStateValue)
		.optional(),
	identifier: z.string().optional(),
	enabled: z.boolean().optional(),
	live_from: z.string().nullable().optional(),
	feature: z.number().int().optional(),
	environment: z.number().int().nullable().optional(),
	identity: z.number().int().nullable().optional(),
	feature_segment: z.number().int().nullable().optional(),
	change_request: z.number().int().nullable().optional(),
	environment_feature_version: z.string().nullable().optional(),
});
const outNestedMultivariateFeatureOption = z.looseObject({
	id: numeric,
	uuid: z.string().nullish(),
	type: z.union([outType975Enum, outBlankEnum, outNullEnum]).nullish(),
	integer_value: numeric.nullable().nullish(),
	string_value: z.string().nullable().nullish(),
	boolean_value: z.boolean().nullable().nullish(),
	default_percentage_allocation: numeric.nullish(),
	key: z.string().nullable().nullish(),
});
const outFeatureStateSerializerSmall = z.looseObject({
	id: numeric,
	feature_state_value: z
		.union([z.string(), numeric, z.boolean()])
		.nullable()
		.nullish(),
	environment: numeric.nullable().nullish(),
	identity: numeric.nullable().nullish(),
	feature_segment: numeric.nullable().nullish(),
	enabled: z.boolean().nullish(),
});
const outCreateFeature = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	type: z.union([outTypeD77Enum, outBlankEnum]).nullish(),
	default_enabled: z.boolean().nullish(),
	initial_value: z.string().nullable().nullish(),
	created_date: z.string().nullish(),
	description: z.string().nullable().nullish(),
	tags: z.array(numeric).nullish(),
	multivariate_options: z.array(outNestedMultivariateFeatureOption).nullish(),
	is_archived: z.boolean().nullish(),
	owners: z.array(numeric).nullish(),
	group_owners: z.array(numeric).nullish(),
	uuid: z.string().nullish(),
	project: numeric.nullish(),
	environment_feature_state: outFeatureStateSerializerSmall
		.nullable()
		.nullish(),
	segment_feature_state: outFeatureStateSerializerSmall.nullable().nullish(),
	num_segment_overrides: numeric.nullish(),
	num_identity_overrides: numeric.nullable().nullish(),
	is_num_identity_overrides_complete: z.boolean().nullish(),
	is_server_key_only: z.boolean().nullish(),
	last_modified_in_any_environment: z.string().nullable().nullish(),
	last_modified_in_current_environment: z.string().nullable().nullish(),
});
const outCurrentBillingPeriod = z.looseObject({
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
});
const outBillingStatusEnum = z.string();
const outPaymentMethodEnum = z.string();
const outSubscription = z.looseObject({
	id: numeric,
	has_active_billing_periods: z.boolean().nullish(),
	current_billing_period: outCurrentBillingPeriod.nullable().nullish(),
	deleted_at: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	subscription_id: z.string().nullable().nullish(),
	subscription_date: z.string().nullable().nullish(),
	plan: z.string().nullable().nullish(),
	max_seats: numeric.nullish(),
	max_api_calls: numeric.nullish(),
	cancellation_date: z.string().nullable().nullish(),
	customer_id: z.string().nullable().nullish(),
	billing_status: z
		.union([outBillingStatusEnum, outBlankEnum, outNullEnum])
		.nullish(),
	payment_method: z
		.union([outPaymentMethodEnum, outBlankEnum, outNullEnum])
		.nullish(),
	notes: z.string().nullable().nullish(),
});
const outOrganisationSerializerFull = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	created_date: z.string().nullish(),
	webhook_notification_email: z.string().nullable().nullish(),
	num_seats: numeric.nullish(),
	subscription: outSubscription.nullish(),
	role: z.string().nullable().nullish(),
	persist_trait_data: z.boolean().nullish(),
	block_access_to_admin: z.boolean().nullish(),
	stop_serving_flags: z.boolean().nullish(),
	api_limit_restriction_enabled: z.boolean().nullish(),
	api_limit_grace_period_used: z.boolean().nullish(),
	overage_billing_eligible: z.boolean().nullish(),
	restrict_project_create_to_admin: z.boolean().nullish(),
	force_2fa: z.boolean().nullish(),
});
const outPaginatedOrganisationSerializerFullList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outOrganisationSerializerFull),
});
const outOrganisationAPIUsageNotification = z.looseObject({
	organisation_id: numeric.nullish(),
	percent_usage: numeric.nullish(),
	notified_at: z.string().nullish(),
});
const outPaginatedOrganisationAPIUsageNotificationList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outOrganisationAPIUsageNotification),
});
const outListUserPermissionGroupMembership = z.looseObject({
	id: numeric,
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	last_login: z.string().nullish(),
	group_admin: z.boolean().nullish(),
});
const outListUserPermissionGroup = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	users: z.array(outListUserPermissionGroupMembership).nullish(),
	is_default: z.boolean().nullish(),
	external_id: z.string().nullable().nullish(),
});
const outPaginatedListUserPermissionGroupList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outListUserPermissionGroup),
});
const outUserPermissionGroupMembership = z.looseObject({
	id: numeric.nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	last_login: z.string().nullable().nullish(),
	group_admin: z.boolean().nullish(),
});
const outUserPermissionGroupSerializerDetail = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	users: z.array(outUserPermissionGroupMembership).nullish(),
	is_default: z.boolean().nullish(),
	external_id: z.string().nullable().nullish(),
});
const outUserPermissionGroupSummary = z.looseObject({
	id: numeric,
	name: z.string().nullish(),
});
const outMetadataModelFieldRequirement = z.looseObject({
	content_type: numeric,
	object_id: numeric,
});
const outMetaDataModelField = z.looseObject({
	id: numeric.nullish(),
	field: numeric,
	content_type: numeric,
	is_required_for: z.array(outMetadataModelFieldRequirement).nullish(),
});
const outPaginatedMetaDataModelFieldList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outMetaDataModelField),
});
const outRole = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	organisation: numeric.nullish(),
	tags: z.array(numeric).nullish(),
});
const outPaginatedRoleList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outRole),
});
const outLabels = z.looseObject({
	client_application_name: z.string().nullable().nullish(),
	client_application_version: z.string().nullable().nullish(),
	user_agent: z.string().nullable().nullish(),
});
const outUsageData = z.looseObject({
	flags: numeric.nullish(),
	identities: numeric.nullish(),
	traits: numeric.nullish(),
	environment_document: numeric.nullish(),
	day: z.string().nullish(),
	labels: outLabels.nullable().nullish(),
	project_id: numeric.nullable().nullish(),
	environment_id: numeric.nullable().nullish(),
});
const outUsageTotalCount = z.looseObject({ count: numeric });
const outOrganisationWebhook = z.object({
	id: numeric,
	enabled: z.boolean().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
const outPaginatedOrganisationWebhookList = z.object({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outOrganisationWebhook),
});
const outProjectCreate = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	organisation: numeric,
	hide_disabled_flags: z.boolean().nullish(),
	enable_dynamo_db: z.boolean().nullish(),
	migration_status: z.string().nullish(),
	use_edge_identities: z.boolean().nullish(),
	prevent_flag_defaults: z.boolean().nullish(),
	enable_realtime_updates: z.boolean().nullish(),
	only_allow_lower_case_feature_names: z.boolean().nullish(),
	feature_name_regex: z.string().nullable().nullish(),
	show_edge_identity_overrides_for_feature: z.boolean().nullish(),
	stale_flags_limit_days: numeric.nullish(),
	edge_v2_migration_status: outEdgeV2MigrationStatusEnum.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	enforce_feature_owners: z.boolean().nullish(),
});
const inProjectCreate = z.strictObject({
	name: z.string().max(2000),
	organisation: z.number().int(),
	hide_disabled_flags: z.boolean().optional(),
	prevent_flag_defaults: z.boolean().optional(),
	only_allow_lower_case_feature_names: z.boolean().optional(),
	feature_name_regex: z.string().max(255).nullable().optional(),
	minimum_change_request_approvals: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	enforce_feature_owners: z.boolean().optional(),
});
const outProjectRetrieve = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	organisation: numeric,
	hide_disabled_flags: z.boolean().nullish(),
	enable_dynamo_db: z.boolean().nullish(),
	migration_status: z.string().nullish(),
	use_edge_identities: z.boolean().nullish(),
	prevent_flag_defaults: z.boolean().nullish(),
	enable_realtime_updates: z.boolean().nullish(),
	only_allow_lower_case_feature_names: z.boolean().nullish(),
	feature_name_regex: z.string().nullable().nullish(),
	show_edge_identity_overrides_for_feature: z.boolean().nullish(),
	stale_flags_limit_days: numeric.nullish(),
	edge_v2_migration_status: outEdgeV2MigrationStatusEnum.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	enforce_feature_owners: z.boolean().nullish(),
	max_segments_allowed: numeric.nullish(),
	max_features_allowed: numeric.nullish(),
	max_segment_overrides_allowed: numeric.nullish(),
	total_features: numeric.nullish(),
	total_segments: numeric.nullish(),
});
const outProjectUpdate = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	name: z.string(),
	organisation: numeric.nullish(),
	hide_disabled_flags: z.boolean().nullish(),
	enable_dynamo_db: z.boolean().nullish(),
	migration_status: z.string().nullish(),
	use_edge_identities: z.boolean().nullish(),
	prevent_flag_defaults: z.boolean().nullish(),
	enable_realtime_updates: z.boolean().nullish(),
	only_allow_lower_case_feature_names: z.boolean().nullish(),
	feature_name_regex: z.string().nullable().nullish(),
	show_edge_identity_overrides_for_feature: z.boolean().nullish(),
	stale_flags_limit_days: numeric.nullish(),
	edge_v2_migration_status: outEdgeV2MigrationStatusEnum.nullish(),
	minimum_change_request_approvals: numeric.nullable().nullish(),
	enforce_feature_owners: z.boolean().nullish(),
});
const inPatchedProjectUpdate = z.strictObject({
	name: z.string().max(2000).optional(),
	hide_disabled_flags: z.boolean().optional(),
	prevent_flag_defaults: z.boolean().optional(),
	only_allow_lower_case_feature_names: z.boolean().optional(),
	feature_name_regex: z.string().max(255).nullable().optional(),
	minimum_change_request_approvals: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	enforce_feature_owners: z.boolean().optional(),
});
const outProjectChangeRequestList = z.looseObject({
	id: numeric,
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullable().nullish(),
	user: numeric.nullable().nullish(),
	committed_at: z.string().nullable().nullish(),
	committed_by: numeric.nullable().nullish(),
	deleted_at: z.string().nullable().nullish(),
	live_from: z.string().nullable().nullish(),
});
const outPaginatedProjectChangeRequestListList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outProjectChangeRequestList),
});
const outChangeRequestApproval = z.looseObject({
	id: numeric.nullish(),
	user: numeric,
	approved_at: z.string().nullable().nullish(),
});
const outChangeRequestGroupAssignment = z.looseObject({ group: numeric });
const outSegmentRuleTypeEnum = z.string();
const outConditionOperatorEnum = z.string();
const outCondition = z.looseObject({
	id: numeric.nullish(),
	operator: outConditionOperatorEnum,
	property: z.string().nullable().nullish(),
	value: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
});
const outNestedSegmentRule = z.looseObject({
	id: numeric.nullish(),
	type: outSegmentRuleTypeEnum,
	conditions: z.array(outCondition).nullish(),
});
const outSegmentRule = z.looseObject({
	id: numeric.nullish(),
	type: outSegmentRuleTypeEnum,
	rules: z.array(outNestedSegmentRule).nullish(),
	conditions: z.array(outCondition).nullish(),
});
const outSegmentMembershipCount = z.looseObject({
	environment: numeric.nullish(),
	count: numeric,
	last_synced_at: z.string().nullish(),
});
const outSegmentCohort = z.looseObject({
	id: numeric.nullish(),
	environment: numeric,
	environment_name: z.string().nullish(),
	source_type: outSourceTypeEnum.nullish(),
	version: numeric.nullish(),
	deletion_requested_at: z.string().nullable().nullish(),
});
const outChangeRequestSegment = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric.nullish(),
	feature: numeric.nullable().nullish(),
	version_of: numeric.nullable().nullish(),
	rules: z.array(outSegmentRule),
	metadata: z.array(outMetadata).nullish(),
	membership_counts: z.array(outSegmentMembershipCount).nullish(),
	managed_by: z.union([outSegmentManagedByEnum, outBlankEnum]).nullish(),
	cohort: outSegmentCohort.nullable().nullish(),
	has_overrides: z.boolean().nullish(),
	change_request: numeric.nullable().nullish(),
});
const outProjectChangeRequest = z.looseObject({
	id: numeric.nullish(),
	approvals: z.array(outChangeRequestApproval).nullish(),
	committed_at: z.string().nullable().nullish(),
	committed_by: numeric.nullable().nullish(),
	created_at: z.string().nullish(),
	deleted_at: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	group_assignments: z.array(outChangeRequestGroupAssignment).nullish(),
	project_id: numeric.nullish(),
	segments: z.array(outChangeRequestSegment),
	title: z.string(),
	updated_at: z.string().nullish(),
	user: numeric.nullable().nullish(),
});
const inChangeRequestApproval = z.strictObject({ user: z.number().int() });
const inChangeRequestGroupAssignment = z.strictObject({
	group: z.number().int(),
});
const inSegmentRuleTypeEnum = z.enum(['ALL', 'ANY', 'NONE']);
const inConditionOperatorEnum = z.enum([
	'EQUAL',
	'GREATER_THAN',
	'LESS_THAN',
	'CONTAINS',
	'GREATER_THAN_INCLUSIVE',
	'LESS_THAN_INCLUSIVE',
	'NOT_CONTAINS',
	'NOT_EQUAL',
	'REGEX',
	'PERCENTAGE_SPLIT',
	'MODULO',
	'IS_SET',
	'IS_NOT_SET',
	'IN',
]);
const inCondition = z.strictObject({
	operator: inConditionOperatorEnum,
	property: z.string().max(1000).nullable().optional(),
	value: z.string().max(1000).nullable().optional(),
	description: z.string().nullable().optional(),
	delete: z.boolean().optional(),
});
const inNestedSegmentRule = z.strictObject({
	type: inSegmentRuleTypeEnum,
	conditions: z.array(inCondition).optional(),
	delete: z.boolean().optional(),
});
const inSegmentRule = z.strictObject({
	type: inSegmentRuleTypeEnum,
	rules: z.array(inNestedSegmentRule).optional(),
	conditions: z.array(inCondition).optional(),
	delete: z.boolean().optional(),
});
const inChangeRequestSegment = z.strictObject({
	name: z.string().max(2000),
	description: z.string().nullable().optional(),
	feature: z.number().int().nullable().optional(),
	version_of: z.number().int().nullable().optional(),
	rules: z.array(inSegmentRule),
	metadata: z.array(inMetadata).optional(),
	change_request: z.number().int().nullable().optional(),
});
const inProjectChangeRequest = z.strictObject({
	approvals: z.array(inChangeRequestApproval).optional(),
	description: z.string().nullable().optional(),
	group_assignments: z.array(inChangeRequestGroupAssignment).optional(),
	segments: z.array(inChangeRequestSegment),
	title: z.string().max(500),
	user: z.number().int().nullable().optional(),
});
const outSegment = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	project: numeric.nullish(),
	feature: numeric.nullable().nullish(),
	version_of: numeric.nullable().nullish(),
	rules: z.array(outSegmentRule),
	metadata: z.array(outMetadata).nullish(),
	membership_counts: z.array(outSegmentMembershipCount).nullish(),
	managed_by: z.union([outSegmentManagedByEnum, outBlankEnum]).nullish(),
	cohort: outSegmentCohort.nullable().nullish(),
	has_overrides: z.boolean().nullish(),
});
const outVersionChangeSet = z.looseObject({
	id: numeric.nullish(),
	feature: numeric.nullish(),
	live_from: z.string().nullable().nullish(),
	feature_states_to_update: z.array(z.json()).nullish(),
	feature_states_to_create: z.array(z.json()).nullish(),
	segment_ids_to_delete_overrides: z.array(numeric).nullish(),
});
const outConflict = z.looseObject({
	original_cr_id: numeric.nullish(),
	segment_id: numeric.nullish(),
	is_environment_default: z.boolean().nullish(),
	published_at: z.string().nullish(),
});
const outProjectChangeRequestRetrieve = z.looseObject({
	id: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	environment: numeric.nullable().nullish(),
	title: z.string().nullish(),
	description: z.string().nullable().nullish(),
	user: numeric.nullable().nullish(),
	committed_at: z.string().nullable().nullish(),
	committed_by: numeric.nullable().nullish(),
	deleted_at: z.string().nullable().nullish(),
	approvals: z.array(outChangeRequestApproval).nullish(),
	is_approved: z.boolean().nullish(),
	is_committed: z.string().nullish(),
	group_assignments: z.array(outChangeRequestGroupAssignment).nullish(),
	segments: z.array(outSegment).nullish(),
	change_sets: z.array(outVersionChangeSet).nullable().nullish(),
	conflicts: z.array(outConflict).nullish(),
});
const inPatchedProjectChangeRequest = z.strictObject({
	approvals: z.array(inChangeRequestApproval).optional(),
	description: z.string().nullable().optional(),
	group_assignments: z.array(inChangeRequestGroupAssignment).optional(),
	segments: z.array(inChangeRequestSegment).optional(),
	title: z.string().max(500).optional(),
	user: z.number().int().nullable().optional(),
});
const outStatus6d4Enum = z.string();
const outFeatureExport = z.looseObject({
	id: numeric,
	name: z.string().nullish(),
	environment_id: numeric.nullish(),
	status: outStatus6d4Enum.nullish(),
	created_at: z.string().nullish(),
});
const outPaginatedFeatureExportList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outFeatureExport),
});
const outFeatureHealthEventReasonTextBlock = z.looseObject({
	text: z.string(),
	title: z.string().nullish(),
});
const outFeatureHealthEventReasonUrlBlock = z.looseObject({
	url: z.string(),
	title: z.string().nullish(),
});
const outFeatureHealthEventReason = z.looseObject({
	text_blocks: z.array(outFeatureHealthEventReasonTextBlock),
	url_blocks: z.array(outFeatureHealthEventReasonUrlBlock),
});
const outFeatureHealthEventTypeEnum = z.string();
const outFeatureHealthEvent = z.looseObject({
	id: numeric.nullish(),
	created_at: z.string().nullish(),
	environment: numeric.nullable().nullish(),
	feature: numeric.nullish(),
	provider_name: z.string().nullable().nullish(),
	reason: outFeatureHealthEventReason.nullable(),
	type: outFeatureHealthEventTypeEnum.nullish(),
});
const outNameEnum = z.string();
const outFeatureHealthProvider = z.looseObject({
	created_by: z.string().nullish(),
	name: outNameEnum,
	project: numeric,
});
const outFeatureImportStrategyEnum = z.string();
const outFeatureImport = z.looseObject({
	id: numeric.nullish(),
	environment_id: numeric.nullish(),
	strategy: outFeatureImportStrategyEnum,
	status: outStatus6d4Enum.nullish(),
	created_at: z.string().nullish(),
});
const outPaginatedFeatureImportList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outFeatureImport),
});
const outFeatureFlagCodeReferencesRepositoryCount = z.looseObject({
	repository_url: z.string().nullish(),
	count: numeric,
	last_successful_repository_scanned_at: z.string().nullish(),
	last_feature_found_at: z.string().nullable().nullish(),
});
const outLifecycleStageEnum = z.string();
const outListFeature = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	type: z.union([outTypeD77Enum, outBlankEnum]).nullish(),
	default_enabled: z.boolean().nullish(),
	initial_value: z.string().nullable().nullish(),
	created_date: z.string().nullish(),
	description: z.string().nullable().nullish(),
	tags: z.array(numeric).nullish(),
	multivariate_options: z.array(outNestedMultivariateFeatureOption).nullish(),
	is_archived: z.boolean().nullish(),
	owners: z.array(numeric).nullish(),
	group_owners: z.array(numeric).nullish(),
	uuid: z.string().nullish(),
	project: numeric.nullish(),
	environment_feature_state: outFeatureStateSerializerSmall
		.nullable()
		.nullish(),
	segment_feature_state: outFeatureStateSerializerSmall.nullable().nullish(),
	num_segment_overrides: numeric.nullish(),
	num_identity_overrides: numeric.nullable().nullish(),
	is_num_identity_overrides_complete: z.boolean().nullish(),
	is_server_key_only: z.boolean().nullish(),
	last_modified_in_any_environment: z.string().nullable().nullish(),
	last_modified_in_current_environment: z.string().nullable().nullish(),
	metadata: z.array(outMetadata).nullish(),
	code_references_counts: z
		.array(outFeatureFlagCodeReferencesRepositoryCount)
		.nullish(),
	lifecycle_stage: outLifecycleStageEnum.nullish(),
});
const outPaginatedListFeatureList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outListFeature),
});
const inTypeD77Enum = z.enum(['STANDARD', 'MULTIVARIATE']);
const inNestedMultivariateFeatureOption = z.strictObject({
	type: z.union([inType975Enum, inBlankEnum, inNullEnum]).optional(),
	integer_value: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	string_value: z.string().max(20000).nullable().optional(),
	boolean_value: z.boolean().nullable().optional(),
	default_percentage_allocation: z.number().min(0).max(100).optional(),
});
const inListFeature = z.strictObject({
	name: z.string().max(2000),
	type: z.union([inTypeD77Enum, inBlankEnum]).optional(),
	default_enabled: z.boolean().optional(),
	initial_value: z.string().max(20000).nullable().optional(),
	description: z.string().nullable().optional(),
	tags: z.array(z.number().int()).optional(),
	multivariate_options: z.array(inNestedMultivariateFeatureOption).optional(),
	is_archived: z.boolean().optional(),
	owners: z.array(z.number().int()).optional(),
	group_owners: z.array(z.number().int()).optional(),
	is_server_key_only: z.boolean().optional(),
	metadata: z.array(inMetadata).optional(),
});
const outVcsProviderEnum = z.string();
const outCodeReferenceDetail = z.looseObject({
	file_path: z.string().nullish(),
	line_number: numeric.nullish(),
	scanned_at: z.string().nullish(),
	vcs_provider: outVcsProviderEnum.nullish(),
	repository_url: z.string().nullish(),
	revision: z.string().nullish(),
	permalink: z.string().nullish(),
});
const outFeatureFlagCodeReferencesRepositorySummary = z.looseObject({
	repository_url: z.string().nullish(),
	vcs_provider: outVcsProviderEnum.nullish(),
	revision: z.string().nullish(),
	last_successful_repository_scanned_at: z.string().nullish(),
	last_feature_found_at: z.string().nullable().nullish(),
	code_references: z.array(outCodeReferenceDetail).nullish(),
});
const outFeatureExternalResourceTypeEnum = z.string();
const outFeatureExternalResource = z.looseObject({
	id: numeric.nullish(),
	url: z.string().nullish(),
	type: outFeatureExternalResourceTypeEnum,
	metadata: z.json().nullable().nullish(),
	feature: numeric.nullish(),
});
const outPaginatedFeatureExternalResourceList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outFeatureExternalResource),
});
const outMultivariateFeatureOption = z.looseObject({
	id: numeric.nullish(),
	uuid: z.string().nullish(),
	type: z.union([outType975Enum, outBlankEnum, outNullEnum]).nullish(),
	integer_value: numeric.nullable().nullish(),
	string_value: z.string().nullable().nullish(),
	boolean_value: z.boolean().nullable().nullish(),
	default_percentage_allocation: numeric.nullish(),
	key: z.string().nullable().nullish(),
	feature: numeric,
});
const outPaginatedMultivariateFeatureOptionList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outMultivariateFeatureOption),
});
const inMultivariateFeatureOption = z.strictObject({
	type: z.union([inType975Enum, inBlankEnum, inNullEnum]).optional(),
	integer_value: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	string_value: z.string().max(20000).nullable().optional(),
	boolean_value: z.boolean().nullable().optional(),
	default_percentage_allocation: z.number().min(0).max(100).optional(),
	key: z.string().max(255).nullable().optional(),
	feature: z.number().int(),
});
const inPatchedMultivariateFeatureOption = z.strictObject({
	type: z.union([inType975Enum, inBlankEnum, inNullEnum]).optional(),
	integer_value: z
		.number()
		.int()
		.min(-2147483648)
		.max(2147483647)
		.nullable()
		.optional(),
	string_value: z.string().max(20000).nullable().optional(),
	boolean_value: z.boolean().nullable().optional(),
	default_percentage_allocation: z.number().min(0).max(100).optional(),
	key: z.string().max(255).nullable().optional(),
	feature: z.number().int().optional(),
});
const outUpdateFeature = z.looseObject({
	id: numeric,
	name: z.string().nullish(),
	type: z.union([outTypeD77Enum, outBlankEnum]).nullish(),
	default_enabled: z.boolean().nullish(),
	initial_value: z.string().nullable().nullish(),
	created_date: z.string().nullish(),
	description: z.string().nullable().nullish(),
	tags: z.array(numeric).nullish(),
	multivariate_options: z.array(outNestedMultivariateFeatureOption).nullish(),
	is_archived: z.boolean().nullish(),
	owners: z.array(numeric).nullish(),
	group_owners: z.array(numeric).nullish(),
	uuid: z.string().nullish(),
	project: numeric.nullish(),
	environment_feature_state: outFeatureStateSerializerSmall
		.nullable()
		.nullish(),
	segment_feature_state: outFeatureStateSerializerSmall.nullable().nullish(),
	num_segment_overrides: numeric.nullish(),
	num_identity_overrides: numeric.nullable().nullish(),
	is_num_identity_overrides_complete: z.boolean().nullish(),
	is_server_key_only: z.boolean().nullish(),
	last_modified_in_any_environment: z.string().nullable().nullish(),
	last_modified_in_current_environment: z.string().nullable().nullish(),
	metadata: z.array(outMetadata).nullish(),
	code_references_counts: z
		.array(outFeatureFlagCodeReferencesRepositoryCount)
		.nullish(),
	lifecycle_stage: outLifecycleStageEnum.nullish(),
});
const inPatchedUpdateFeature = z.strictObject({
	type: z.union([inTypeD77Enum, inBlankEnum]).optional(),
	description: z.string().nullable().optional(),
	tags: z.array(z.number().int()).optional(),
	multivariate_options: z.array(inNestedMultivariateFeatureOption).optional(),
	is_archived: z.boolean().optional(),
	is_server_key_only: z.boolean().optional(),
	metadata: z.array(inMetadata).optional(),
});
const outFeatureEvaluationData = z.looseObject({
	day: z.string().nullish(),
	count: numeric,
	labels: outLabels.nullable().nullish(),
});
const outMetadataFieldTypeEnum = z.string();
const outMetadataModelFieldNested = z.looseObject({
	id: numeric.nullish(),
	content_type: numeric,
	is_required_for: z.array(outMetadataModelFieldRequirement).nullish(),
});
const outMetadataField = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	type: outMetadataFieldTypeEnum.nullish(),
	description: z.string().nullable().nullish(),
	organisation: numeric,
	project: numeric.nullable().nullish(),
	model_fields: z.array(outMetadataModelFieldNested).nullish(),
});
const outPaginatedMetadataFieldList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outMetadataField),
});
const outReleasePipeline = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	project: numeric.nullish(),
	description: z.string().nullable().nullish(),
	stages_count: numeric.nullish(),
	published_at: z.string().nullable().nullish(),
	published_by: numeric.nullable().nullish(),
	features: z.array(numeric).nullish(),
});
const outPaginatedReleasePipelineList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outReleasePipeline),
});
const outTriggerTypeEnum = z.string();
const outStageTrigger = z.looseObject({
	id: numeric,
	trigger_type: outTriggerTypeEnum.nullish(),
	trigger_body: z.json().nullable().nullish(),
});
const outActionTypeEnum = z.string();
const outStageAction = z.looseObject({
	id: numeric,
	action_type: outActionTypeEnum.nullish(),
	action_body: z.json().nullable().nullish(),
});
const outPipelineStage = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	pipeline: numeric.nullish(),
	environment: numeric.nullish(),
	order: numeric.nullish(),
	trigger: outStageTrigger.nullish(),
	actions: z.array(outStageAction).nullish(),
	features: z.string().nullish(),
});
const outReleasePipelineDetail = z.looseObject({
	id: numeric.nullish(),
	name: z.string(),
	project: numeric.nullish(),
	description: z.string().nullable().nullish(),
	stages_count: numeric.nullish(),
	published_at: z.string().nullable().nullish(),
	published_by: numeric.nullable().nullish(),
	features: z.array(numeric).nullish(),
	stages: z.array(outPipelineStage),
	completed_features: z.string().nullish(),
});
const outPaginatedSegmentList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outSegment),
});
const inSegment = z.strictObject({
	name: z.string().max(2000),
	description: z.string().nullable().optional(),
	feature: z.number().int().nullable().optional(),
	version_of: z.number().int().nullable().optional(),
	rules: z.array(inSegmentRule),
	metadata: z.array(inMetadata).optional(),
});
const inPatchedSegment = z.strictObject({
	name: z.string().max(2000).optional(),
	description: z.string().nullable().optional(),
	feature: z.number().int().nullable().optional(),
	version_of: z.number().int().nullable().optional(),
	rules: z.array(inSegmentRule).optional(),
	metadata: z.array(inMetadata).optional(),
});
const outSegmentAssociatedFeatureState = z.looseObject({
	id: numeric.nullish(),
	feature: numeric,
	environment: numeric.nullable().nullish(),
});
const inCloneSegment = z.strictObject({ name: z.string().max(2000) });
const outSegmentMember = z.looseObject({
	identifier: z.string().nullish(),
	identity_key: z.string().nullish(),
	traits: z.json().nullish(),
});
const outSegmentMembersResponse = z.looseObject({
	results: z.array(outSegmentMember),
	next_cursor: z.string().nullable(),
});
const outTagTypeEnum = z.string();
const outTag = z.looseObject({
	id: numeric.nullish(),
	label: z.string(),
	color: z.string().nullish(),
	description: z.string().nullable().nullish(),
	project: numeric.nullish(),
	uuid: z.string().nullish(),
	is_permanent: z.boolean().nullish(),
	is_system_tag: z.boolean().nullish(),
	type: outTagTypeEnum.nullish(),
});
const outPaginatedTagList = z.looseObject({
	count: numeric,
	next: z.string().nullable().nullish(),
	previous: z.string().nullable().nullish(),
	results: z.array(outTag),
});
const inTag = z.strictObject({
	label: z.string().max(100),
	color: z.string().max(10).optional(),
	description: z.string().max(512).nullable().optional(),
	is_permanent: z.boolean().optional(),
});
const inPatchedTag = z.strictObject({
	label: z.string().max(100).optional(),
	color: z.string().max(10).optional(),
	description: z.string().max(512).nullable().optional(),
	is_permanent: z.boolean().optional(),
});
export const flagsmithEndpointInputSchemas = {
	'audit.list': z.strictObject({
		environments: z.array(z.number().int().min(0)).optional(),
		is_organisation_level: z.boolean().nullable().optional(),
		is_system_event: z.boolean().nullable().optional(),
		organisation: z.number().int().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project: z.number().int().optional(),
		search: z.string().min(3).max(256).optional(),
	}),
	'audit.get': z.strictObject({ id: z.number().int() }),
	'versions.get': z.strictObject({ id: pathId }),
	'environments.list': z.strictObject({
		page: z.number().int().optional(),
		project: z.number().int(),
	}),
	'environments.create': z.strictObject({ body: inCreateEnvironment }),
	'environments.get': z.strictObject({ environmentKey: pathId }),
	'environments.update': z.strictObject({
		environmentKey: pathId,
		body: inPatchedUpdateEnvironment,
	}),
	'environments.remove': z.strictObject({ environmentKey: pathId }),
	'environments.clone': z.strictObject({
		environmentKey: pathId,
		body: inCloneEnvironment,
	}),
	'environments.permissionDefinitions': z.strictObject({
		page: z.int().positive().optional(),
	}),
	'environments.traitKeys': z.strictObject({ environmentKey: pathId }),
	'cohorts.list': z.strictObject({ environmentKey: pathId }),
	'cohorts.create': z.strictObject({ environmentKey: pathId, body: inCohort }),
	'cohorts.get': z.strictObject({
		cohort_id: z.number().int(),
		environmentKey: pathId,
	}),
	'cohorts.update': z.strictObject({
		cohort_id: z.number().int(),
		environmentKey: pathId,
		body: inPatchedCohort,
	}),
	'experimentMetrics.list': z.strictObject({
		environmentKey: pathId,
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'experimentMetrics.get': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
	}),
	'experiments.list': z.strictObject({
		environmentKey: pathId,
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		q: z.string().optional(),
		status: z.string().optional(),
	}),
	'experimentTargets.list': z.strictObject({
		environmentKey: pathId,
		experiment_experiment_id: pathId,
	}),
	'experimentTargets.get': z.strictObject({
		environmentKey: pathId,
		experiment_experiment_id: pathId,
		id: pathId,
	}),
	'experiments.get': z.strictObject({
		environmentKey: pathId,
		experiment_id: z.number().int(),
	}),
	'experiments.exposures': z.strictObject({
		environmentKey: pathId,
		experiment_id: z.number().int(),
	}),
	'experiments.results': z.strictObject({
		environmentKey: pathId,
		experiment_id: z.number().int(),
	}),
	'experiments.allResults': z.strictObject({
		environmentKey: pathId,
		feature: z.string(),
	}),
	'features.dependencies': z.strictObject({
		environmentKey: pathId,
		feature_id: z.number().int(),
	}),
	'features.dependents': z.strictObject({
		environmentKey: pathId,
		feature_id: z.number().int(),
	}),
	'environmentFlags.createOverride': z.strictObject({
		environmentKey: pathId,
		feature_pk: z.number().int(),
		body: inCustomCreateSegmentOverrideFeatureState,
	}),
	'environmentFlags.list': z.strictObject({
		anyIdentity: z.string().optional(),
		environmentKey: pathId,
		feature: z.number().int().optional(),
		feature_name: z.string().optional(),
		page: z.number().int().optional(),
	}),
	'environmentFlags.create': z.strictObject({
		environmentKey: pathId,
		body: inFeatureStateSerializerBasic,
	}),
	'environmentFlags.get': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
	}),
	'environmentFlags.update': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
		body: inPatchedFeatureStateSerializerCreate,
	}),
	'environmentFlags.remove': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
	}),
	'identities.list': z.strictObject({
		environmentKey: pathId,
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
	}),
	'overrides.list': z.strictObject({
		anyIdentity: z.string().optional(),
		environmentKey: pathId,
		feature: z.number().int().optional(),
		feature_name: z.string().optional(),
		identity_pk: pathId,
		page: z.number().int().optional(),
	}),
	'overrides.create': z.strictObject({
		environmentKey: pathId,
		identity_pk: pathId,
		body: inFeatureStateSerializerBasic,
	}),
	'overrides.get': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
		identity_pk: pathId,
	}),
	'overrides.update': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
		identity_pk: pathId,
		body: inPatchedFeatureStateSerializerCreate,
	}),
	'overrides.remove': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
		identity_pk: pathId,
	}),
	'overrides.all': z.strictObject({
		environmentKey: pathId,
		identity_pk: pathId,
	}),
	'traits.list': z.strictObject({
		environmentKey: pathId,
		identity_pk: z.number().int(),
		page: z.number().int().optional(),
	}),
	'traits.get': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
		identity_pk: z.number().int(),
	}),
	'identities.get': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
	}),
	'environments.changes': z.strictObject({
		committed: z.boolean().nullable().optional(),
		environmentKey: pathId,
		feature_id: z.number().int().optional(),
		live_from_after: z.string().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		search: z.string().min(1).optional(),
		segment_id: z.number().int().optional(),
	}),
	'environments.metrics': z.strictObject({
		environmentKey: pathId,
		page: z.number().int().optional(),
	}),
	'environmentHooks.list': z.strictObject({ environmentKey: pathId }),
	'environmentHooks.remove': z.strictObject({
		environmentKey: pathId,
		id: z.number().int(),
	}),
	'versions.list': z.strictObject({
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
	}),
	'versions.create': z.strictObject({
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		body: inEnvironmentFeatureVersionCreate,
	}),
	'versionStates.list': z.strictObject({
		environment_feature_version_pk: z.uuid(),
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
	}),
	'versionStates.create': z.strictObject({
		environment_feature_version_pk: z.uuid(),
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		body: inCustomEnvironmentFeatureVersionFeatureState,
	}),
	'versionStates.update': z.strictObject({
		environment_feature_version_pk: z.uuid(),
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		id: z.number().int(),
		body: inPatchedCustomEnvironmentFeatureVersionFeatureState,
	}),
	'versionStates.remove': z.strictObject({
		environment_feature_version_pk: z.uuid(),
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		id: z.number().int(),
	}),
	'versions.remove': z.strictObject({
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		id: pathId,
	}),
	'versions.publish': z.strictObject({
		environment_pk: z.number().int(),
		feature_pk: z.number().int(),
		id: pathId,
		body: inEnvironmentFeatureVersionPublish,
	}),
	'environments.byUuid': z.strictObject({ uuid: pathId }),
	'featureSegments.list': z.strictObject({
		environment: z.number().int(),
		feature: z.number().int(),
		page: z.number().int().optional(),
	}),
	'featureSegments.create': z.strictObject({ body: inFeatureSegmentCreate }),
	'featureSegments.get': z.strictObject({ id: z.number().int() }),
	'featureSegments.remove': z.strictObject({ id: z.number().int() }),
	'featureSegments.byUuid': z.strictObject({ uuid: pathId }),
	'featureStates.list': z.strictObject({
		environment: z.number().int(),
		feature: z.number().int().optional(),
		feature_segment: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'featureStates.create': z.strictObject({
		body: inWritableNestedFeatureState,
	}),
	'featureStates.update': z.strictObject({
		id: z.number().int(),
		body: inPatchedWritableNestedFeatureState,
	}),
	'featureStates.byUuid': z.strictObject({ uuid: pathId }),
	'features.byUuid': z.strictObject({ uuid: pathId }),
	'organisations.list': z.strictObject({ page: z.number().int().optional() }),
	'organisations.usageNotifications': z.strictObject({
		organisation_pk: z.number().int(),
		page: z.number().int().optional(),
	}),
	'groups.list': z.strictObject({
		organisation_pk: z.number().int(),
		page: z.number().int().optional(),
	}),
	'groups.get': z.strictObject({
		id: z.number().int(),
		organisation_pk: z.number().int(),
	}),
	'groups.summaries': z.strictObject({ organisation_pk: z.number().int() }),
	'metadataFields.list': z.strictObject({
		organisation_pk: pathId,
		page: z.number().int().optional(),
	}),
	'metadataFields.get': z.strictObject({
		id: z.number().int(),
		organisation_pk: pathId,
	}),
	'roles.list': z.strictObject({
		organisation_pk: pathId,
		page: z.number().int().optional(),
	}),
	'roles.get': z.strictObject({ id: pathId, organisation_pk: pathId }),
	'organisations.usage': z.strictObject({
		client_application_name: z.string().nullable().optional(),
		client_application_version: z.string().nullable().optional(),
		environment_id: z.number().int().optional(),
		group_by: z.string().nullable().optional(),
		organisation_pk: z.number().int(),
		period: z.string().nullable().optional(),
		project_id: z.number().int().optional(),
		user_agent: z.string().nullable().optional(),
	}),
	'organisations.totalUsage': z.strictObject({
		organisation_pk: z.number().int(),
	}),
	'auditHooks.list': z.strictObject({
		organisation_pk: z.number().int(),
		page: z.number().int().optional(),
	}),
	'auditHooks.get': z.strictObject({
		id: z.number().int(),
		organisation_pk: z.number().int(),
	}),
	'auditHooks.remove': z.strictObject({
		id: z.number().int(),
		organisation_pk: z.number().int(),
	}),
	'organisations.get': z.strictObject({ id: z.number().int() }),
	'organisations.projects': z.strictObject({ id: z.number().int() }),
	'organisations.byUuid': z.strictObject({ uuid: pathId }),
	'projects.list': z.strictObject({}),
	'projects.create': z.strictObject({ body: inProjectCreate }),
	'projects.get': z.strictObject({ id: z.number().int() }),
	'projects.update': z.strictObject({
		id: z.number().int(),
		body: inPatchedProjectUpdate,
	}),
	'projects.remove': z.strictObject({ id: z.number().int() }),
	'projects.environments': z.strictObject({ id: z.number().int() }),
	'projects.permissionDefinitions': z.strictObject({}),
	'changes.list': z.strictObject({
		committed: z.boolean().nullable().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project_pk: pathId,
		search: z.string().min(1).optional(),
		segment_id: z.number().int().optional(),
	}),
	'changes.create': z.strictObject({
		project_pk: pathId,
		body: inProjectChangeRequest,
	}),
	'changes.get': z.strictObject({ id: pathId, project_pk: pathId }),
	'changes.update': z.strictObject({
		id: pathId,
		project_pk: pathId,
		body: inPatchedProjectChangeRequest,
	}),
	'changes.remove': z.strictObject({ id: pathId, project_pk: pathId }),
	'features.exports': z.strictObject({
		page: z.number().int().optional(),
		project_pk: z.number().int(),
	}),
	'features.healthEvents': z.strictObject({ project_pk: pathId }),
	'features.healthProviders': z.strictObject({ project_pk: z.number().int() }),
	'features.imports': z.strictObject({
		page: z.number().int().optional(),
		project_pk: z.number().int(),
	}),
	'features.list': z.strictObject({
		environment: z.number().int().optional(),
		group_owners: z.string().min(1).optional(),
		identity: z.string().min(1).optional(),
		is_archived: z.boolean().optional(),
		is_enabled: z.boolean().nullable().optional(),
		lifecycle_stage: z
			.enum([
				'new',
				'live',
				'stale',
				'permanent',
				'needs_monitoring',
				'to_remove',
			])
			.optional(),
		owners: z.string().min(1).optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project_pk: z.number().int(),
		search: z.string().min(1).optional(),
		segment: z.number().int().optional(),
		sort_direction: z.enum(['ASC', 'DESC']).optional(),
		sort_field: z.enum(['created_date', 'name']).optional(),
		tag_strategy: z.enum(['UNION', 'INTERSECTION']).optional(),
		tags: z.string().min(1).optional(),
		type: z.enum(['STANDARD', 'MULTIVARIATE']).optional(),
		value_search: z.string().min(1).optional(),
	}),
	'features.create': z.strictObject({
		project_pk: z.number().int(),
		body: inListFeature,
	}),
	'features.codeReferences': z.strictObject({
		feature_pk: z.number().int(),
		project_pk: z.number().int(),
	}),
	'externalResources.list': z.strictObject({
		feature_pk: z.number().int(),
		page: z.number().int().optional(),
		project_pk: pathId,
	}),
	'externalResources.get': z.strictObject({
		feature_pk: z.number().int(),
		id: z.number().int(),
		project_pk: pathId,
	}),
	'multivariateOptions.list': z.strictObject({
		feature_pk: z.number().int(),
		page: z.number().int().optional(),
		project_pk: pathId,
	}),
	'multivariateOptions.create': z.strictObject({
		feature_pk: z.number().int(),
		project_pk: pathId,
		body: inMultivariateFeatureOption,
	}),
	'multivariateOptions.get': z.strictObject({
		feature_pk: z.number().int(),
		id: z.number().int(),
		project_pk: pathId,
	}),
	'multivariateOptions.update': z.strictObject({
		feature_pk: z.number().int(),
		id: z.number().int(),
		project_pk: pathId,
		body: inPatchedMultivariateFeatureOption,
	}),
	'multivariateOptions.remove': z.strictObject({
		feature_pk: z.number().int(),
		id: z.number().int(),
		project_pk: pathId,
	}),
	'features.get': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'features.update': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
		body: inPatchedUpdateFeature,
	}),
	'features.remove': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'features.evaluations': z.strictObject({
		client_application_name: z.string().nullable().optional(),
		client_application_version: z.string().nullable().optional(),
		environment_id: z.number().int(),
		id: z.number().int(),
		period: z.number().int().optional(),
		project_pk: z.number().int(),
		user_agent: z.string().nullable().optional(),
	}),
	'projectMetadata.list': z.strictObject({
		entity: z.enum(['feature', 'segment', 'environment']).optional(),
		include_organisation: z.boolean().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project_pk: pathId,
	}),
	'projectMetadata.get': z.strictObject({
		id: z.number().int(),
		project_pk: pathId,
	}),
	'pipelines.list': z.strictObject({
		ordering: z.string().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project_pk: pathId,
	}),
	'pipelines.get': z.strictObject({ id: pathId, project_pk: pathId }),
	'segments.list': z.strictObject({
		identity: z.string().min(1).optional(),
		include_feature_specific: z.boolean().optional(),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		project_pk: z.number().int(),
		q: z.string().min(1).optional(),
	}),
	'segments.create': z.strictObject({
		project_pk: z.number().int(),
		body: inSegment,
	}),
	'segments.get': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'segments.update': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
		body: inPatchedSegment,
	}),
	'segments.remove': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'segments.features': z.strictObject({
		environment: z.number().int().optional(),
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'segments.clone': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
		body: inCloneSegment,
	}),
	'segments.members': z.strictObject({
		cursor: z.string().min(1).optional(),
		environment: z.number().int(),
		id: z.number().int(),
		limit: z.number().int().min(1).max(200).optional(),
		project_pk: z.number().int(),
		q: z.string().min(1).optional(),
	}),
	'tags.list': z.strictObject({
		page: z.number().int().optional(),
		project_pk: z.number().int(),
	}),
	'tags.create': z.strictObject({ project_pk: z.number().int(), body: inTag }),
	'tags.get': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'tags.update': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
		body: inPatchedTag,
	}),
	'tags.remove': z.strictObject({
		id: z.number().int(),
		project_pk: z.number().int(),
	}),
	'tags.byUuid': z.strictObject({ project_pk: z.number().int(), uuid: pathId }),
	'projects.byUuid': z.strictObject({ uuid: pathId }),
	'segments.byUuid': z.strictObject({ uuid: pathId }),
};
export const flagsmithEndpointOutputSchemas = {
	'audit.list': outPaginatedAuditLogListList,
	'audit.get': outAuditLogRetrieve,
	'versions.get': outEnvironmentFeatureVersionRetrieve,
	'environments.list': outPaginatedEnvironmentSerializerWithMetadataList,
	'environments.create': outCreateEnvironment,
	'environments.get': outEnvironmentRetrieveSerializerWithMetadata,
	'environments.update': outUpdateEnvironment,
	'environments.remove': z.null(),
	'environments.clone': outCloneEnvironment,
	// The live view returns an array. Swagger also describes a paginated form.
	'environments.permissionDefinitions': z.union([
		z.array(permissionDefinition),
		z.object({
			count: numeric,
			next: z.string().nullish(),
			previous: z.string().nullish(),
			results: z.array(permissionDefinition),
		}),
	]),
	'environments.traitKeys': outTraitKeys,
	'cohorts.list': z.array(outCohort),
	'cohorts.create': outCohort,
	'cohorts.get': outCohort,
	'cohorts.update': outCohort,
	'experimentMetrics.list': outPaginatedMetricList,
	'experimentMetrics.get': outMetric,
	'experiments.list': outPaginatedExperimentListList,
	'experimentTargets.list': z.array(outExperimentMetric),
	'experimentTargets.get': outExperimentMetric,
	'experiments.get': outExperimentDetail,
	'experiments.exposures': outExperiment,
	'experiments.results': outExperiment,
	'experiments.allResults': outExperimentResults,
	'features.dependencies': outDependencyList,
	'features.dependents': outDependencyList,
	'environmentFlags.createOverride': outCustomCreateSegmentOverrideFeatureState,
	'environmentFlags.list':
		outPaginatedFeatureStateSerializerWithIdentityList.extend({
			results: z.array(
				outFeatureStateSerializerWithIdentity.extend({
					identity: outIdentity.nullable(),
				}),
			),
		}),
	'environmentFlags.create': outFeatureStateSerializerBasic,
	'environmentFlags.get': outFeatureStateSerializerBasic,
	'environmentFlags.update': outFeatureStateSerializerCreate,
	'environmentFlags.remove': z.null(),
	'identities.list': outPaginatedIdentityList,
	'overrides.list': outPaginatedFeatureStateSerializerWithIdentityList,
	'overrides.create': outFeatureStateSerializerBasic,
	'overrides.get': outFeatureStateSerializerBasic,
	'overrides.update': outFeatureStateSerializerCreate,
	'overrides.remove': z.null(),
	'overrides.all': z.array(evaluatedState),
	'traits.list': outPaginatedTraitList,
	'traits.get': outTrait,
	'identities.get': outIdentity,
	'environments.changes': z.looseObject({
		count: numeric,
		next: z.string().nullish(),
		previous: z.string().nullish(),
		results: z.array(outChangeRequestList),
	}),
	'environments.metrics': outPaginatedEnvironmentMetricsList,
	'environmentHooks.list': z.array(outWebhook),
	'environmentHooks.remove': z.null(),
	'versions.list': outPaginatedEnvironmentFeatureVersionList,
	'versions.create': outEnvironmentFeatureVersionCreate,
	'versionStates.list': z.array(outCustomEnvironmentFeatureVersionFeatureState),
	'versionStates.create': outCustomEnvironmentFeatureVersionFeatureState,
	'versionStates.update': outCustomEnvironmentFeatureVersionFeatureState,
	'versionStates.remove': z.null(),
	'versions.remove': z.null(),
	'versions.publish': outEnvironmentFeatureVersionPublish,
	'environments.byUuid': outEnvironmentSerializerWithMetadata,
	'featureSegments.list': outPaginatedFeatureSegmentListList,
	'featureSegments.create': outFeatureSegmentCreate,
	'featureSegments.get': outFeatureSegmentList,
	'featureSegments.remove': z.null(),
	'featureSegments.byUuid': outFeatureSegmentList,
	'featureStates.list': outPaginatedWritableNestedFeatureStateList,
	'featureStates.create': outWritableNestedFeatureState,
	'featureStates.update': outWritableNestedFeatureState,
	'featureStates.byUuid': outWritableNestedFeatureState,
	'features.byUuid': outCreateFeature,
	'organisations.list': outPaginatedOrganisationSerializerFullList,
	'organisations.usageNotifications':
		outPaginatedOrganisationAPIUsageNotificationList,
	'groups.list': outPaginatedListUserPermissionGroupList,
	'groups.get': outUserPermissionGroupSerializerDetail,
	'groups.summaries': z.array(outUserPermissionGroupSummary),
	'metadataFields.list': outPaginatedMetaDataModelFieldList,
	'metadataFields.get': outMetaDataModelField,
	'roles.list': outPaginatedRoleList,
	'roles.get': outRole,
	'organisations.usage': z.array(outUsageData),
	'organisations.totalUsage': outUsageTotalCount,
	'auditHooks.list': outPaginatedOrganisationWebhookList,
	'auditHooks.get': outOrganisationWebhook,
	'auditHooks.remove': z.null(),
	'organisations.get': outOrganisationSerializerFull,
	'organisations.projects': z.array(outProjectList),
	'organisations.byUuid': outOrganisationSerializerFull,
	'projects.list': z.array(outProjectList),
	'projects.create': outProjectCreate,
	'projects.get': outProjectRetrieve,
	'projects.update': outProjectUpdate,
	'projects.remove': z.null(),
	'projects.environments': z.array(outEnvironmentSerializerLight),
	'projects.permissionDefinitions': z.array(permissionDefinition),
	'changes.list': outPaginatedProjectChangeRequestListList,
	'changes.create': outProjectChangeRequest,
	'changes.get': outProjectChangeRequestRetrieve,
	'changes.update': outProjectChangeRequest,
	'changes.remove': z.null(),
	'features.exports': outPaginatedFeatureExportList,
	'features.healthEvents': z.array(outFeatureHealthEvent),
	'features.healthProviders': z.array(outFeatureHealthProvider),
	'features.imports': outPaginatedFeatureImportList,
	'features.list': outPaginatedListFeatureList,
	'features.create': outListFeature,
	'features.codeReferences': outFeatureFlagCodeReferencesRepositorySummary,
	'externalResources.list': outPaginatedFeatureExternalResourceList,
	'externalResources.get': outFeatureExternalResource,
	'multivariateOptions.list': outPaginatedMultivariateFeatureOptionList,
	'multivariateOptions.create': outMultivariateFeatureOption,
	'multivariateOptions.get': outMultivariateFeatureOption,
	'multivariateOptions.update': outMultivariateFeatureOption,
	'multivariateOptions.remove': z.null(),
	'features.get': outListFeature,
	'features.update': outUpdateFeature,
	'features.remove': z.null(),
	'features.evaluations': z.array(outFeatureEvaluationData),
	'projectMetadata.list': outPaginatedMetadataFieldList,
	'projectMetadata.get': outMetadataField,
	'pipelines.list': outPaginatedReleasePipelineList,
	'pipelines.get': outReleasePipelineDetail,
	'segments.list': outPaginatedSegmentList,
	'segments.create': outSegment,
	'segments.get': outSegment,
	'segments.update': outSegment,
	'segments.remove': z.null(),
	'segments.features': z.array(outSegmentAssociatedFeatureState),
	'segments.clone': outSegment,
	'segments.members': outSegmentMembersResponse,
	'tags.list': outPaginatedTagList,
	'tags.create': outTag,
	'tags.get': outTag,
	'tags.update': outTag,
	'tags.remove': z.null(),
	'tags.byUuid': outTag,
	'projects.byUuid': outProjectList,
	'segments.byUuid': outSegment,
};
