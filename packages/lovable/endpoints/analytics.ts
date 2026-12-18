import type { LovableEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const getProject: LovableEndpoints['analyticsGetProject'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'analytics.getProject',
			input: Inputs.analyticsGetProject,
			output: Outputs.analyticsGetProject,
		},
		input,
		({ project_id, starts_at, ends_at, granularity }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/analytics`,
			query: { starts_at, ends_at, granularity },
		}),
		{ log: ({ project_id }) => ({ projectId: project_id }) },
	);

export const getProjectBreakdowns: LovableEndpoints['analyticsGetProjectBreakdowns'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'analytics.getProjectBreakdowns',
				input: Inputs.analyticsGetProjectBreakdowns,
				output: Outputs.analyticsGetProjectBreakdowns,
			},
			input,
			({ project_id, starts_at, ends_at }) => ({
				method: 'GET',
				path: `/v1/projects/${segment(project_id)}/analytics/breakdowns`,
				query: { starts_at, ends_at },
			}),
			{ log: ({ project_id }) => ({ projectId: project_id }) },
		);

export const getProjectRealtime: LovableEndpoints['analyticsGetProjectRealtime'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'analytics.getProjectRealtime',
				input: Inputs.analyticsGetProjectRealtime,
				output: Outputs.analyticsGetProjectRealtime,
			},
			input,
			({ project_id }) => ({
				method: 'GET',
				path: `/v1/projects/${segment(project_id)}/analytics/realtime`,
			}),
			{
				log: ({ project_id }, result) => ({
					projectId: project_id,
					currentVisitors: result.current_visitors,
				}),
			},
		);

export const getWorkspace: LovableEndpoints['analyticsGetWorkspace'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'analytics.getWorkspace',
			input: Inputs.analyticsGetWorkspace,
			output: Outputs.analyticsGetWorkspace,
		},
		input,
		({ workspace_id, starts_at, ends_at, granularity }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}/analytics`,
			query: { starts_at, ends_at, granularity },
		}),
		{ log: ({ workspace_id }) => ({ workspaceId: workspace_id }) },
	);
