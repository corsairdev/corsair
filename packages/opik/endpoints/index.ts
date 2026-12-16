import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { OpikContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		OpikContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Opik ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Opik ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().min(1);
const id = z.uuid();
const paging = {
	page: z.int().positive().optional(),
	size: z.int().positive().optional(),
};
const page = z.object({ page: z.int(), size: z.int(), total: z.int() });
const projectInfo = z.object({
	id,
	name: text,
	description: z.string().nullish(),
	visibility: text.nullish(),
	last_updated_trace_at: text.nullish(),
});
const dataset = z.object({
	id,
	name: text,
	project_id: id.nullish(),
	experiment_count: z.int().nullish(),
	dataset_items_count: z.int().nullish(),
});
const experiment = z.object({
	id,
	dataset_name: z.string().nullable(),
	dataset_id: id.nullish(),
	name: z.string().nullish(),
	project_id: id.nullish(),
	trace_count: z.int().nullish(),
	created_at: text.nullish(),
});
const prompt = z.object({
	id,
	name: text,
	project_id: id.nullish(),
	description: z.string().nullish(),
	version_count: z.int().nullish(),
});
const trace = z.object({
	id,
	start_time: text,
	end_time: text.nullish(),
	name: z.string().nullish(),
	project_id: id.nullish(),
	tags: z.array(z.string()).nullish(),
});
const span = trace.extend({
	trace_id: id,
	parent_span_id: id.nullish(),
	type: text.nullish(),
	model: z.string().nullish(),
	provider: z.string().nullish(),
});
const filters = {
	project_id: id.optional(),
	project_name: text.optional(),
	search: text.optional(),
	strip_attachments: z.boolean().optional(),
};

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/v1/private/projects',
		z.strictObject({ ...paging, name: text.optional() }),
		page.extend({ content: z.array(projectInfo) }),
		'Find projects by page and size.',
	),
	'projects.get': operation(
		'projects.get',
		'GET',
		'/v1/private/projects/{id}',
		z.strictObject({ id }),
		projectInfo,
		'Inspect project metadata by UUID.',
	),
	'traces.list': operation(
		'traces.list',
		'GET',
		'/v1/private/traces',
		z.strictObject({ ...paging, ...filters }),
		page.extend({ content: z.array(trace) }),
		'Find traces by page and size.',
	),
	'traces.get': operation(
		'traces.get',
		'GET',
		'/v1/private/traces/{id}',
		z.strictObject({ id, strip_attachments: z.boolean().optional() }),
		trace,
		'Inspect trace metadata by UUID.',
	),
	'spans.list': operation(
		'spans.list',
		'GET',
		'/v1/private/spans',
		z.strictObject({ ...paging, ...filters, trace_id: id.optional() }),
		page.extend({ content: z.array(span) }),
		'Find spans by page and size.',
	),
	'spans.get': operation(
		'spans.get',
		'GET',
		'/v1/private/spans/{id}',
		z.strictObject({ id, strip_attachments: z.boolean().optional() }),
		span,
		'Inspect span metadata by UUID.',
	),
	'datasets.list': operation(
		'datasets.list',
		'GET',
		'/v1/private/datasets',
		z.strictObject({
			...paging,
			project_id: id.optional(),
			name: text.optional(),
			with_experiments_only: z.boolean().optional(),
		}),
		page.extend({ content: z.array(dataset) }),
		'Find datasets by page and size.',
	),
	'datasets.get': operation(
		'datasets.get',
		'GET',
		'/v1/private/datasets/{id}',
		z.strictObject({ id }),
		dataset,
		'Inspect dataset metadata by UUID.',
	),
	'experiments.list': operation(
		'experiments.list',
		'GET',
		'/v1/private/experiments',
		z.strictObject({
			...paging,
			project_id: id.optional(),
			name: text.optional(),
			datasetId: id.optional(),
		}),
		page.extend({ content: z.array(experiment) }),
		'Find experiments by page and size.',
	),
	'experiments.get': operation(
		'experiments.get',
		'GET',
		'/v1/private/experiments/{id}',
		z.strictObject({ id }),
		experiment,
		'Inspect experiment metadata by UUID.',
	),
	'prompts.list': operation(
		'prompts.list',
		'GET',
		'/v1/private/prompts',
		z.strictObject({
			...paging,
			project_id: id.optional(),
			name: text.optional(),
		}),
		page.extend({ content: z.array(prompt) }),
		'Find prompts by page and size.',
	),
	'prompts.get': operation(
		'prompts.get',
		'GET',
		'/v1/private/prompts/{id}',
		z.strictObject({ id }),
		prompt,
		'Inspect prompt metadata by UUID.',
	),
};
export const opikEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
	},
	traces: {
		list: operations['traces.list'].endpoint,
		get: operations['traces.get'].endpoint,
	},
	spans: {
		list: operations['spans.list'].endpoint,
		get: operations['spans.get'].endpoint,
	},
	datasets: {
		list: operations['datasets.list'].endpoint,
		get: operations['datasets.get'].endpoint,
	},
	experiments: {
		list: operations['experiments.list'].endpoint,
		get: operations['experiments.get'].endpoint,
	},
	prompts: {
		list: operations['prompts.list'].endpoint,
		get: operations['prompts.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses literal keys. Every operation contributes its own field once.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries cannot tie each ID to its schema pair. Both come from the same entry.
export const opikEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const opikEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const opikEndpointInputSchemas = project('input');
export const opikEndpointOutputSchemas = project('output');
