import type { LovableEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const list: LovableEndpoints['projectsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.list',
			input: Inputs.projectsList,
			output: Outputs.projectsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/v1/projects',
			query: {
				workspace_id: parsed.workspace_id,
				visibility: parsed.visibility,
				is_published: parsed.is_published,
				publish_audience: parsed.publish_audience,
				folder_id: parsed.folder_id,
				is_in_folder: parsed.is_in_folder,
				query: parsed.query,
				limit: parsed.limit,
				cursor: parsed.cursor,
			},
		}),
		{ log: (_, result) => ({ count: result.data.length }) },
	);

export const get: LovableEndpoints['projectsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.get',
			input: Inputs.projectsGet,
			output: Outputs.projectsGet,
		},
		input,
		({ project_id }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}`,
		}),
		{ log: ({ project_id }) => ({ projectId: project_id }) },
	);

export const update: LovableEndpoints['projectsUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.update',
			input: Inputs.projectsUpdate,
			output: Outputs.projectsUpdate,
		},
		input,
		({ project_id, name, visibility }) => ({
			method: 'PATCH',
			path: `/v1/projects/${segment(project_id)}`,
			body: {
				...(name !== undefined ? { name } : {}),
				...(visibility !== undefined ? { visibility } : {}),
			},
		}),
		{ log: ({ project_id }) => ({ projectId: project_id }) },
	);

export const remove: LovableEndpoints['projectsDelete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'projects.delete',
			input: Inputs.projectsDelete,
			output: Outputs.projectsDelete,
		},
		input,
		({ project_id }) => ({
			method: 'DELETE',
			path: `/v1/projects/${segment(project_id)}`,
		}),
		{
			shape: () => ({ deleted: true }),
			log: ({ project_id }) => ({ projectId: project_id }),
		},
	);

export const createEmbedUrl: LovableEndpoints['projectsCreateEmbedUrl'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'projects.createEmbedUrl',
			input: Inputs.projectsCreateEmbedUrl,
			output: Outputs.projectsCreateEmbedUrl,
		},
		input,
		({ project_id, parent_origin }) => ({
			method: 'POST',
			path: `/v1/projects/${segment(project_id)}/embed-url`,
			body: { parent_origin },
		}),
		{ log: ({ project_id }) => ({ projectId: project_id }) },
	);

export const listCollaborators: LovableEndpoints['projectsListCollaborators'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'projects.listCollaborators',
				input: Inputs.projectsListCollaborators,
				output: Outputs.projectsListCollaborators,
			},
			input,
			({ project_id, limit, cursor }) => ({
				method: 'GET',
				path: `/v1/projects/${segment(project_id)}/collaborators`,
				query: { limit, cursor },
			}),
			{ log: (_, result) => ({ count: result.data.length }) },
		);

export const listPiiLabels: LovableEndpoints['projectsListPiiLabels'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'projects.listPiiLabels',
			input: Inputs.projectsListPiiLabels,
			output: Outputs.projectsListPiiLabels,
		},
		input,
		({ project_id, limit, cursor }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/pii-labels`,
			query: { limit, cursor },
		}),
		{
			// Each label's quote can be unmasked personal data; log the count only.
			log: ({ project_id }, result) => ({
				projectId: project_id,
				count: result.data.length,
			}),
		},
	);
