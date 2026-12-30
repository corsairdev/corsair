import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { OpenlayerContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		OpenlayerContext,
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
				`Invalid Openlayer ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Openlayer ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.uuid();
const text = z.string().min(1);
const paging = {
	page: z.int().positive().optional(),
	perPage: z.int().min(1).max(100).optional(),
};
const type = z
	.enum(['integrity', 'consistency', 'performance', 'fairness', 'robustness'])
	.optional();
const status = z
	.enum(['running', 'passing', 'failing', 'skipped', 'error'])
	.optional();
const projectInfo = z.object({
	id,
	workspaceId: id.nullable(),
	name: text,
	taskType: text,
	versionCount: z.int().nullish(),
	goalCount: z.int().nullish(),
	inferencePipelineCount: z.int().nullish(),
});
const evaluation = z.object({
	id,
	projectId: id,
	status: text,
	dateCreated: text.nullish(),
	passingGoalCount: z.int().nullish(),
	failingGoalCount: z.int().nullish(),
	totalGoalCount: z.int().nullish(),
});
const pipeline = evaluation.extend({
	name: text,
	dateLastEvaluated: text.nullish(),
	totalRecordsCount: z.int().nullish(),
});
const version = evaluation.extend({
	archived: z.boolean().nullish(),
	deploymentStatus: text.nullish(),
});
const test = z.object({
	id,
	name: text,
	type: text,
	subtype: z.string().nullish(),
	suggested: z.boolean().nullish(),
	archived: z.boolean().nullish(),
});
const result = z.object({
	id,
	status: text,
	goalId: id.nullish(),
	projectVersionId: id.nullish(),
	inferencePipelineId: id.nullish(),
	dateCreated: text.nullish(),
	dateDataStarts: text.nullish(),
	dateDataEnds: text.nullish(),
});

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/projects',
		z.strictObject({
			...paging,
			name: text.optional(),
			taskType: z
				.enum([
					'llm-base',
					'tabular-classification',
					'tabular-regression',
					'text-classification',
				])
				.optional(),
		}),
		z.object({ items: z.array(projectInfo) }),
		'Browse projects by name or task by page.',
	),
	'versions.list': operation(
		'versions.list',
		'GET',
		'/projects/{projectId}/versions',
		z.strictObject({ ...paging, projectId: id }),
		z.object({ items: z.array(version) }),
		'List project commits by page.',
	),
	'versions.get': operation(
		'versions.get',
		'GET',
		'/versions/{projectVersionId}',
		z.strictObject({ projectVersionId: id }),
		version,
		'Check one version and its test counts.',
	),
	'pipelines.list': operation(
		'pipelines.list',
		'GET',
		'/projects/{projectId}/inference-pipelines',
		z.strictObject({ ...paging, projectId: id, name: text.optional() }),
		z.object({ items: z.array(pipeline) }),
		'List monitoring pipelines by page.',
	),
	'pipelines.get': operation(
		'pipelines.get',
		'GET',
		'/inference-pipelines/{inferencePipelineId}',
		z.strictObject({ inferencePipelineId: id }),
		pipeline,
		'Check one pipeline and its test counts.',
	),
	'tests.list': operation(
		'tests.list',
		'GET',
		'/projects/{projectId}/tests',
		z.strictObject({
			...paging,
			projectId: id,
			type,
			suggested: z.boolean().optional(),
			includeArchived: z.boolean().optional(),
			originVersionId: id.optional(),
			usesProductionData: z.boolean().optional(),
		}),
		z.object({ items: z.array(test) }),
		'Filter tests for a project by page.',
	),
	'versions.results': operation(
		'versions.results',
		'GET',
		'/versions/{projectVersionId}/results',
		z.strictObject({
			...paging,
			projectVersionId: id,
			type,
			status,
			includeArchived: z.boolean().optional(),
		}),
		z.object({ items: z.array(result) }),
		'Inspect commit test results by page.',
	),
	'pipelines.results': operation(
		'pipelines.results',
		'GET',
		'/inference-pipelines/{inferencePipelineId}/results',
		z.strictObject({ ...paging, inferencePipelineId: id, type, status }),
		z.object({ items: z.array(result) }),
		'Inspect production test results by page.',
	),
	'tests.results': operation(
		'tests.results',
		'GET',
		'/tests/{testId}/results',
		z.strictObject({
			...paging,
			testId: id,
			projectVersionId: id.optional(),
			inferencePipelineId: id.optional(),
		}),
		z.object({ items: z.array(result) }),
		'Review the history of a test by page.',
	),
	'workspaces.get': operation(
		'workspaces.get',
		'GET',
		'/workspaces/{workspaceId}',
		z.strictObject({ workspaceId: id }),
		z.object({
			id,
			name: text,
			slug: text,
			projectCount: z.int().nullish(),
			status: text.nullish(),
		}),
		'Read workspace status and project count.',
	),
};
export const openlayerEndpoints = {
	projects: { list: operations['projects.list'].endpoint },
	versions: {
		list: operations['versions.list'].endpoint,
		get: operations['versions.get'].endpoint,
		results: operations['versions.results'].endpoint,
	},
	pipelines: {
		list: operations['pipelines.list'].endpoint,
		get: operations['pipelines.get'].endpoint,
		results: operations['pipelines.results'].endpoint,
	},
	tests: {
		list: operations['tests.list'].endpoint,
		results: operations['tests.results'].endpoint,
	},
	workspaces: { get: operations['workspaces.get'].endpoint },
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
export const openlayerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const openlayerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const openlayerEndpointInputSchemas = project('input');
export const openlayerEndpointOutputSchemas = project('output');
