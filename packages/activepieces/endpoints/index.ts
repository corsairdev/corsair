import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { ActivepiecesContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ActivepiecesContext,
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
				`Invalid Activepieces ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Activepieces ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z.string().regex(/^[0-9a-zA-Z]{21}$/);
const text = z.string().min(1);
const cursor = {
	cursor: text.optional(),
	limit: z.int().positive().optional(),
};
const period = {
	createdAfter: z.iso.datetime({ offset: true }).optional(),
	createdBefore: z.iso.datetime({ offset: true }).optional(),
};
const base = z.object({
	id: text,
	created: text.nullish(),
	updated: text.nullish(),
});
const page = z.object({
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const projectInfo = base.extend({
	displayName: z.string(),
	type: text,
	externalId: z.string().nullish(),
});
const flow = base.extend({
	projectId: text,
	status: text,
	publishedVersionId: text.nullish(),
	version: z.object({
		id: text,
		displayName: z.string(),
		state: text,
		valid: z.boolean().optional(),
	}),
});
const run = base.extend({
	projectId: text,
	flowId: text,
	status: text,
	environment: text,
	flowVersionId: text,
	startTime: text.nullish(),
	finishTime: text.nullish(),
	failedStep: z.object({ name: text, displayName: z.string() }).nullish(),
});
const connection = base.extend({
	displayName: z.string(),
	status: text,
	pieceName: text,
	pieceVersion: text,
	scope: text,
	projectIds: z.array(text).optional(),
});
const table = base.extend({
	projectId: text,
	name: z.string(),
	folderId: text.nullish(),
});

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/v1/projects',
		z.strictObject({
			...cursor,
			displayName: text.optional(),
			externalId: text.optional(),
		}),
		page.extend({ data: z.array(projectInfo) }),
		'Page through projects using the next cursor.',
	),
	'flows.list': operation(
		'flows.list',
		'GET',
		'/v1/flows',
		z.strictObject({
			...cursor,
			projectId: identifier,
			folderId: identifier.optional(),
			name: text.optional(),
			versionState: z.enum(['LOCKED', 'DRAFT']).optional(),
		}),
		page.extend({ data: z.array(flow) }),
		'Page through flows using the next cursor.',
	),
	'flows.get': operation(
		'flows.get',
		'GET',
		'/v1/flows/{id}',
		z.strictObject({ id: identifier, versionId: identifier.optional() }),
		flow,
		'Inspect one flow by ID.',
	),
	'runs.list': operation(
		'runs.list',
		'GET',
		'/v1/flow-runs',
		z.strictObject({
			...cursor,
			projectId: identifier,
			includeArchived: z.boolean(),
			...period,
			failedStepName: text.optional(),
		}),
		page.extend({ data: z.array(run) }),
		'Page through runs using the next cursor.',
	),
	'runs.get': operation(
		'runs.get',
		'GET',
		'/v1/flow-runs/{id}',
		z.strictObject({ id: identifier }),
		run,
		'Inspect one run by ID.',
	),
	'connections.list': operation(
		'connections.list',
		'GET',
		'/v1/app-connections',
		z.strictObject({
			...cursor,
			projectId: identifier,
			displayName: text.optional(),
			scope: z.enum(['PLATFORM', 'PROJECT']).optional(),
		}),
		page.extend({ data: z.array(connection) }),
		'Page through connections using the next cursor.',
	),
	'connections.get': operation(
		'connections.get',
		'GET',
		'/v1/app-connections/{id}',
		z.strictObject({ id: identifier }),
		connection,
		'Inspect one connection by ID.',
	),
	'tables.list': operation(
		'tables.list',
		'GET',
		'/v1/tables',
		z.strictObject({
			...cursor,
			projectId: identifier,
			folderId: identifier.optional(),
			name: text.optional(),
		}),
		page.extend({ data: z.array(table) }),
		'Page through tables using the next cursor.',
	),
	'tables.get': operation(
		'tables.get',
		'GET',
		'/v1/tables/{id}',
		z.strictObject({ id: identifier }),
		table,
		'Inspect one table by ID.',
	),
	'runs.countByStatus': operation(
		'runs.countByStatus',
		'GET',
		'/v1/flow-runs/count-by-status',
		z.strictObject({ projectId: identifier, ...period }),
		z.object({
			data: z.array(
				z.object({ status: text, count: z.number().nonnegative() }),
			),
		}),
		'Count project runs by status in a time window.',
	),
};
export const activepiecesEndpoints = {
	projects: { list: operations['projects.list'].endpoint },
	flows: {
		list: operations['flows.list'].endpoint,
		get: operations['flows.get'].endpoint,
	},
	runs: {
		list: operations['runs.list'].endpoint,
		get: operations['runs.get'].endpoint,
		countByStatus: operations['runs.countByStatus'].endpoint,
	},
	connections: {
		list: operations['connections.list'].endpoint,
		get: operations['connections.get'].endpoint,
	},
	tables: {
		list: operations['tables.list'].endpoint,
		get: operations['tables.get'].endpoint,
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
export const activepiecesEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const activepiecesEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const activepiecesEndpointInputSchemas = project('input');
export const activepiecesEndpointOutputSchemas = project('output');
