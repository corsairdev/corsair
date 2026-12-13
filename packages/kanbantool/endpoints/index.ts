import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { KanbanToolContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		KanbanToolContext,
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
				`Invalid KanbanTool ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid KanbanTool ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['tasks.create', 'comments.create'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const id = z.int().positive();
const boardInput = z.strictObject({ boardId: id });
const taskInput = z.strictObject({ taskId: id });
const summary = z.object({
	id,
	name: z.string(),
	permissions: z.array(z.string()).nullish(),
	last_activity_on: z.string().nullish(),
});
const user = z.object({
	id,
	name: z.string(),
	initials: z.string().nullish(),
	timezone: z.string().nullish(),
	boards: z.array(summary).nullish(),
});
const comment = z.object({
	id,
	user_id: id.nullish(),
	content: z.string(),
	created_at: z.string().nullish(),
});
const task = z.object({
	id,
	board_id: id,
	name: z.string().nullish(),
	workflow_stage_id: id.nullish(),
	swimlane_id: id.nullish(),
	description: z.string().nullish(),
	tags: z.string().nullish(),
	priority: z.number().nullish(),
	archived_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	comments: z.array(comment).nullish(),
});
const stage = z.object({ id, name: z.string().nullish() });
const board = summary.extend({
	workflow_stages: z.array(stage).nullish(),
	swimlanes: z.array(stage).nullish(),
	tasks: z.array(task).nullish(),
});
const change = z.object({
	id,
	board_id: id,
	what: z.string(),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	changed_object_id: id.nullish(),
});
const page = z.object({
	results: z.array(task),
	pagination: z.object({
		results_count: z.int(),
		page: z.int(),
		pages_count: z.int(),
	}),
});

const operations = {
	'users.current': operation(
		'users.current',
		'GET',
		'/api/v3/users/current.json',
		z.strictObject({}),
		user,
		'Identify the connected user and list accessible boards.',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/api/v3/users/{userId}.json',
		z.strictObject({ userId: id }),
		user,
		'Get a collaborator by ID.',
	),
	'boards.get': operation(
		'boards.get',
		'GET',
		'/api/v3/boards/{boardId}/preload.json',
		boardInput,
		board,
		'Read board settings and workflow stages without tasks.',
	),
	'boards.getDetails': operation(
		'boards.getDetails',
		'GET',
		'/api/v3/boards/{boardId}.json',
		boardInput,
		board,
		'Load a board with its current tasks.',
	),
	'boards.listChanges': operation(
		'boards.listChanges',
		'GET',
		'/api/v3/boards/{boardId}/changelog.json',
		boardInput
			.extend({
				before: id.optional(),
				after: id.optional(),
				limit: id.optional(),
			})
			.refine((v) => !!(v.before || v.after)),
		z.array(change),
		'List changes by changelog ID. Supply at least one of before or after.',
	),
	'tasks.search': operation(
		'tasks.search',
		'GET',
		'/api/v3/tasks/search.json',
		z.strictObject({
			q: z.string(),
			page: id.optional(),
			limit: id.optional(),
			board_id: z
				.string()
				.regex(/^[0-9]+(,[0-9]+)*$/)
				.optional(),
			archived: z.literal(1).optional(),
		}),
		z.union([z.array(task), page]),
		'Search tasks by query and comma-separated board IDs. Pass page for pagination.',
	),
	'tasks.get': operation(
		'tasks.get',
		'GET',
		'/api/v3/tasks/{taskId}.json',
		taskInput,
		task,
		'Get a task with comments.',
	),
	'tasks.create': operation(
		'tasks.create',
		'POST',
		'/api/v3/tasks.json',
		z.strictObject({
			board_id: id,
			name: z.string().trim().min(1),
			description: z.string().optional(),
			workflow_stage_id: id.optional(),
			swimlane_id: id.optional(),
		}),
		task,
		'Create a card on a board.',
	),
	'comments.create': operation(
		'comments.create',
		'POST',
		'/api/v3/tasks/{taskId}/comments.json',
		taskInput.extend({ content: z.string().trim().min(1) }),
		z.object({ comment }),
		'Post a comment on a task.',
	),
};
export const kanbantoolEndpoints = {
	users: {
		current: operations['users.current'].endpoint,
		get: operations['users.get'].endpoint,
	},
	boards: {
		get: operations['boards.get'].endpoint,
		getDetails: operations['boards.getDetails'].endpoint,
		listChanges: operations['boards.listChanges'].endpoint,
	},
	tasks: {
		search: operations['tasks.search'].endpoint,
		get: operations['tasks.get'].endpoint,
		create: operations['tasks.create'].endpoint,
	},
	comments: { create: operations['comments.create'].endpoint },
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
export const kanbantoolEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const kanbantoolEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const kanbantoolEndpointInputSchemas = project('input');
export const kanbantoolEndpointOutputSchemas = project('output');
