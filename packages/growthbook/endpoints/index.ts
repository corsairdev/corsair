import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { GrowthBookContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		GrowthBookContext,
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
				`Invalid GrowthBook ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid GrowthBook ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const page = {
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
const pagination = {
	limit: z.int().nonnegative(),
	offset: z.int().nonnegative(),
	count: z.int().nonnegative(),
	total: z.int().nonnegative(),
	hasMore: z.boolean(),
	nextOffset: z.int().nonnegative().nullable(),
};
const summary = {
	id: z.string().min(1),
	dateCreated: z.string(),
	dateUpdated: z.string(),
	description: z.string().nullish(),
};
const projectSchema = z.object({
	...summary,
	name: z.string(),
	restrictAccess: z.boolean().nullish(),
	allowTargeting: z.boolean().nullish(),
});
const environment = z.object({
	id: z.string().min(1),
	description: z.string().nullish(),
	projects: z.array(z.string()),
	parent: z.string().nullish(),
	isProduction: z.boolean(),
	defaultState: z.boolean(),
});
const feature = z.object({
	...summary,
	project: z.string(),
	valueType: z.string(),
	tags: z.array(z.string()),
	archived: z.boolean(),
	environments: z.record(z.string(), z.object({ enabled: z.boolean() })),
	revision: z.object({
		id: z.string().nullish(),
		version: z.int(),
		date: z.string(),
	}),
});
const experiment = z.object({
	...summary,
	name: z.string(),
	trackingKey: z.string(),
	project: z.string(),
	status: z.string(),
	type: z.string(),
	archived: z.boolean(),
	tags: z.array(z.string()),
	linkedFeatures: z.array(z.string()).nullish(),
	resultSummary: z
		.object({
			status: z.string(),
			winner: z.string().nullish(),
			releasedVariationId: z.string().nullish(),
		})
		.nullish(),
});
const filter = z.string().trim().min(1).optional();

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/api/v1/projects',
		z.strictObject({ ...page }),
		z.object({ ...pagination, projects: z.array(projectSchema) }),
		'List projects accessible to this key.',
	),
	'projects.get': operation(
		'projects.get',
		'GET',
		'/api/v1/projects/{id}',
		z.strictObject({ id: identifier }),
		z.object({ project: projectSchema }),
		'Read one project and its access settings.',
	),
	'environments.list': operation(
		'environments.list',
		'GET',
		'/api/v1/environments',
		z.strictObject({}),
		z.object({ environments: z.array(environment) }),
		'Identify production environments and the projects using them.',
	),
	'features.keys': operation(
		'features.keys',
		'GET',
		'/api/v2/feature-keys',
		z.strictObject({ projectId: filter }),
		z.array(z.string()),
		'List feature keys, optionally scoped to one project.',
	),
	'features.list': operation(
		'features.list',
		'GET',
		'/api/v2/features',
		z.strictObject({
			...page,
			projectId: filter,
			archived: z.boolean().optional(),
		}),
		z.object({ ...pagination, features: z.array(feature) }),
		'List flags with their published revision and enabled state in each environment. Set archived to true to also include archived flags.',
	),
	'features.get': operation(
		'features.get',
		'GET',
		'/api/v2/features/{id}',
		z.strictObject({ id: z.string().regex(/^(?!\.{1,2}$)[A-Za-z0-9_.:|-]+$/) }),
		z.object({ feature }),
		'Inspect one flag by key, including the active revision date.',
	),
	'experiments.list': operation(
		'experiments.list',
		'GET',
		'/api/v1/experiments',
		z.strictObject({
			...page,
			projectId: filter,
			datasourceId: filter,
			trackingKey: filter,
			status: z.enum(['draft', 'running', 'stopped']).optional(),
			tag: filter,
			archived: z.boolean().optional(),
			bandits: z.boolean().optional(),
			sortBy: z.enum(['dateCreated', 'dateUpdated', 'name']).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({ ...pagination, experiments: z.array(experiment) }),
		'Find experiments by project, tracking key or status.',
	),
	'experiments.get': operation(
		'experiments.get',
		'GET',
		'/api/v1/experiments/{id}',
		z.strictObject({ id: identifier }),
		z.object({ experiment }),
		'Read the experiment status and any recorded result by internal ID.',
	),
};
export const growthbookEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
	},
	environments: { list: operations['environments.list'].endpoint },
	features: {
		keys: operations['features.keys'].endpoint,
		list: operations['features.list'].endpoint,
		get: operations['features.get'].endpoint,
	},
	experiments: {
		list: operations['experiments.list'].endpoint,
		get: operations['experiments.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const growthbookEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const growthbookEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const growthbookEndpointInputSchemas = project('input');
export const growthbookEndpointOutputSchemas = project('output');
