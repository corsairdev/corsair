import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PulumiContext } from '../index';
import { routes } from './routes';
import {
	pulumiEndpointInputSchemas as inputs,
	pulumiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PulumiContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Pulumi ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Pulumi ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	account: { current: operation('account.current') },
	stacks: {
		list: operation('stacks.list'),
		getStack: operation('stacks.getStack'),
		getStackActivity: operation('stacks.getStackActivity'),
		listStackDeploymentsHandlerV2: operation(
			'stacks.listStackDeploymentsHandlerV2',
		),
		stackDeploymentsMetadata: operation('stacks.stackDeploymentsMetadata'),
		listScheduledDeployment: operation('stacks.listScheduledDeployment'),
		readScheduledDeployment: operation('stacks.readScheduledDeployment'),
		listScheduledDeploymentHistory: operation(
			'stacks.listScheduledDeploymentHistory',
		),
		getDeploymentVersion: operation('stacks.getDeploymentVersion'),
		getDeployment: operation('stacks.getDeployment'),
		getDeploymentUpdates: operation('stacks.getDeploymentUpdates'),
		getUpdateStatusForDestroy: operation('stacks.getUpdateStatusForDestroy'),
		listDownstreamStackReferences: operation(
			'stacks.listDownstreamStackReferences',
		),
		listDriftRuns: operation('stacks.listDriftRuns'),
		getDriftRun: operation('stacks.getDriftRun'),
		getStackDriftStatus: operation('stacks.getStackDriftStatus'),
		getStackMetadata: operation('stacks.getStackMetadata'),
		getStackPolicyGroups: operation('stacks.getStackPolicyGroups'),
		getStackPolicyPacks: operation('stacks.getStackPolicyPacks'),
		getUpdateStatusForPreview: operation('stacks.getUpdateStatusForPreview'),
		getStackPreview: operation('stacks.getStackPreview'),
		getStackPreviewSummary: operation('stacks.getStackPreviewSummary'),
		getUpdateStatusForRefresh: operation('stacks.getUpdateStatusForRefresh'),
		getStackResourceCount: operation('stacks.getStackResourceCount'),
		getLatestStackResources: operation('stacks.getLatestStackResources'),
		getLatestStackResource: operation('stacks.getLatestStackResource'),
		getStackResources: operation('stacks.getStackResources'),
		getStackResource: operation('stacks.getStackResource'),
		listStackTeams: operation('stacks.listStackTeams'),
		getUpdateStatusForUpdate: operation('stacks.getUpdateStatusForUpdate'),
		getLatestStackUpdate: operation('stacks.getLatestStackUpdate'),
		getLatestStackPreviews: operation('stacks.getLatestStackPreviews'),
		getLatestUpdateTimeline: operation('stacks.getLatestUpdateTimeline'),
		getStackUpdate: operation('stacks.getStackUpdate'),
		getStackPreviews: operation('stacks.getStackPreviews'),
		getStackUpdateSummary: operation('stacks.getStackUpdateSummary'),
		getUpdateTimeline: operation('stacks.getUpdateTimeline'),
		listUpstreamStackReferences: operation(
			'stacks.listUpstreamStackReferences',
		),
	},
	changes: {
		listChangeRequests: operation('changes.listChangeRequests'),
		get: operation('changes.get'),
	},
	organizations: {
		getOrganization: operation('organizations.getOrganization'),
		listOrgAgentPool: operation('organizations.listOrgAgentPool'),
		getAgentPool: operation('organizations.getAgentPool'),
		listAgentPoolStacks: operation('organizations.listAgentPoolStacks'),
		listOrgDeployments: operation('organizations.listOrgDeployments'),
		orgDeploymentsMetadata: operation('organizations.orgDeploymentsMetadata'),
		getUsageSummaryDeployCompute: operation(
			'organizations.getUsageSummaryDeployCompute',
		),
		getDeployUsageReport: operation('organizations.getDeployUsageReport'),
		getUsageSummaryDiscoveredResourceHours: operation(
			'organizations.getUsageSummaryDiscoveredResourceHours',
		),
		listOrgInvites: operation('organizations.listOrgInvites'),
		getOrgInvite: operation('organizations.getOrgInvite'),
		listOrganizationMembers: operation('organizations.listOrganizationMembers'),
		getOrganizationMemberTeams: operation(
			'organizations.getOrganizationMemberTeams',
		),
		getPackageUsedByStacks: operation('organizations.getPackageUsedByStacks'),
		listPolicyGroups: operation('organizations.listPolicyGroups'),
		getPolicyGroupMetadata: operation('organizations.getPolicyGroupMetadata'),
		getPolicyGroup: operation('organizations.getPolicyGroup'),
		listPolicyGroupAccounts: operation('organizations.listPolicyGroupAccounts'),
		listPolicyGroupStacks: operation('organizations.listPolicyGroupStacks'),
		listPolicyPacksOrgs: operation('organizations.listPolicyPacksOrgs'),
		getPolicyPack: operation('organizations.getPolicyPack'),
		getUsageSummaryResourceHours: operation(
			'organizations.getUsageSummaryResourceHours',
		),
		listRolesByOrgIDAndUXPurpose: operation(
			'organizations.listRolesByOrgIDAndUXPurpose',
		),
		getRole: operation('organizations.getRole'),
		listTeamsWithRole: operation('organizations.listTeamsWithRole'),
		listUsersWithRole: operation('organizations.listUsersWithRole'),
		listServices: operation('organizations.listServices'),
		getService: operation('organizations.getService'),
		listTeams: operation('organizations.listTeams'),
		getTeam: operation('organizations.getTeam'),
		listTeamRoles: operation('organizations.listTeamRoles'),
		getOrgTemplates: operation('organizations.getOrgTemplates'),
		getOrgTemplateCollections: operation(
			'organizations.getOrgTemplateCollections',
		),
	},
	registry: {
		listPackages: operation('registry.listPackages'),
		listTemplates: operation('registry.listTemplates'),
		listTerraformModules: operation('registry.listTerraformModules'),
	},
	deployments: { create: operation('deployments.create') },
};
