import { z } from 'zod';
import { action, file, operation, segment } from './operation';
import {
	id,
	none,
	queryables,
	record,
	stacCollection,
	stacLink,
} from './shared';

const eo = { host: 'openeo' } as const;
const open = { host: 'openeo', public: true } as const;

const node = z.looseObject({ process_id: id, arguments: record });
const graph = z
	.record(z.string(), node)
	.refine((value) => Object.keys(value).length > 0, 'Add at least one node.')
	.describe(
		'An openEO process graph: nodes by name, each with a process_id and arguments. Mark the last one with result: true. For example {"add":{"process_id":"add","arguments":{"x":1,"y":2},"result":true}}.',
	);
const parameters = z
	.array(z.looseObject({ name: id, description: z.string(), schema: record }))
	.optional();

const summary = z.looseObject({
	id: z.string(),
	summary: z.string().nullish(),
	description: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
});
const definition = z.looseObject({
	...summary.shape,
	parameters: z.array(record).nullish(),
	returns: record.nullish(),
	process_graph: record.nullish(),
});
const byName = z
	.string()
	.trim()
	.toLowerCase()
	.min(1)
	.optional()
	.describe('Only entries whose ID, title or summary contains this text.');
const short = z.object({
	id: z.string(),
	title: z.string().nullish(),
	summary: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
});
/** The full lists run past 200 KB, so they are cut to what a caller picks from. */
function pick(key: 'collections' | 'processes') {
	const list = z.object({ [key]: z.array(short) });
	// `unknown` because the reply is unchecked until the parse below.
	return (result: unknown, { query }: { query?: string }) => {
		const parsed = list.safeParse(result);
		if (!parsed.success) return result;
		return {
			[key]: parsed.data[key]?.filter(
				(item) =>
					!query ||
					[item.id, item.title, item.summary].some((value) =>
						value?.toLowerCase().includes(query),
					),
			),
		};
	};
}

export const openeo = {
	getAccount: operation(
		'read',
		'Get the openEO account this connection signs in as.',
		none,
		z.looseObject({ user_id: z.string(), name: z.string().nullish() }),
		() => ({ ...eo, path: '/me' }),
	),
	listCollections: operation(
		'read',
		'List the collections openEO can load, by ID and title. No account needed.',
		z.strictObject({ query: byName }),
		z.object({ collections: z.array(short) }),
		() => ({ ...open, path: '/collections' }),
		pick('collections'),
	),
	getCollection: operation(
		'read',
		'Get an openEO collection with its bands and dimensions. No account needed.',
		z.strictObject({ collectionId: id }),
		stacCollection,
		(args) => ({ ...open, path: `/collections/${segment(args.collectionId)}` }),
	),
	listQueryables: operation(
		'read',
		'List the properties load_collection can filter an openEO collection on. No account needed.',
		z.strictObject({ collectionId: id }),
		queryables,
		(args) => ({
			...open,
			path: `/collections/${segment(args.collectionId)}/queryables`,
		}),
	),
	listProcesses: operation(
		'read',
		'List the processes a graph can use, by ID and summary. Use openeo.getProcess for the parameters. No account needed.',
		z.strictObject({ query: byName }),
		z.object({ processes: z.array(short) }),
		() => ({ ...open, path: '/processes' }),
		pick('processes'),
	),
	getProcess: operation(
		'read',
		'Get one process with its parameters and return value. No account needed.',
		z.strictObject({ processId: id }),
		definition,
		() => ({ ...open, path: '/processes' }),
		(result, { processId }) => {
			const parsed = z
				.object({ processes: z.array(definition) })
				.safeParse(result);
			if (!parsed.success) return result;
			const process = parsed.data.processes.find(({ id }) => id === processId);
			if (!process)
				throw new Error(
					`No openEO process is called ${processId}. Find one with openeo.listProcesses.`,
				);
			return process;
		},
	),
	listFileFormats: operation(
		'read',
		'List the file formats openEO reads and writes. No account needed.',
		none,
		z.looseObject({
			input: z.record(z.string(), record),
			output: z.record(z.string(), record),
		}),
		() => ({ ...open, path: '/file_formats' }),
	),
	listUdfRuntimes: operation(
		'read',
		'List the languages and libraries for your own openEO functions. No account needed.',
		none,
		z.record(z.string(), record),
		() => ({ ...open, path: '/udf_runtimes' }),
	),
	listJobOptions: operation(
		'read',
		'List the memory and compute options a job accepts. No account needed.',
		none,
		z.looseObject({
			create_job_parameters: z.array(record).nullish(),
			create_synchronous_parameters: z.array(record).nullish(),
		}),
		() => ({ ...open, path: '/processing_parameters' }),
	),
	validate: operation(
		'read',
		'Check a process graph for mistakes without running it.',
		z.strictObject({ processGraph: graph, parameters }),
		z.looseObject({
			errors: z.array(
				z.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
				}),
			),
		}),
		(args) => ({
			...eo,
			path: '/validation',
			method: 'POST',
			body: { process_graph: args.processGraph, parameters: args.parameters },
			timeout: 60_000,
		}),
	),
	run: file(
		'destructive',
		'Run a small process graph and wait for its result file. Uses openEO credits. Use jobs.create for anything that takes over a few minutes.',
		z.strictObject({ processGraph: graph, jobOptions: record.optional() }),
		(args) => ({
			...eo,
			path: '/result',
			method: 'POST',
			body: {
				process: { process_graph: args.processGraph },
				job_options: args.jobOptions,
			},
			timeout: 300_000,
		}),
		'openeo-result',
	),
};

const job = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	progress: z.number().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	costs: z.number().nullish(),
});
const jobId = z.strictObject({ jobId: id });
const jobPath = (args: { jobId: string }) => `/jobs/${segment(args.jobId)}`;

export const jobs = {
	list: operation(
		'read',
		'List your openEO batch jobs.',
		z.strictObject({ limit: z.number().int().min(1).optional() }),
		z.looseObject({
			jobs: z.array(job),
			links: z.array(stacLink).nullish(),
		}),
		(query) => ({ ...eo, path: '/jobs', query }),
	),
	create: operation(
		'write',
		'Set up an openEO batch job. Nothing runs until jobs.start.',
		z.strictObject({
			processGraph: graph,
			title: z.string().optional(),
			description: z.string().optional(),
			jobOptions: record
				.optional()
				.describe('Memory and compute settings from openeo.listJobOptions.'),
		}),
		z.object({ jobId: z.string().min(1) }),
		(args) => ({
			...eo,
			path: '/jobs',
			method: 'POST',
			header: 'OpenEO-Identifier',
			body: {
				process: { process_graph: args.processGraph },
				title: args.title,
				description: args.description,
				job_options: args.jobOptions,
			},
		}),
		(jobId) => ({ jobId }),
	),
	get: operation(
		'read',
		"Get a job's status, progress, cost and process graph.",
		jobId,
		job,
		(args) => ({ ...eo, path: jobPath(args) }),
	),
	start: action(
		'destructive',
		'Start a job. Uses openEO credits from your monthly allowance.',
		jobId,
		(args) => ({
			...eo,
			path: `${jobPath(args)}/results`,
			method: 'POST',
			timeout: 120_000,
		}),
	),
	cancel: action(
		'destructive',
		'Stop a running job. Partial results can be lost.',
		jobId,
		(args) => ({ ...eo, path: `${jobPath(args)}/results`, method: 'DELETE' }),
	),
	delete: action(
		'destructive',
		'Delete a job and its results.',
		jobId,
		(args) => ({ ...eo, path: jobPath(args), method: 'DELETE' }),
	),
	listResults: operation(
		'read',
		'List the files a finished job made, with temporary download links.',
		jobId,
		z.looseObject({
			assets: z.record(z.string(), z.looseObject({ href: z.string() })),
			links: z.array(stacLink).nullish(),
		}),
		(args) => ({ ...eo, path: `${jobPath(args)}/results` }),
	),
	listLogs: operation(
		'read',
		"Read a job's log, for example to see why it failed.",
		z.strictObject({
			jobId: id,
			level: z.enum(['error', 'warning', 'info', 'debug']).optional(),
			offset: z.string().optional().describe('ID of the last entry you read.'),
			limit: z.number().int().min(1).optional(),
		}),
		z.looseObject({
			logs: z.array(
				z.looseObject({
					id: z.string().nullish(),
					level: z.string().nullish(),
					message: z.string().nullish(),
				}),
			),
			links: z.array(stacLink).nullish(),
		}),
		({ jobId, ...query }) => ({
			...eo,
			path: `${jobPath({ jobId })}/logs`,
			query,
		}),
	),
};

const graphId = z
	.string()
	.regex(/^\w+$/, 'Use letters, numbers and underscores.');
const graphPath = (args: { graphId: string }) =>
	`/process_graphs/${args.graphId}`;

export const processGraphs = {
	list: operation(
		'read',
		'List the process graphs you saved.',
		none,
		z.looseObject({ processes: z.array(summary) }),
		() => ({ ...eo, path: '/process_graphs' }),
	),
	get: operation(
		'read',
		'Get a saved process graph.',
		z.strictObject({ graphId }),
		definition,
		(args) => ({ ...eo, path: graphPath(args) }),
	),
	save: action(
		'write',
		'Save a process graph to reuse as a process. Replaces one with the same ID.',
		z.strictObject({
			graphId,
			processGraph: graph,
			summary: z.string().optional(),
			description: z.string().optional(),
			parameters,
		}),
		({ graphId, processGraph, ...rest }) => ({
			...eo,
			path: graphPath({ graphId }),
			method: 'PUT',
			body: { ...rest, process_graph: processGraph },
		}),
	),
	delete: action(
		'destructive',
		'Delete a saved process graph.',
		z.strictObject({ graphId }),
		(args) => ({ ...eo, path: graphPath(args), method: 'DELETE' }),
	),
};
