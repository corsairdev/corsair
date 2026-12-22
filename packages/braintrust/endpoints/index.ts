import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { BraintrustContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		BraintrustContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Braintrust input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Braintrust response'
					: 'Invalid Braintrust response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const uuid = z.uuid();
const name = z.string().trim().min(1);
const patch = z
	.strictObject({
		id: uuid,
		name: name.optional(),
		description: z.string().nullish(),
	})
	.refine(
		({ name, description }) => name !== undefined || description !== undefined,
		'Supply a name or description',
	);
const object = z.object({
	id: uuid,
	name: z.string(),
	description: z.string().nullish(),
	created: z.string().nullish(),
	deleted_at: z.string().nullish(),
});
const project = object.extend({ org_id: uuid });
const resource = object.extend({
	project_id: uuid,
	tags: z.array(z.string()).nullish(),
});
const dataset = resource.extend({ url_slug: z.string() });
const experiment = resource.extend({
	public: z.boolean(),
	dataset_id: uuid.nullish(),
	base_exp_id: uuid.nullish(),
	dataset_version: z.string().nullish(),
});
const comparison = z.object({
	name: z.string(),
	diff: z.number().optional(),
	improvements: z.int(),
	regressions: z.int(),
});
const summary = z.object({ project_name: z.string(), project_url: z.url() });
const datasetSummary = summary.extend({
	dataset_name: z.string(),
	dataset_url: z.url(),
	data_summary: z.object({ total_records: z.int() }).nullish(),
});
const experimentSummary = summary.extend({
	experiment_name: z.string(),
	experiment_url: z.url(),
	comparison_experiment_name: z.string().nullish(),
	scores: z
		.record(z.string(), comparison.extend({ score: z.number() }))
		.nullish(),
	metrics: z
		.record(
			z.string(),
			comparison.extend({ metric: z.number(), unit: z.string() }),
		)
		.nullish(),
});

const operations = {
	'projects.list': operation(
		'read',
		'List projects',
		z
			.strictObject({
				limit: z.int().nonnegative().optional(),
				starting_after: uuid.optional(),
				ending_before: uuid.optional(),
				ids: z.array(uuid).min(1).optional(),
				project_name: name.optional(),
				org_name: name.optional(),
			})
			.refine((a) => !(a.starting_after && a.ending_before)),
		z.object({ objects: z.array(project) }),
		(fields) => ({ method: 'GET', path: `/v1/project`, fields }),
	),
	'projects.get': operation(
		'read',
		'Get one project',
		z.strictObject({ id: uuid }),
		project,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/v1/project/${id}`,
			fields,
		}),
	),
	'projects.create': operation(
		'write',
		'Create or find project by name',
		z.strictObject({
			name,
			description: z.string().nullish(),
			org_name: name.optional(),
			project_group_name: name.optional(),
		}),
		project,
		(fields) => ({ method: 'POST', path: `/v1/project`, fields }),
	),
	'projects.update': operation(
		'write',
		'Rename or describe one project',
		patch,
		project,
		({ id, ...fields }) => ({
			method: 'PATCH',
			path: `/v1/project/${id}`,
			fields,
		}),
	),
	'projects.delete': operation(
		'destructive',
		'Delete one project',
		z.strictObject({ id: uuid }),
		project,
		({ id, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/project/${id}`,
			fields,
		}),
	),
	'datasets.list': operation(
		'read',
		'List datasets',
		z
			.strictObject({
				limit: z.int().nonnegative().optional(),
				starting_after: uuid.optional(),
				ending_before: uuid.optional(),
				ids: z.array(uuid).min(1).optional(),
				project_name: name.optional(),
				org_name: name.optional(),
				project_id: uuid.optional(),
				dataset_name: name.optional(),
			})
			.refine((a) => !(a.starting_after && a.ending_before)),
		z.object({ objects: z.array(dataset) }),
		(fields) => ({ method: 'GET', path: `/v1/dataset`, fields }),
	),
	'datasets.get': operation(
		'read',
		'Get one dataset',
		z.strictObject({ id: uuid }),
		dataset,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/v1/dataset/${id}`,
			fields,
		}),
	),
	'datasets.create': operation(
		'write',
		'Create or find dataset by name',
		z.strictObject({
			name,
			description: z.string().nullish(),
			project_id: uuid,
			tags: z.array(z.string()).nullish(),
		}),
		dataset,
		(fields) => ({ method: 'POST', path: `/v1/dataset`, fields }),
	),
	'datasets.update': operation(
		'write',
		'Rename or describe one dataset',
		patch,
		dataset,
		({ id, ...fields }) => ({
			method: 'PATCH',
			path: `/v1/dataset/${id}`,
			fields,
		}),
	),
	'datasets.delete': operation(
		'destructive',
		'Delete one dataset',
		z.strictObject({ id: uuid }),
		dataset,
		({ id, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/dataset/${id}`,
			fields,
		}),
	),
	'datasets.summarize': operation(
		'read',
		'Summarize dataset results',
		z.strictObject({ id: uuid, summarize_data: z.boolean().optional() }),
		datasetSummary,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/v1/dataset/${id}/summarize`,
			fields,
		}),
	),
	'experiments.list': operation(
		'read',
		'List experiments',
		z
			.strictObject({
				limit: z.int().nonnegative().optional(),
				starting_after: uuid.optional(),
				ending_before: uuid.optional(),
				ids: z.array(uuid).min(1).optional(),
				project_name: name.optional(),
				org_name: name.optional(),
				project_id: uuid.optional(),
				experiment_name: name.optional(),
			})
			.refine((a) => !(a.starting_after && a.ending_before)),
		z.object({ objects: z.array(experiment) }),
		(fields) => ({ method: 'GET', path: `/v1/experiment`, fields }),
	),
	'experiments.get': operation(
		'read',
		'Get one experiment',
		z.strictObject({ id: uuid }),
		experiment,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/v1/experiment/${id}`,
			fields,
		}),
	),
	'experiments.create': operation(
		'destructive',
		'Create or find experiment by name',
		z.strictObject({
			name,
			description: z.string().nullish(),
			project_id: uuid,
			tags: z.array(z.string()).nullish(),
			public: z.boolean(),
			dataset_id: uuid.optional(),
			dataset_version: z.string().optional(),
			base_exp_id: uuid.optional(),
			ensure_new: z.boolean().optional(),
		}),
		experiment,
		(fields) => ({ method: 'POST', path: `/v1/experiment`, fields }),
	),
	'experiments.update': operation(
		'write',
		'Rename or describe one experiment',
		patch,
		experiment,
		({ id, ...fields }) => ({
			method: 'PATCH',
			path: `/v1/experiment/${id}`,
			fields,
		}),
	),
	'experiments.delete': operation(
		'destructive',
		'Delete one experiment',
		z.strictObject({ id: uuid }),
		experiment,
		({ id, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/experiment/${id}`,
			fields,
		}),
	),
	'experiments.summarize': operation(
		'read',
		'Summarize experiment results',
		z.strictObject({
			id: uuid,
			summarize_scores: z.boolean().optional(),
			comparison_experiment_id: uuid.optional(),
		}),
		experimentSummary,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/v1/experiment/${id}/summarize`,
			fields,
		}),
	),
};
export const braintrustEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
		delete: operations['projects.delete'].endpoint,
	},
	datasets: {
		list: operations['datasets.list'].endpoint,
		get: operations['datasets.get'].endpoint,
		create: operations['datasets.create'].endpoint,
		update: operations['datasets.update'].endpoint,
		delete: operations['datasets.delete'].endpoint,
		summarize: operations['datasets.summarize'].endpoint,
	},
	experiments: {
		list: operations['experiments.list'].endpoint,
		get: operations['experiments.get'].endpoint,
		create: operations['experiments.create'].endpoint,
		update: operations['experiments.update'].endpoint,
		delete: operations['experiments.delete'].endpoint,
		summarize: operations['experiments.summarize'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function projectField<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const braintrustEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const braintrustEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const braintrustEndpointInputSchemas = projectField('input');
export const braintrustEndpointOutputSchemas = projectField('output');
