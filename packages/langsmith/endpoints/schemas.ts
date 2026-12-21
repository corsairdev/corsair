import { z } from 'zod';

const id = z.guid();
const ids = z.array(id).nonempty();
const text = z.string().min(1);
const labels = z.array(text).nonempty();
const timestamp = z.iso.datetime({ offset: true });
const json = z.record(z.string(), z.json());
const page = {
	offset: z.int().nonnegative().optional(),
	limit: z.int().min(1).max(100).optional(),
};
const named = { name: text.optional(), name_contains: text.optional() };
const sorted = { sort_by_desc: z.boolean().optional() };
const type = z.enum(['PROJECT', 'EXPERIMENT', 'AGENT']);
const dataType = z.enum(['kv', 'llm', 'chat']);
export const projectList = z.strictObject({
	...named,
	id: ids.optional(),
	type: z.array(type).optional(),
	reference_dataset_id: ids.optional(),
	include_stats: z.boolean().optional(),
	cursor: text.optional(),
	page_size: z.int().min(1).max(100).optional(),
});
export const projectId = z.strictObject({ session_id: id });
export const projectGet = projectId.extend({
	include_stats: z.boolean().optional(),
	stats_start_time: timestamp.optional(),
});
export const projectCreate = z.strictObject({
	name: text,
	description: z.string().optional(),
	default_dataset_id: id.optional(),
});
export const projectUpdate = projectId
	.extend({
		name: text.optional(),
		description: z.string().nullable().optional(),
	})
	.refine((v) => v.name !== undefined || v.description !== undefined);
const metric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
]);
export const project = z.object({
	id,
	name: z.string(),
	tenant_id: id,
	type,
	start_time: text,
	end_time: text.nullish(),
	description: z.string().nullish(),
	reference_dataset_id: id.nullish(),
	default_dataset_id: id.nullish(),
	run_count: metric.nullish(),
	total_tokens: metric.nullish(),
	error_rate: metric.nullish(),
	latency_p50: metric.nullish(),
	latency_p99: metric.nullish(),
	total_cost: metric.nullish(),
	last_run_start_time: text.nullish(),
});
export const projects = z.object({
	items: z.array(project),
	next_cursor: z.string().nullable(),
});
const selects = z
	.array(
		z.enum([
			'ID',
			'NAME',
			'STATUS',
			'RUN_TYPE',
			'START_TIME',
			'END_TIME',
			'PROJECT_ID',
			'TRACE_ID',
			'LATENCY_SECONDS',
			'TOTAL_TOKENS',
			'TOTAL_COST',
			'INPUTS',
			'OUTPUTS',
			'IS_ROOT',
			'TAGS',
		]),
	)
	.nonempty()
	.optional();
export const runQuery = z
	.strictObject({
		project_ids: ids.optional(),
		reference_dataset_id: id.optional(),
		ids: ids.optional(),
		trace_id: id.optional(),
		run_type: z
			.enum([
				'TOOL',
				'CHAIN',
				'LLM',
				'RETRIEVER',
				'EMBEDDING',
				'PROMPT',
				'PARSER',
			])
			.optional(),
		has_error: z.boolean().optional(),
		is_root: z.boolean().optional(),
		filter: text.optional(),
		trace_filter: text.optional(),
		tree_filter: text.optional(),
		min_start_time: timestamp.optional(),
		max_start_time: timestamp.optional(),
		page_size: z.int().min(1).max(1000).optional(),
		cursor: text.optional(),
		selects,
	})
	.refine((v) => !!v.project_ids !== !!v.reference_dataset_id);
export const runGet = z.strictObject({ run_id: id, project_id: id, selects });
export const run = z.object({
	id,
	project_id: id.nullish(),
	trace_id: id.nullish(),
	name: z.string().nullish(),
	status: text.nullish(),
	run_type: text.nullish(),
	start_time: text.nullish(),
	end_time: text.nullish(),
	latency_seconds: metric.nullish(),
	total_tokens: metric.nullish(),
	total_cost: metric.nullish(),
	is_root: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	inputs: json.nullish(),
	outputs: json.nullish(),
});
export const runs = z.object({
	items: z.array(run),
	next_cursor: z.string().nullish(),
});
export const datasets = z.strictObject({
	...page,
	...named,
	...sorted,
	data_type: z.array(dataType).optional(),
	id: ids.optional(),
	tag_value_id: ids.optional(),
});
export const datasetId = z.strictObject({ dataset_id: id });
export const datasetCreate = z.strictObject({
	name: text,
	description: z.string().optional(),
	data_type: dataType.optional(),
	inputs_schema_definition: json.optional(),
	outputs_schema_definition: json.optional(),
});
export const datasetUpdate = datasetId
	.extend({
		name: text.optional(),
		description: z.string().nullable().optional(),
		metadata: json.optional(),
	})
	.refine(
		(v) =>
			v.name !== undefined ||
			v.description !== undefined ||
			v.metadata !== undefined,
	);
export const dataset = z.object({
	id,
	name: text,
	tenant_id: id,
	description: z.string().nullish(),
	data_type: dataType.nullish(),
	created_at: text.nullish(),
	modified_at: text.nullish(),
	example_count: metric.nullish(),
	session_count: metric.nullish(),
	metadata: json.nullish(),
});
export const versions = datasetId.extend({
	...page,
	search: text.optional(),
	example: id.optional(),
});
export const versionGet = datasetId
	.extend({ as_of: timestamp.optional(), tag: text.optional() })
	.refine((v) => !!v.as_of !== !!v.tag);
export const version = z.object({
	as_of: text,
	tags: z.array(z.string()).nullish(),
});
export const diffInput = datasetId.extend({
	from_version: text,
	to_version: text,
});
export const diff = z.object({
	examples_modified: z.array(id),
	examples_added: z.array(id),
	examples_removed: z.array(id),
});
export const splits = datasetId.extend({ as_of: text.optional() });
const filters = {
	dataset: id.optional(),
	id: ids.optional(),
	splits: labels.optional(),
	as_of: text.optional(),
	full_text_contains: labels.optional(),
	filter: text.optional(),
};
export const examples = z.strictObject({ ...filters, ...page });
export const count = z.strictObject(filters);
export const exampleGet = z.strictObject({
	example_id: id,
	dataset: id.optional(),
	as_of: text.optional(),
});
export const exampleCreate = datasetId.extend({
	inputs: json,
	outputs: json.optional(),
	metadata: json.optional(),
	split: z.union([text, labels]).optional(),
});
export const example = z.object({
	id,
	dataset_id: id,
	name: z.string().nullish(),
	inputs: json,
	outputs: json.nullish(),
	metadata: json.nullish(),
	created_at: text.nullish(),
	modified_at: text.nullish(),
	source_run_id: id.nullish(),
});
export const feedbackList = z
	.strictObject({
		...page,
		run: ids.optional(),
		session: ids.optional(),
		key: labels.optional(),
		has_score: z.boolean().optional(),
		has_comment: z.boolean().optional(),
		min_created_at: timestamp.optional(),
		max_created_at: timestamp.optional(),
	})
	.refine((v) => !!(v.run || v.session || v.key));
export const feedbackId = z.strictObject({ feedback_id: id });
const values = {
	score: z.union([z.number(), z.boolean()]).nullish(),
	value: z.union([z.number(), z.boolean(), z.string(), json]).nullish(),
	comment: z.string().nullish(),
};
export const feedbackCreate = z
	.strictObject({ session_id: id, run_id: id.optional(), key: text, ...values })
	.refine((v) => v.score != null || v.value != null || v.comment != null);
export const feedbackUpdate = feedbackId
	.extend(values)
	.refine(
		(v) =>
			v.score !== undefined || v.value !== undefined || v.comment !== undefined,
	);
export const feedback = z.object({
	id,
	key: text,
	session_id: id.nullish(),
	run_id: id.nullish(),
	trace_id: id.nullish(),
	created_at: text.nullish(),
	modified_at: text.nullish(),
	...values,
});
const queueType = z.enum(['single', 'pairwise']);
export const queueList = z.strictObject({
	...page,
	...named,
	...sorted,
	ids: ids.optional(),
	dataset_id: id.optional(),
	queue_type: queueType.optional(),
	assigned_to_me: z.boolean().optional(),
});
export const queueGet = z.strictObject({ queue_id: id });
export const queue = z.object({
	id,
	name: text,
	tenant_id: id,
	queue_type: queueType,
	description: z.string().nullish(),
	total_runs: metric.nullish(),
	rubric_keys: z.array(z.string()).nullish(),
	default_dataset: id.nullish(),
	num_reviewers_per_item: z.int().nullish(),
});
