import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { LangSmithContext } from '../index';
import * as s from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		LangSmithContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid LangSmith input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected LangSmith response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

function runFields(fields?: string[]) {
	return [
		...new Set([
			'ID',
			...(fields ?? ['NAME', 'RUN_TYPE', 'STATUS', 'START_TIME', 'END_TIME']),
		]),
	];
}
export const operations = {
	'datasets.list': operation(
		'List datasets by name or data type',
		'read',
		s.datasets,
		z.array(s.dataset),
		(query) => ({ method: 'GET', path: 'v1/datasets', query: query }),
	),
	'datasets.get': operation(
		'Inspect a dataset',
		'read',
		s.datasetId,
		s.dataset,
		({ dataset_id, ...query }) => ({
			method: 'GET',
			path: 'v1/datasets/' + dataset_id,
			query: query,
		}),
	),
	'datasets.create': operation(
		'Create an evaluation dataset',
		'write',
		s.datasetCreate,
		s.dataset,
		(body) => ({ method: 'POST', path: 'v1/datasets', body: body }),
	),
	'datasets.update': operation(
		'Edit a dataset name, description or metadata',
		'write',
		s.datasetUpdate,
		s.dataset,
		({ dataset_id, ...body }) => ({
			method: 'PATCH',
			path: 'v1/datasets/' + dataset_id,
			body: body,
		}),
	),
	'datasets.versions': operation(
		'Search version history for a dataset',
		'read',
		s.versions,
		z.array(s.version),
		({ dataset_id, ...query }) => ({
			method: 'GET',
			path: 'v1/datasets/' + dataset_id + '/versions',
			query: query,
		}),
	),
	'datasets.getVersion': operation(
		'Look up a dataset version by tag or timestamp',
		'read',
		s.versionGet,
		s.version,
		({ dataset_id, ...query }) => ({
			method: 'GET',
			path: 'v1/datasets/' + dataset_id + '/version',
			query: query,
		}),
	),
	'datasets.diff': operation(
		'Compare example membership between versions',
		'read',
		s.diffInput,
		s.diff,
		({ dataset_id, ...query }) => ({
			method: 'GET',
			path: 'v1/datasets/' + dataset_id + '/versions/diff',
			query: query,
		}),
	),
	'datasets.splits': operation(
		'List dataset split names',
		'read',
		s.splits,
		z.array(z.string()),
		({ dataset_id, ...query }) => ({
			method: 'GET',
			path: 'v1/datasets/' + dataset_id + '/splits',
			query: query,
		}),
	),
	'examples.list': operation(
		'List examples by dataset, split and filter',
		'read',
		s.examples,
		z.array(s.example),
		(query) => ({ method: 'GET', path: 'v1/examples', query: query }),
	),
	'examples.count': operation(
		'Count examples matching the given filters',
		'read',
		s.count,
		z.int().nonnegative(),
		(query) => ({ method: 'GET', path: 'v1/examples/count', query: query }),
	),
	'examples.get': operation(
		'Read one dataset example',
		'read',
		s.exampleGet,
		s.example,
		({ example_id, ...query }) => ({
			method: 'GET',
			path: 'v1/examples/' + example_id,
			query: query,
		}),
	),
	'examples.create': operation(
		'Add inputs and reference outputs to a dataset',
		'write',
		s.exampleCreate,
		s.example,
		(body) => ({ method: 'POST', path: 'v1/examples', body: body }),
	),
	'projects.list': operation(
		'List projects and experiments with optional statistics',
		'read',
		s.projectList,
		s.projects,
		(query) => ({ method: 'GET', path: 'v2/sessions', query: query }),
	),
	'projects.get': operation(
		'Get tracing project details and optional statistics',
		'read',
		s.projectGet,
		s.project,
		({ session_id, ...query }) => ({
			method: 'GET',
			path: 'v2/sessions/' + session_id,
			query: query,
		}),
	),
	'projects.create': operation(
		'Create a tracing project',
		'write',
		s.projectCreate,
		s.project,
		(body) => ({
			method: 'POST',
			path: 'v2/sessions',
			body: { ...body, ...{ type: 'PROJECT' } },
		}),
	),
	'projects.update': operation(
		'Rename or describe a tracing project',
		'write',
		s.projectUpdate,
		s.project,
		({ session_id, ...body }) => ({
			method: 'PATCH',
			path: 'v2/sessions/' + session_id,
			body: body,
		}),
	),
	'projects.delete': operation(
		'Delete a project including associated traces and feedback',
		'destructive',
		s.projectId,
		z.object({ status: z.literal(204) }),
		({ session_id }) => ({
			method: 'DELETE',
			path: 'v2/sessions/' + session_id,
		}),
	),
	'runs.query': operation(
		'Query a page of runs with selected fields',
		'read',
		s.runQuery,
		s.runs,
		(body) => ({
			method: 'POST',
			path: 'v2/runs/query',
			body: { ...body, selects: runFields(body.selects) },
		}),
	),
	'runs.get': operation(
		'Get selected run fields in a project',
		'read',
		s.runGet,
		s.run,
		({ run_id, ...query }) => ({
			method: 'GET',
			path: 'v2/runs/' + run_id,
			query: { ...query, selects: runFields(query.selects) },
		}),
	),
	'feedback.list': operation(
		'List feedback by run, session or key',
		'read',
		s.feedbackList,
		z.array(s.feedback),
		(query) => ({ method: 'GET', path: 'v1/feedback', query: query }),
	),
	'feedback.get': operation(
		'Read a feedback score and comment',
		'read',
		s.feedbackId,
		s.feedback,
		({ feedback_id, ...query }) => ({
			method: 'GET',
			path: 'v1/feedback/' + feedback_id,
			query: query,
		}),
	),
	'feedback.create': operation(
		'Record feedback without extending trace retention',
		'write',
		s.feedbackCreate,
		s.feedback,
		(body) => ({
			method: 'POST',
			path: 'v1/feedback',
			body: { ...body, ...{ extend_trace_retention: false } },
		}),
	),
	'feedback.update': operation(
		'Revise a feedback score, value or comment',
		'write',
		s.feedbackUpdate,
		s.feedback,
		({ feedback_id, ...body }) => ({
			method: 'PATCH',
			path: 'v1/feedback/' + feedback_id,
			body: body,
		}),
	),
	'annotationQueues.list': operation(
		'Find annotation queues and their sizes',
		'read',
		s.queueList,
		z.array(s.queue),
		(query) => ({ method: 'GET', path: 'v1/annotation-queues', query: query }),
	),
	'annotationQueues.get': operation(
		'Get annotation queue settings',
		'read',
		s.queueGet,
		s.queue,
		({ queue_id, ...query }) => ({
			method: 'GET',
			path: 'v1/annotation-queues/' + queue_id,
			query: query,
		}),
	),
};
export const langsmithEndpoints = {
	datasets: {
		list: operations['datasets.list'].endpoint,
		get: operations['datasets.get'].endpoint,
		create: operations['datasets.create'].endpoint,
		update: operations['datasets.update'].endpoint,
		versions: operations['datasets.versions'].endpoint,
		getVersion: operations['datasets.getVersion'].endpoint,
		diff: operations['datasets.diff'].endpoint,
		splits: operations['datasets.splits'].endpoint,
	},
	examples: {
		list: operations['examples.list'].endpoint,
		count: operations['examples.count'].endpoint,
		get: operations['examples.get'].endpoint,
		create: operations['examples.create'].endpoint,
	},
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
		delete: operations['projects.delete'].endpoint,
	},
	runs: {
		query: operations['runs.query'].endpoint,
		get: operations['runs.get'].endpoint,
	},
	feedback: {
		list: operations['feedback.list'].endpoint,
		get: operations['feedback.get'].endpoint,
		create: operations['feedback.create'].endpoint,
		update: operations['feedback.update'].endpoint,
	},
	annotationQueues: {
		list: operations['annotationQueues.list'].endpoint,
		get: operations['annotationQueues.get'].endpoint,
	},
};
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const langsmithEndpointSchemas = project('input', 'output');
export const langsmithEndpointMeta = project('riskLevel', 'description');
export const langsmithEndpointInputSchemas = schemas('input');
export const langsmithEndpointOutputSchemas = schemas('output');
