import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { UnleashContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		UnleashContext,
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
				`Invalid Unleash ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Unleash ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z
	.string()
	.min(1)
	.max(255)
	.regex(/^[a-zA-Z0-9_][a-zA-Z0-9_.:-]*$/);
const text = z.string().min(1);
const projectInfo = z.object({
	id: text,
	name: text,
	description: z.string().nullish(),
	featureCount: z.number().nullish(),
	health: z.number().nullish(),
	staleFeatureCount: z.number().nullish(),
});
const environment = z.object({
	name: text,
	type: text,
	enabled: z.boolean(),
	protected: z.boolean().nullish(),
	sortOrder: z.number().nullish(),
});
const environments = z.object({
	version: z.int(),
	environments: z.array(environment),
});
// Unleash feature names must be unchanged by encodeURIComponent
// and cannot be dot segments or reserved JavaScript properties.
const featureName = z
	.string()
	.min(1)
	.max(100)
	.regex(/^[a-zA-Z0-9_.!~*'()-]+$/)
	.refine(
		(value) =>
			value !== '.' &&
			value !== '..' &&
			value !== 'prototype' &&
			!Object.hasOwn(Object.prototype, value),
		'Invalid feature name',
	);
const target = {
	projectId: identifier,
	featureName,
	environment: identifier,
};
const flag = z.object({
	name: text,
	project: text,
	type: text,
	stale: z.boolean().optional(),
	description: z.string().nullish(),
	createdAt: text.nullish(),
});
const variant = z.object({
	name: text,
	weight: z.number(),
	weightType: text.nullish(),
	stickiness: text.nullish(),
});

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/projects',
		z.strictObject({ archived: z.boolean().optional() }),
		z.object({ version: z.int(), projects: z.array(projectInfo) }),
		'List projects with optional archive selection.',
	),
	'projects.overview': operation(
		'projects.overview',
		'GET',
		'/projects/{projectId}/overview',
		z.strictObject({ projectId: identifier }),
		z.object({
			version: z.int(),
			name: text,
			environments: z.array(z.object({ environment: text })).optional(),
			featureLimit: z.number().nullish(),
			health: z.number().nullish(),
		}),
		'Review a project and its configured environments.',
	),
	'environments.list': operation(
		'environments.list',
		'GET',
		'/environments',
		z.strictObject({}),
		environments,
		'List all instance environments.',
	),
	'environments.get': operation(
		'environments.get',
		'GET',
		'/environments/{name}',
		z.strictObject({ name: identifier }),
		environment,
		'Inspect an environment by name.',
	),
	'projects.environments': operation(
		'projects.environments',
		'GET',
		'/environments/project/{projectId}',
		z.strictObject({ projectId: identifier }),
		environments,
		'List environments available to a project.',
	),
	'flags.search': operation(
		'flags.search',
		'GET',
		'/search/features',
		z.strictObject({
			query: text.optional(),
			project: text.optional(),
			state: text.optional(),
			lifecycle: text.optional(),
			type: text.optional(),
			tag: text.optional(),
			limit: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
			sortBy: text.optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({ features: z.array(flag), total: z.number().optional() }),
		'Search flags by project, lifecycle, name or tag with offset pagination.',
	),
	'flags.types': operation(
		'flags.types',
		'GET',
		'/feature-types',
		z.strictObject({}),
		z.object({
			version: z.int(),
			types: z.array(
				z.object({ id: text, name: text, lifetimeDays: z.number().nullish() }),
			),
		}),
		'Review flag types and expected lifetimes.',
	),
	'flags.tags': operation(
		'flags.tags',
		'GET',
		'/features/{featureName}/tags',
		z.strictObject({ featureName }),
		z.object({
			version: z.int(),
			tags: z.array(z.object({ type: text, value: text })),
		}),
		'Inspect the tags on a flag.',
	),
	'flags.environment': operation(
		'flags.environment',
		'GET',
		'/projects/{projectId}/features/{featureName}/environments/{environment}',
		z.strictObject({ ...target }),
		z.object({
			name: text,
			enabled: z.boolean(),
			type: text.nullish(),
			variantCount: z.number().nullish(),
		}),
		'Check whether a flag is enabled in one environment.',
	),
	'flags.variants': operation(
		'flags.variants',
		'GET',
		'/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
		z.strictObject({ ...target }),
		z.object({ version: z.int(), variants: z.array(variant) }),
		'Read variant weights without exposing payloads.',
	),
};
export const unleashEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		overview: operations['projects.overview'].endpoint,
		environments: operations['projects.environments'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
	},
	flags: {
		search: operations['flags.search'].endpoint,
		types: operations['flags.types'].endpoint,
		tags: operations['flags.tags'].endpoint,
		environment: operations['flags.environment'].endpoint,
		variants: operations['flags.variants'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const unleashEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const unleashEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const unleashEndpointInputSchemas = project('input');
export const unleashEndpointOutputSchemas = project('output');
