import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);
const count = z.number().int().nonnegative();

const model = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	name: z.string(),
	deployments_count: count,
	production_deployment_id: z.string().nullable(),
	development_deployment_id: z.string().nullable(),
	instance_type_name: z.string(),
	team_name: z.string(),
});

const autoscaling = z.looseObject({
	min_replica: count,
	max_replica: count,
	autoscaling_window: count.nullable(),
	scale_down_delay: count.nullable(),
	concurrency_target: count,
	target_utilization_percentage: count.nullable(),
	target_in_flight_tokens: count.nullish(),
	max_scale_down_rate: count.nullish(),
});

const deployment = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	name: z.string(),
	model_id: z.string(),
	is_production: z.boolean(),
	is_development: z.boolean(),
	status: z.string(),
	active_replica_count: count,
	autoscaling_settings: autoscaling.nullable(),
	instance_type_name: z.string().nullable(),
	environment: z.string().nullable(),
	labels: z.record(z.string(), z.json()).nullish(),
	region: z
		.looseObject({ slug: z.string(), display_name: z.string() })
		.nullish(),
	request_backpressure_settings: z.looseObject({
		policy: z.string().nullish(),
	}),
	failure_reason: z.string().nullish(),
});

const price = z
	.union([z.number(), z.string().regex(/^[+-]?(?:\d+\.?\d*|\.\d+)$/)])
	.nullable();
const rateLimit = z.looseObject({
	type: z.string(),
	unit: z.string(),
	threshold: count,
	is_pooled: z.boolean(),
	service_tier: z.string(),
	baseline_threshold: count,
});

const modelApi = z.looseObject({
	name: z.string(),
	display_name: z.string(),
	description: z.string(),
	model_family: z.string().nullish(),
	release_date: z.string(),
	invoke_url: z.string(),
	context_length: count,
	cost_per_million_input_tokens: price,
	cost_per_million_cached_input_tokens: price,
	cost_per_million_output_tokens: price,
	rate_limits: z.array(rateLimit),
	org_details: z
		.looseObject({
			added_at: z.string(),
			last_used_at: z.string().nullish(),
		})
		.nullish(),
	team_details: z
		.array(
			z.looseObject({
				id: z.string(),
				team_id: z.string(),
				team_name: z.string(),
				added_at: z.string(),
				last_used_at: z.string().nullable(),
				rate_limits: z.array(rateLimit),
				cost_per_million_input_tokens: price,
				cost_per_million_output_tokens: price,
			}),
		)
		.optional(),
});

export const BasetenEndpointInputSchemas = {
	listModels: z.object({
		name: z.string().min(1).optional().describe('Exact model name.'),
	}),
	getModel: z.object({ modelId: id }),
	listDeployments: z.object({
		modelId: id,
		name: z.string().min(1).optional().describe('Exact deployment name.'),
	}),
	getDeployment: z.object({ modelId: id, deploymentId: id }),
	listModelApis: z.object({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('Cursor from the previous page.'),
		limit: z.number().int().min(1).max(1000).optional(),
		teamIds: z.array(z.string().min(1)).min(1).optional(),
		addedOnly: z.boolean().optional(),
	}),
} as const;

export const BasetenEndpointOutputSchemas = {
	listModels: z.looseObject({ models: z.array(model) }),
	getModel: model,
	listDeployments: z.looseObject({ deployments: z.array(deployment) }),
	getDeployment: deployment,
	listModelApis: z.looseObject({
		items: z.array(modelApi),
		pagination: z.looseObject({
			has_more: z.boolean(),
			cursor: z.string().nullish(),
		}),
	}),
} as const;
