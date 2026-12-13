import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { ProcessStreetContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ProcessStreetContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid ProcessStreet ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid ProcessStreet ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z.string().regex(/^[A-Za-z0-9_-]{22}$/);
const links = z
	.array(
		z.object({
			name: z.string(),
			href: z.string(),
			rel: z.string().nullish(),
			type: z.string().nullish(),
		}),
	)
	.nullish();
const workflow = z.object({
	id: z.string(),
	name: z.string(),
	folderId: z.string(),
	status: z.string(),
	description: z.string().nullish(),
	referenceId: z.string().nullish(),
	links,
});
const run = z.object({
	id: z.string(),
	workflowId: z.string(),
	status: z.string(),
	name: z.string().nullish(),
	shared: z.boolean().nullish(),
	dueDate: z.string().nullish(),
	migrationStatus: z.string().nullish(),
	audit: z
		.object({ createdDate: z.string(), updatedDate: z.string() })
		.nullish(),
	links,
});
const task = z.object({
	id: z.string(),
	workflowRunId: z.string(),
	name: z.string(),
	status: z.string(),
	updatedDate: z.string().nullish(),
	completedDate: z.string().nullish(),
	dueDate: z.string().nullish(),
	hidden: z.boolean().nullish(),
	stopped: z.boolean().nullish(),
	taskType: z.string().nullish(),
	links,
});
const cursor = z.string().min(1).optional();
const runPage = z.strictObject({ workflowRunId: identifier, _: cursor });

const operations = {
	'workflows.list': operation(
		'workflows.list',
		'GET',
		'/api/v1.1/workflows',
		z.strictObject({
			name: z.string().trim().min(1).optional(),
			folderId: z.string().trim().min(1).optional(),
			_: z.string().trim().min(1).optional(),
		}),
		z.object({ workflows: z.array(workflow), links }),
		'List active workflows by name or folder.',
	),
	'workflows.get': operation(
		'workflows.get',
		'GET',
		'/api/v1.1/workflows/{workflowId}',
		z.strictObject({ workflowId: identifier }),
		z.object({ data: workflow, links }),
		'Get a workflow by ID.',
	),
	'workflows.listTasks': operation(
		'workflows.listTasks',
		'GET',
		'/api/v1.1/workflows/{workflowId}/tasks',
		z.strictObject({
			workflowId: identifier,
			_: z.string().trim().min(1).optional(),
		}),
		z.object({
			tasks: z.array(
				z.object({
					id: z.string(),
					workflowId: z.string(),
					name: z.string().nullish(),
					stopTask: z.boolean().nullish(),
					hiddenByDefault: z.boolean().nullish(),
					taskType: z.string().nullish(),
				}),
			),
			links,
		}),
		'List task templates in a workflow.',
	),
	'folders.list': operation(
		'folders.list',
		'GET',
		'/api/v1.1/folders',
		z.strictObject({
			name: z.string().trim().min(1).optional(),
			parentFolderId: z.string().trim().min(1).optional(),
			folderType: z
				.enum(['Standard', 'OrganizationHome', 'PrivateHome'])
				.optional(),
			_: z.string().trim().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.object({
					id: z.string(),
					name: z.string(),
					folderType: z.string(),
					status: z.string().nullish(),
					parentFolderId: z.string().nullish(),
				}),
			),
			links,
		}),
		'Locate folders by name and parent.',
	),
	'runs.list': operation(
		'runs.list',
		'GET',
		'/api/v1.1/workflow-runs/list',
		z.strictObject({
			workflowId: identifier.optional(),
			status: z.string().min(1).optional(),
			_: cursor,
			updatedDateFrom: z.iso.datetime().optional(),
			updatedDateTo: z.iso.datetime().optional(),
		}),
		z.object({ data: z.array(run), links }),
		'List runs by workflow, status and update window.',
	),
	'runs.get': operation(
		'runs.get',
		'GET',
		'/api/v1.1/workflow-runs/{workflowRunId}',
		z.strictObject({ workflowRunId: identifier }),
		run,
		'Get a workflow run and due date.',
	),
	'runs.listAssignees': operation(
		'runs.listAssignees',
		'GET',
		'/api/v1.1/workflow-runs/{workflowRunId}/assignees',
		runPage,
		z.object({
			assignees: z.array(
				z.object({ id: z.string(), username: z.string().nullish() }),
			),
			links,
		}),
		'List assigned users for a workflow run.',
	),
	'runs.listApprovals': operation(
		'runs.listApprovals',
		'GET',
		'/api/v1.1/workflow-runs/{workflowRunId}/approvals',
		runPage,
		z.object({
			approvals: z.array(
				z.object({
					id: z.string(),
					workflowRunId: z.string(),
					approvalTaskId: z.string(),
					subjectTaskId: z.string(),
					status: z.string(),
					comment: z.string().nullish(),
				}),
			),
			links,
		}),
		'Review the approval state of tasks in a run.',
	),
	'tasks.list': operation(
		'tasks.list',
		'GET',
		'/api/v1.1/workflow-runs/{workflowRunId}/tasks',
		runPage,
		z.object({ tasks: z.array(task), links }),
		'List tasks in workflow run order.',
	),
	'tasks.get': operation(
		'tasks.get',
		'GET',
		'/api/v1.1/workflow-runs/{workflowRunId}/tasks/{taskId}',
		z.strictObject({ workflowRunId: identifier, taskId: identifier }),
		task,
		'Get progress and completion details for one task.',
	),
	'comments.list': operation(
		'comments.list',
		'GET',
		'/api/v1.1/comments',
		runPage.extend({ taskId: identifier.optional() }),
		z.object({
			data: z.array(
				z.object({
					id: z.string(),
					taskId: z.string(),
					workflowRunId: z.string(),
					text: z.string(),
					createdDate: z.string().nullish(),
				}),
			),
			links,
		}),
		'List comments for a run or a task in that run.',
	),
};
export const processstreetEndpoints = {
	workflows: {
		list: operations['workflows.list'].endpoint,
		get: operations['workflows.get'].endpoint,
		listTasks: operations['workflows.listTasks'].endpoint,
	},
	folders: { list: operations['folders.list'].endpoint },
	runs: {
		list: operations['runs.list'].endpoint,
		get: operations['runs.get'].endpoint,
		listAssignees: operations['runs.listAssignees'].endpoint,
		listApprovals: operations['runs.listApprovals'].endpoint,
	},
	tasks: {
		list: operations['tasks.list'].endpoint,
		get: operations['tasks.get'].endpoint,
	},
	comments: { list: operations['comments.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const processstreetEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const processstreetEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const processstreetEndpointInputSchemas = project('input');
export const processstreetEndpointOutputSchemas = project('output');
