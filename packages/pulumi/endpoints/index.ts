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
		if (!input.success) {
			const issue = input.error.issues[0];
			const path =
				issue?.path
					.map((part) =>
						typeof part === 'number'
							? String(part)
							: /^[a-zA-Z0-9_.-]{1,80}$/.test(String(part))
								? String(part)
								: 'field',
					)
					.join('.') || 'request';
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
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
		get: operation('stacks.get'),
		getActivity: operation('stacks.getActivity'),
		listDeployments: operation('stacks.listDeployments'),
		getDeploymentMetadata: operation('stacks.getDeploymentMetadata'),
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
		getDriftStatus: operation('stacks.getDriftStatus'),
		getMetadata: operation('stacks.getMetadata'),
		getPolicyGroups: operation('stacks.getPolicyGroups'),
		getPolicyPacks: operation('stacks.getPolicyPacks'),
		getUpdateStatusForPreview: operation('stacks.getUpdateStatusForPreview'),
		getPreview: operation('stacks.getPreview'),
		getPreviewSummary: operation('stacks.getPreviewSummary'),
		getUpdateStatusForRefresh: operation('stacks.getUpdateStatusForRefresh'),
		getResourceCount: operation('stacks.getResourceCount'),
		getLatestStackResources: operation('stacks.getLatestStackResources'),
		getLatestStackResource: operation('stacks.getLatestStackResource'),
		getResources: operation('stacks.getResources'),
		getResource: operation('stacks.getResource'),
		listTeams: operation('stacks.listTeams'),
		getUpdateStatusForUpdate: operation('stacks.getUpdateStatusForUpdate'),
		getLatestStackUpdate: operation('stacks.getLatestStackUpdate'),
		getLatestStackPreviews: operation('stacks.getLatestStackPreviews'),
		getLatestUpdateTimeline: operation('stacks.getLatestUpdateTimeline'),
		getUpdate: operation('stacks.getUpdate'),
		getPreviews: operation('stacks.getPreviews'),
		getUpdateSummary: operation('stacks.getUpdateSummary'),
		getUpdateTimeline: operation('stacks.getUpdateTimeline'),
		listUpstreamStackReferences: operation(
			'stacks.listUpstreamStackReferences',
		),
		create: operation('stacks.create'),
		delete: operation('stacks.delete'),
		getAnnotation: operation('stacks.getAnnotation'),
		upsertStacksAnnotations: operation('stacks.upsertStacksAnnotations'),
		beginUpdate: operation('stacks.beginUpdate'),
		deletePermission: operation('stacks.deletePermission'),
		clearProjectCache: operation('stacks.clearProjectCache'),
		createScheduledDriftDeployment: operation(
			'stacks.createScheduledDriftDeployment',
		),
		updateScheduledDriftDeployment: operation(
			'stacks.updateScheduledDriftDeployment',
		),
		pauseStackDeployments: operation('stacks.pauseStackDeployments'),
		resumeStackDeployments: operation('stacks.resumeStackDeployments'),
		createScheduledDeployment: operation('stacks.createScheduledDeployment'),
		deleteScheduledDeployment: operation('stacks.deleteScheduledDeployment'),
		updateScheduledDeployment: operation('stacks.updateScheduledDeployment'),
		pauseScheduledDeployment: operation('stacks.pauseScheduledDeployment'),
		resumeScheduledDeployment: operation('stacks.resumeScheduledDeployment'),
		createScheduledTtlDeployment: operation(
			'stacks.createScheduledTtlDeployment',
		),
		updateScheduledTtlDeployment: operation(
			'stacks.updateScheduledTtlDeployment',
		),
		cancelDeployment: operation('stacks.cancelDeployment'),
		createUpdateForDestroy: operation('stacks.createUpdateForDestroy'),
		startUpdateForDestroy: operation('stacks.startUpdateForDestroy'),
		cancelUpdateDestroy: operation('stacks.cancelUpdateDestroy'),
		completeUpdateDestroy: operation('stacks.completeUpdateDestroy'),
		createJournalEntriesDestroy: operation(
			'stacks.createJournalEntriesDestroy',
		),
		appendUpdateLogEntryDestroy: operation(
			'stacks.appendUpdateLogEntryDestroy',
		),
		listWebhooks: operation('stacks.listWebhooks'),
		createWebhook: operation('stacks.createWebhook'),
		deleteWebhook: operation('stacks.deleteWebhook'),
		getWebhook: operation('stacks.getWebhook'),
		updateWebhook: operation('stacks.updateWebhook'),
		getWebhookDeliveries: operation('stacks.getWebhookDeliveries'),
		redeliverStackWebhookEvent: operation('stacks.redeliverStackWebhookEvent'),
		pingStackWebhook: operation('stacks.pingStackWebhook'),
		reassignStackOwnership: operation('stacks.reassignStackOwnership'),
		createUpdateForPreview: operation('stacks.createUpdateForPreview'),
		startUpdateForPreview: operation('stacks.startUpdateForPreview'),
		cancelUpdatePreview: operation('stacks.cancelUpdatePreview'),
		completeUpdatePreview: operation('stacks.completeUpdatePreview'),
		createJournalEntriesPreview: operation(
			'stacks.createJournalEntriesPreview',
		),
		appendUpdateLogEntryPreview: operation(
			'stacks.appendUpdateLogEntryPreview',
		),
		createUpdateForRefresh: operation('stacks.createUpdateForRefresh'),
		startUpdateForRefresh: operation('stacks.startUpdateForRefresh'),
		cancelUpdateRefresh: operation('stacks.cancelUpdateRefresh'),
		completeUpdateRefresh: operation('stacks.completeUpdateRefresh'),
		createJournalEntriesRefresh: operation(
			'stacks.createJournalEntriesRefresh',
		),
		appendUpdateLogEntryRefresh: operation(
			'stacks.appendUpdateLogEntryRefresh',
		),
		rename: operation('stacks.rename'),
		updateTags: operation('stacks.updateTags'),
		addTag: operation('stacks.addTag'),
		deleteTag: operation('stacks.deleteTag'),
		updateTag: operation('stacks.updateTag'),
		transferStack: operation('stacks.transferStack'),
		createUpdateForUpdate: operation('stacks.createUpdateForUpdate'),
		startUpdateForUpdate: operation('stacks.startUpdateForUpdate'),
		cancelUpdateUpdate: operation('stacks.cancelUpdateUpdate'),
		completeUpdateUpdate: operation('stacks.completeUpdateUpdate'),
		createJournalEntriesUpdate: operation('stacks.createJournalEntriesUpdate'),
		appendUpdateLogEntryUpdate: operation('stacks.appendUpdateLogEntryUpdate'),
		getUpdates: operation('stacks.getUpdates'),
		getStarterWorkflow: operation('stacks.getStarterWorkflow'),
		createWithAccess: operation('stacks.createWithAccess'),
	},
	changes: {
		listRequests: operation('changes.listRequests'),
		get: operation('changes.get'),
	},
	organizations: {
		get: operation('organizations.get'),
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
		listMembers: operation('organizations.listMembers'),
		getMemberTeams: operation('organizations.getMemberTeams'),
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
		listRoles: operation('organizations.listRoles'),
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
		getOrgRegistryPolicyPack: operation('registry.getOrgRegistryPolicyPack'),
		postPublishPackageVersion: operation('registry.postPublishPackageVersion'),
		deletePublishPackageVersion: operation(
			'registry.deletePublishPackageVersion',
		),
		getPackageVersion: operation('registry.getPackageVersion'),
		postPublishPackageVersionComplete: operation(
			'registry.postPublishPackageVersionComplete',
		),
		getPackageDocs: operation('registry.getPackageDocs'),
		getPackageExamples: operation('registry.getPackageExamples'),
		getPackageInstallation: operation('registry.getPackageInstallation'),
		getPackageNav: operation('registry.getPackageNav'),
		getPackageReadme: operation('registry.getPackageReadme'),
		listPolicyPacksPost: operation('registry.listPolicyPacksPost'),
		listPolicyPackVersions: operation('registry.listPolicyPackVersions'),
		getPolicyPackVersion: operation('registry.getPolicyPackVersion'),
		listTemplateVersions: operation('registry.listTemplateVersions'),
		postPublishTemplateVersion: operation(
			'registry.postPublishTemplateVersion',
		),
		deleteTemplateVersion: operation('registry.deleteTemplateVersion'),
		getTemplateVersion: operation('registry.getTemplateVersion'),
		postPublishTemplateVersionComplete: operation(
			'registry.postPublishTemplateVersionComplete',
		),
		getTemplateReadme: operation('registry.getTemplateReadme'),
		listTerraformModuleVersions: operation(
			'registry.listTerraformModuleVersions',
		),
		deleteTerraformModuleVersion: operation(
			'registry.deleteTerraformModuleVersion',
		),
		getTerraformModuleVersion: operation('registry.getTerraformModuleVersion'),
	},
	deployments: {
		create: operation('deployments.create'),
		getStatus: operation('deployments.getStatus'),
		pauseOrgDeployments: operation('deployments.pauseOrgDeployments'),
		resumeOrgDeployments: operation('deployments.resumeOrgDeployments'),
	},
	capabilities: { get: operation('capabilities.get') },
	changeGates: {
		listGates: operation('changeGates.listGates'),
		createGate: operation('changeGates.createGate'),
		deleteGate: operation('changeGates.deleteGate'),
		readGate: operation('changeGates.readGate'),
		updateGate: operation('changeGates.updateGate'),
	},
	changeRequests: {
		update: operation('changeRequests.update'),
		apply: operation('changeRequests.apply'),
		unapprove: operation('changeRequests.unapprove'),
		approve: operation('changeRequests.approve'),
		close: operation('changeRequests.close'),
		addComment: operation('changeRequests.addComment'),
		submit: operation('changeRequests.submit'),
	},
	esc: {
		configureAws: operation('esc.configureAws'),
		configureAwsSsoListAccounts: operation('esc.configureAwsSsoListAccounts'),
		configureAwsSso: operation('esc.configureAwsSso'),
		azureListAccounts: operation('esc.azureListAccounts'),
		azureSetup: operation('esc.azureSetup'),
		configureGcpListAccounts: operation('esc.configureGcpListAccounts'),
		configureGcp: operation('esc.configureGcp'),
		getContextSchema: operation('esc.getContextSchema'),
		listEnvironmentsEsc: operation('esc.listEnvironmentsEsc'),
		listOrgEnvironmentsEsc: operation('esc.listOrgEnvironmentsEsc'),
		createEnvironment: operation('esc.createEnvironment'),
		restoreEnvironment: operation('esc.restoreEnvironment'),
		listAllEnvironmentTagsEsc: operation('esc.listAllEnvironmentTagsEsc'),
		deleteEnvironment: operation('esc.deleteEnvironment'),
		checkEnvironment: operation('esc.checkEnvironment'),
		cloneEnvironment: operation('esc.cloneEnvironment'),
		createEnvironmentDraft: operation('esc.createEnvironmentDraft'),
		updateEnvironmentDraft: operation('esc.updateEnvironmentDraft'),
		createWebhook: operation('esc.createWebhook'),
		deleteWebhook: operation('esc.deleteWebhook'),
		updateWebhook: operation('esc.updateWebhook'),
		redeliverWebhookEvent: operation('esc.redeliverWebhookEvent'),
		pingWebhook: operation('esc.pingWebhook'),
		getEnvironmentMetadata: operation('esc.getEnvironmentMetadata'),
		reassignEnvironmentOwnership: operation('esc.reassignEnvironmentOwnership'),
		createEnvironmentSchedule: operation('esc.createEnvironmentSchedule'),
		deleteEnvironmentSchedule: operation('esc.deleteEnvironmentSchedule'),
		updateEnvironmentSchedule: operation('esc.updateEnvironmentSchedule'),
		listEnvironmentScheduleHistory: operation(
			'esc.listEnvironmentScheduleHistory',
		),
		pauseEnvironmentSchedule: operation('esc.pauseEnvironmentSchedule'),
		resumeEnvironmentSchedule: operation('esc.resumeEnvironmentSchedule'),
		listEnvironmentTags: operation('esc.listEnvironmentTags'),
		createEnvironmentTag: operation('esc.createEnvironmentTag'),
		deleteEnvironmentTag: operation('esc.deleteEnvironmentTag'),
		getEnvironmentTag: operation('esc.getEnvironmentTag'),
		updateEnvironmentTag: operation('esc.updateEnvironmentTag'),
		listRevisionTagsRevision: operation('esc.listRevisionTagsRevision'),
		createRevisionTagRevisionTags: operation(
			'esc.createRevisionTagRevisionTags',
		),
		deleteRevisionTag: operation('esc.deleteRevisionTag'),
		readRevisionTag: operation('esc.readRevisionTag'),
		updateRevisionTag: operation('esc.updateRevisionTag'),
		checkEnvironmentRevision: operation('esc.checkEnvironmentRevision'),
		retractEnvironmentRevision: operation('esc.retractEnvironmentRevision'),
		listRevisionTagsRevisionByVersion: operation(
			'esc.listRevisionTagsRevisionByVersion',
		),
		listProvidersEsc: operation('esc.listProvidersEsc'),
		getProviderSchemaEsc: operation('esc.getProviderSchemaEsc'),
		listRotators: operation('esc.listRotators'),
		getRotatorSchema: operation('esc.getRotatorSchema'),
	},
	insights: {
		getGraphQuerySchema: operation('insights.getGraphQuerySchema'),
		graphQuery: operation('insights.graphQuery'),
	},
	orgs: {
		updateOrganizationSettings: operation('orgs.updateOrganizationSettings'),
	},
	agentPools: {
		createOrgAgentPool: operation('agentPools.createOrgAgentPool'),
		deleteOrgAgentPool: operation('agentPools.deleteOrgAgentPool'),
		patchOrgAgentPool: operation('agentPools.patchOrgAgentPool'),
	},
	assignments: {
		listEntityAssignments: operation('assignments.listEntityAssignments'),
		updateEntityAssignment: operation('assignments.updateEntityAssignment'),
	},
	auditlogs: {
		listAuditLogEvents: operation('auditlogs.listAuditLogEvents'),
		listAuditLogEventTypes: operation('auditlogs.listAuditLogEventTypes'),
		getAuditLogsReaderKind: operation('auditlogs.getAuditLogsReaderKind'),
		listAuditLogEventsByOrgName: operation(
			'auditlogs.listAuditLogEventsByOrgName',
		),
	},
	auth: {
		getPolicy: operation('auth.getPolicy'),
		updatePolicy: operation('auth.updatePolicy'),
	},
	billing: {
		startOrganizationTrial: operation('billing.startOrganizationTrial'),
	},
	bulkTransfer: {
		transferAllStacks: operation('bulkTransfer.transferAllStacks'),
	},
	cmk: {
		listOrganizationKeys: operation('cmk.listOrganizationKeys'),
		createOrganizationKey: operation('cmk.createOrganizationKey'),
		disableAllOrganizationKeys: operation('cmk.disableAllOrganizationKeys'),
		listOrganizationKeyMigrations: operation(
			'cmk.listOrganizationKeyMigrations',
		),
		retryOrganizationKeyMigrations: operation(
			'cmk.retryOrganizationKeyMigrations',
		),
		setDefaultOrganizationKey: operation('cmk.setDefaultOrganizationKey'),
		disableOrganizationKey: operation('cmk.disableOrganizationKey'),
	},
	coherenceWindows: {
		createSubgroup: operation('coherenceWindows.createSubgroup'),
		closeCoherenceWindowSubgroup: operation(
			'coherenceWindows.closeCoherenceWindowSubgroup',
		),
	},
	hooks: {
		listOrganizationWebhooks: operation('hooks.listOrganizationWebhooks'),
		createOrganizationWebhook: operation('hooks.createOrganizationWebhook'),
		deleteOrganizationWebhook: operation('hooks.deleteOrganizationWebhook'),
		getOrganizationWebhook: operation('hooks.getOrganizationWebhook'),
		updateOrganizationWebhook: operation('hooks.updateOrganizationWebhook'),
		getOrganizationWebhookDeliveries: operation(
			'hooks.getOrganizationWebhookDeliveries',
		),
		redeliverOrganizationWebhookEvent: operation(
			'hooks.redeliverOrganizationWebhookEvent',
		),
		pingOrganizationWebhook: operation('hooks.pingOrganizationWebhook'),
	},
	insightsScans: {
		getUsageSummaryInsightsScans: operation(
			'insightsScans.getUsageSummaryInsightsScans',
		),
	},
	invites: {
		batchCreateOrgInviteEmail: operation('invites.batchCreateOrgInviteEmail'),
		cancelOrgInvite: operation('invites.cancelOrgInvite'),
		acceptOrgInvite: operation('invites.acceptOrgInvite'),
		resendOrgInvite: operation('invites.resendOrgInvite'),
	},
	members: {
		deleteOrganizationMember: operation('members.deleteOrganizationMember'),
		updateOrganizationMember: operation('members.updateOrganizationMember'),
		addOrganizationMember: operation('members.addOrganizationMember'),
		setSoleOrganizationAdmin: operation('members.setSoleOrganizationAdmin'),
	},
	metadata: {
		getOrganizationMetadata: operation('metadata.getOrganizationMetadata'),
	},
	neo: {
		getOrgNeoTokenBudget: operation('neo.getOrgNeoTokenBudget'),
		deleteUsageCap: operation('neo.deleteUsageCap'),
		getUsageCap: operation('neo.getUsageCap'),
		updateUsageCap: operation('neo.updateUsageCap'),
	},
	notifications: {
		listDestinations: operation('notifications.listDestinations'),
	},
	oidc: {
		listOrgsOidcIssuers: operation('oidc.listOrgsOidcIssuers'),
		registerOidcIssuer: operation('oidc.registerOidcIssuer'),
		deleteIssuer: operation('oidc.deleteIssuer'),
		getIssuer: operation('oidc.getIssuer'),
		updateIssuer: operation('oidc.updateIssuer'),
		regenerateThumbprints: operation('oidc.regenerateThumbprints'),
	},
	policy: {
		listExceptions: operation('policy.listExceptions'),
		createException: operation('policy.createException'),
		removeException: operation('policy.removeException'),
		getException: operation('policy.getException'),
		listFindings: operation('policy.listFindings'),
		getFindingsCompliance: operation('policy.getFindingsCompliance'),
		getFindingsFilters: operation('policy.getFindingsFilters'),
		getFindingsMetadata: operation('policy.getFindingsMetadata'),
		listFindingsPolicies: operation('policy.listFindingsPolicies'),
		getFinding: operation('policy.getFinding'),
		updateFinding: operation('policy.updateFinding'),
	},
	policygroups: {
		newPolicyGroup: operation('policygroups.newPolicyGroup'),
		previewAccountMatchRule: operation('policygroups.previewAccountMatchRule'),
		previewStackMatchRule: operation('policygroups.previewStackMatchRule'),
		deletePolicyGroup: operation('policygroups.deletePolicyGroup'),
		updatePolicyGroup: operation('policygroups.updatePolicyGroup'),
		batchUpdatePolicyGroup: operation('policygroups.batchUpdatePolicyGroup'),
	},
	policypacks: {
		createPolicyPack: operation('policypacks.createPolicyPack'),
		deletePolicyPackOrgsPolicypacks: operation(
			'policypacks.deletePolicyPackOrgsPolicypacks',
		),
		deletePolicyPackVersion: operation('policypacks.deletePolicyPackVersion'),
		completePolicyPack: operation('policypacks.completePolicyPack'),
		getPolicyPackConfigSchema: operation(
			'policypacks.getPolicyPackConfigSchema',
		),
	},
	restoreStack: {
		listDeletedStacks: operation('restoreStack.listDeletedStacks'),
		restoreDeletedStack: operation('restoreStack.restoreDeletedStack'),
	},
	roles: {
		create: operation('roles.create'),
		listAvailableScopes: operation('roles.listAvailableScopes'),
		delete: operation('roles.delete'),
		update: operation('roles.update'),
		updateOrganizationDefaultRole: operation(
			'roles.updateOrganizationDefaultRole',
		),
	},
	saml: {
		getSamlOrganization: operation('saml.getSamlOrganization'),
		updateSamlOrganization: operation('saml.updateSamlOrganization'),
		listSamlOrganizationAdmins: operation('saml.listSamlOrganizationAdmins'),
		updateSamlOrganizationAdmins: operation(
			'saml.updateSamlOrganizationAdmins',
		),
	},
	search: {
		getResourceColumnFilterSet: operation('search.getResourceColumnFilterSet'),
		getResourceDashboardAggregations: operation(
			'search.getResourceDashboardAggregations',
		),
		getNaturalLanguageQuery: operation('search.getNaturalLanguageQuery'),
		getOrgResourceSearchQuery: operation('search.getOrgResourceSearchQuery'),
	},
	servicePrincipals: {
		create: operation('servicePrincipals.create'),
		listRoles: operation('servicePrincipals.listRoles'),
		updateRoles: operation('servicePrincipals.updateRoles'),
	},
	services: {
		create: operation('services.create'),
		delete: operation('services.delete'),
		update: operation('services.update'),
		addItems: operation('services.addItems'),
		removeItem: operation('services.removeItem'),
	},
	teams: {
		createGitHubTeam: operation('teams.createGitHubTeam'),
		createPulumiTeam: operation('teams.createPulumiTeam'),
		delete: operation('teams.delete'),
		update: operation('teams.update'),
		enableRoles: operation('teams.enableRoles'),
		deleteRole: operation('teams.deleteRole'),
		updateRoles: operation('teams.updateRoles'),
	},
	template: {
		getProjectTemplate: operation('template.getProjectTemplate'),
		getOrgTemplateDownload: operation('template.getOrgTemplateDownload'),
		getOrgTemplateReadme: operation('template.getOrgTemplateReadme'),
	},
	templates: {
		createOrgTemplateCollection: operation(
			'templates.createOrgTemplateCollection',
		),
		deleteOrgTemplateCollection: operation(
			'templates.deleteOrgTemplateCollection',
		),
		updateOrgTemplateCollection: operation(
			'templates.updateOrgTemplateCollection',
		),
	},
	user: {
		listGitHubOrganizationTeams: operation('user.listGitHubOrganizationTeams'),
		getDefaultOrganization: operation('user.getDefaultOrganization'),
		updateDefaultOrganization: operation('user.updateDefaultOrganization'),
		deletePendingEmailChange: operation('user.deletePendingEmailChange'),
		getLatestPendingEmailChange: operation('user.getLatestPendingEmailChange'),
		listOrgInvites: operation('user.listOrgInvites'),
		deleteIdentityProvider: operation('user.deleteIdentityProvider'),
		listIdentityProviderOrganizations: operation(
			'user.listIdentityProviderOrganizations',
		),
		syncWithIdentityProvider: operation('user.syncWithIdentityProvider'),
		getHasVerifiedEmail: operation('user.getHasVerifiedEmail'),
	},
	automations: {
		listAgentAutomations: operation('automations.listAgentAutomations'),
		createAgentAutomation: operation('automations.createAgentAutomation'),
		deleteAgentAutomation: operation('automations.deleteAgentAutomation'),
		getAgentAutomation: operation('automations.getAgentAutomation'),
		updateAgentAutomation: operation('automations.updateAgentAutomation'),
		updateAgentAutomationPaused: operation(
			'automations.updateAgentAutomationPaused',
		),
		runAgentAutomationOnce: operation('automations.runAgentAutomationOnce'),
		listAgentAutomationTasks: operation('automations.listAgentAutomationTasks'),
		rotateAgentAutomationTriggerSecret: operation(
			'automations.rotateAgentAutomationTriggerSecret',
		),
	},
};
