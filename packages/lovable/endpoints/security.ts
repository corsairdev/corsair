import type { LovableEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const listScans: LovableEndpoints['securityListScans'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'security.listScans',
			input: Inputs.securityListScans,
			output: Outputs.securityListScans,
		},
		input,
		({ project_id, limit, cursor }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/security-scans`,
			query: { limit, cursor },
		}),
		{
			log: ({ project_id }, result) => ({
				projectId: project_id,
				count: result.data.length,
			}),
		},
	);

export const getScan: LovableEndpoints['securityGetScan'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'security.getScan',
			input: Inputs.securityGetScan,
			output: Outputs.securityGetScan,
		},
		input,
		({ project_id, scan_id }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/security-scans/${segment(scan_id)}`,
		}),
		{
			log: ({ project_id, scan_id }, result) => ({
				projectId: project_id,
				scanId: scan_id,
				status: result.status,
			}),
		},
	);

export const listScanFindings: LovableEndpoints['securityListScanFindings'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'security.listScanFindings',
			input: Inputs.securityListScanFindings,
			output: Outputs.securityListScanFindings,
		},
		input,
		({ project_id, scan_id, limit, cursor }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/security-scans/${segment(scan_id)}/findings`,
			query: { limit, cursor },
		}),
		{
			log: ({ project_id, scan_id }, result) => ({
				projectId: project_id,
				scanId: scan_id,
				count: result.data.length,
			}),
		},
	);

export const getInsights: LovableEndpoints['securityGetInsights'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'security.getInsights',
			input: Inputs.securityGetInsights,
			output: Outputs.securityGetInsights,
		},
		input,
		({ workspace_id, review_priority }) => ({
			method: 'GET',
			path: `/v1/workspaces/${segment(workspace_id)}/security-center/insights`,
			query: { review_priority },
		}),
		{
			log: ({ workspace_id }, result) => ({
				workspaceId: workspace_id,
				count: result.findings.length,
			}),
		},
	);

export const listInsightProjects: LovableEndpoints['securityListInsightProjects'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'security.listInsightProjects',
				input: Inputs.securityListInsightProjects,
				output: Outputs.securityListInsightProjects,
			},
			input,
			(parsed) => ({
				method: 'GET',
				path: `/v1/workspaces/${segment(parsed.workspace_id)}/security-center/insights/projects`,
				query: {
					limit: parsed.limit,
					cursor: parsed.cursor,
					query: parsed.query,
					sort_by: parsed.sort_by,
					sort_order: parsed.sort_order,
					activity_group: parsed.activity_group,
					is_published: parsed.is_published,
					visibility: parsed.visibility,
					has_pii: parsed.has_pii,
					has_connectors: parsed.has_connectors,
					publish_audience: parsed.publish_audience,
					review_priority: parsed.review_priority,
					finding_type_id: parsed.finding_type_id,
					folder_id: parsed.folder_id,
					is_in_folder: parsed.is_in_folder,
				},
			}),
			{
				log: ({ workspace_id }, result) => ({
					workspaceId: workspace_id,
					count: result.data.length,
					total: result.total,
				}),
			},
		);
