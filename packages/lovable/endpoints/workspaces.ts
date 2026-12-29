import type { LovableEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const list: LovableEndpoints['workspacesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'workspaces.list',
			input: Inputs.workspacesList,
			output: Outputs.workspacesList,
		},
		input,
		({ limit, cursor }) => ({
			method: 'GET',
			path: '/v1/workspaces',
			query: { limit, cursor },
		}),
		{ log: (_, result) => ({ count: result.data.length }) },
	);

export const get: LovableEndpoints['workspacesGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'workspaces.get',
			input: Inputs.workspacesGet,
			output: Outputs.workspacesGet,
		},
		input,
		({ workspace_id }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}`,
		}),
		{ log: ({ workspace_id }) => ({ workspaceId: workspace_id }) },
	);

export const listFolders: LovableEndpoints['workspacesListFolders'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'workspaces.listFolders',
			input: Inputs.workspacesListFolders,
			output: Outputs.workspacesListFolders,
		},
		input,
		({ workspace_id, limit, cursor }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}/folders`,
			query: { limit, cursor },
		}),
		{
			log: ({ workspace_id }, result) => ({
				workspaceId: workspace_id,
				count: result.data.length,
			}),
		},
	);

export const listGroups: LovableEndpoints['workspacesListGroups'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'workspaces.listGroups',
			input: Inputs.workspacesListGroups,
			output: Outputs.workspacesListGroups,
		},
		input,
		({ workspace_id, limit, cursor }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}/groups`,
			query: { limit, cursor },
		}),
		{
			log: ({ workspace_id }, result) => ({
				workspaceId: workspace_id,
				count: result.data.length,
			}),
		},
	);

export const listMembers: LovableEndpoints['workspacesListMembers'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'workspaces.listMembers',
			input: Inputs.workspacesListMembers,
			output: Outputs.workspacesListMembers,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(parsed.workspace_id)}/members`,
			query: {
				limit: parsed.limit,
				cursor: parsed.cursor,
				query: parsed.query,
				role: parsed.role,
				sort_by: parsed.sort_by,
				sort_order: parsed.sort_order,
				scim_managed: parsed.scim_managed,
			},
		}),
		{
			// The search text can be an email address: only the count is logged.
			log: ({ workspace_id }, result) => ({
				workspaceId: workspace_id,
				count: result.data.length,
			}),
		},
	);

export const getMember: LovableEndpoints['workspacesGetMember'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'workspaces.getMember',
			input: Inputs.workspacesGetMember,
			output: Outputs.workspacesGetMember,
		},
		input,
		({ workspace_id, user_id }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}/members/${segment(user_id)}`,
		}),
		{ log: ({ workspace_id }) => ({ workspaceId: workspace_id }) },
	);
