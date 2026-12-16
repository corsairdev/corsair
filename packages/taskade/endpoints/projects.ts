import type { TaskadeEndpoints } from '..';
import { call } from './call';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './types';

export const list: TaskadeEndpoints['projectsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.list',
			input: TaskadeEndpointInputSchemas.projectsList,
			output: TaskadeEndpointOutputSchemas.projectsList,
		},
		input,
		(parsed) => ({ path: '/listProjects', body: parsed, readOnly: true }),
		(parsed, result) => ({
			spaceId: parsed.spaceId,
			count: result.items.length,
		}),
	);

export const get: TaskadeEndpoints['projectsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.get',
			input: TaskadeEndpointInputSchemas.projectsGet,
			output: TaskadeEndpointOutputSchemas.projectsGet,
		},
		input,
		(parsed) => ({ path: '/getProject', body: parsed, readOnly: true }),
		(parsed) => ({ projectId: parsed.projectId }),
	);

export const create: TaskadeEndpoints['projectsCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.create',
			input: TaskadeEndpointInputSchemas.projectsCreate,
			output: TaskadeEndpointOutputSchemas.projectsCreate,
		},
		input,
		(parsed) => ({
			path: '/createProject',
			// The API takes Markdown only and asks for the type explicitly.
			body: { ...parsed, contentType: 'text/markdown' },
			readOnly: false,
		}),
		(parsed, result) => ({
			spaceId: parsed.spaceId,
			projectId: result.item.id,
		}),
	);

export const archive: TaskadeEndpoints['projectsArchive'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.archive',
			input: TaskadeEndpointInputSchemas.projectsArchive,
			output: TaskadeEndpointOutputSchemas.projectsArchive,
		},
		input,
		(parsed) => ({ path: '/archiveProject', body: parsed, readOnly: false }),
		(parsed) => ({ projectId: parsed.projectId }),
	);

export const restore: TaskadeEndpoints['projectsRestore'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.restore',
			input: TaskadeEndpointInputSchemas.projectsRestore,
			output: TaskadeEndpointOutputSchemas.projectsRestore,
		},
		input,
		(parsed) => ({ path: '/restoreProject', body: parsed, readOnly: false }),
		(parsed) => ({ projectId: parsed.projectId }),
	);
