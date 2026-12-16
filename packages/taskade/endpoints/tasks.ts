import type { TaskadeEndpoints } from '..';
import { call } from './call';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './types';

export const list: TaskadeEndpoints['tasksList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'tasks.list',
			input: TaskadeEndpointInputSchemas.tasksList,
			output: TaskadeEndpointOutputSchemas.tasksList,
		},
		input,
		(parsed) => ({ path: '/listTasks', body: parsed, readOnly: true }),
		(parsed, result) => ({
			projectId: parsed.projectId,
			count: result.items.length,
		}),
	);

export const create: TaskadeEndpoints['tasksCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'tasks.create',
			input: TaskadeEndpointInputSchemas.tasksCreate,
			output: TaskadeEndpointOutputSchemas.tasksCreate,
		},
		input,
		(parsed) => ({
			path: '/createTask',
			body: {
				projectId: parsed.projectId,
				// The API asks for both fields on every task. These defaults add a
				// Markdown task at the end of the project.
				tasks: parsed.tasks.map((task) => ({
					...task,
					contentType: task.contentType ?? 'text/markdown',
					placement: task.placement ?? 'beforeend',
				})),
			},
			readOnly: false,
		}),
		(parsed, result) => ({
			projectId: parsed.projectId,
			count: result.items.length,
		}),
	);

export const update: TaskadeEndpoints['tasksUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'tasks.update',
			input: TaskadeEndpointInputSchemas.tasksUpdate,
			output: TaskadeEndpointOutputSchemas.tasksUpdate,
		},
		input,
		(parsed) => ({
			path: '/updateTask',
			body: { ...parsed, contentType: parsed.contentType ?? 'text/markdown' },
			readOnly: false,
		}),
		(parsed) => ({ projectId: parsed.projectId, taskId: parsed.taskId }),
	);

export const complete: TaskadeEndpoints['tasksComplete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'tasks.complete',
			input: TaskadeEndpointInputSchemas.tasksComplete,
			output: TaskadeEndpointOutputSchemas.tasksComplete,
		},
		input,
		(parsed) => ({ path: '/completeTask', body: parsed, readOnly: false }),
		(parsed, result) => ({
			projectId: parsed.projectId,
			taskId: parsed.taskId,
			recurred: result.item.recurred,
		}),
	);

export const uncomplete: TaskadeEndpoints['tasksUncomplete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'tasks.uncomplete',
			input: TaskadeEndpointInputSchemas.tasksUncomplete,
			output: TaskadeEndpointOutputSchemas.tasksUncomplete,
		},
		input,
		(parsed) => ({ path: '/uncompleteTask', body: parsed, readOnly: false }),
		(parsed) => ({ projectId: parsed.projectId, taskId: parsed.taskId }),
	);
