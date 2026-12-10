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
