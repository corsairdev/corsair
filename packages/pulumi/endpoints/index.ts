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
		createStack: operation('stacks.createStack'),
		deleteStack: operation('stacks.deleteStack'),
		getStacksAnnotation: operation('stacks.getStacksAnnotation'),
		upsertStacksAnnotations: operation('stacks.upsertStacksAnnotations'),
		batchDecryptValue: operation('stacks.batchDecryptValue'),
		batchEncryptValue: operation('stacks.batchEncryptValue'),
		beginUpdate: operation('stacks.beginUpdate'),
		deleteStackPermission: operation('stacks.deleteStackPermission'),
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
		createScheduledTTLDeployment: operation(
			'stacks.createScheduledTTLDeployment',
		),
		updateScheduledTTLDeployment: operation(
			'stacks.updateScheduledTTLDeployment',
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
		listStackWebhooks: operation('stacks.listStackWebhooks'),
		createStackWebhook: operation('stacks.createStackWebhook'),
		deleteStackWebhook: operation('stacks.deleteStackWebhook'),
		getStackWebhook: operation('stacks.getStackWebhook'),
		updateStackWebhook: operation('stacks.updateStackWebhook'),
		getStackWebhookDeliveries: operation('stacks.getStackWebhookDeliveries'),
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
		renameStack: operation('stacks.renameStack'),
		updateStackTags: operation('stacks.updateStackTags'),
		addStackTag: operation('stacks.addStackTag'),
		deleteStackTag: operation('stacks.deleteStackTag'),
		updateStackTag: operation('stacks.updateStackTag'),
		transferStack: operation('stacks.transferStack'),
		createUpdateForUpdate: operation('stacks.createUpdateForUpdate'),
		startUpdateForUpdate: operation('stacks.startUpdateForUpdate'),
		cancelUpdateUpdate: operation('stacks.cancelUpdateUpdate'),
		completeUpdateUpdate: operation('stacks.completeUpdateUpdate'),
		createJournalEntriesUpdate: operation('stacks.createJournalEntriesUpdate'),
		appendUpdateLogEntryUpdate: operation('stacks.appendUpdateLogEntryUpdate'),
		getStackUpdates: operation('stacks.getStackUpdates'),
		getStackStarterWorkflow: operation('stacks.getStackStarterWorkflow'),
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
		listPolicyPackVersionsForRegistry: operation(
			'registry.listPolicyPackVersionsForRegistry',
		),
		getPolicyPackVersionForRegistry: operation(
			'registry.getPolicyPackVersionForRegistry',
		),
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
		getDeploymentsStatus: operation('deployments.getDeploymentsStatus'),
		pauseOrgDeployments: operation('deployments.pauseOrgDeployments'),
		resumeOrgDeployments: operation('deployments.resumeOrgDeployments'),
	},
	capabilities: { capabilities: operation('capabilities.capabilities') },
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
		aWSSetup: operation('esc.aWSSetup'),
		aWSSSOListAccounts: operation('esc.aWSSSOListAccounts'),
		aWSSSOInitiate: operation('esc.aWSSSOInitiate'),
		aWSSSOSetup: operation('esc.aWSSSOSetup'),
		azureListAccounts: operation('esc.azureListAccounts'),
		azureSetup: operation('esc.azureSetup'),
		completeOAuth: operation('esc.completeOAuth'),
		gCPListAccounts: operation('esc.gCPListAccounts'),
		gCPSetup: operation('esc.gCPSetup'),
		initiateOAuth: operation('esc.initiateOAuth'),
		getContextSchema: operation('esc.getContextSchema'),
		listEnvironmentsEsc: operation('esc.listEnvironmentsEsc'),
		listOrgEnvironmentsEsc: operation('esc.listOrgEnvironmentsEsc'),
		createEnvironmentEscEnvironments: operation(
			'esc.createEnvironmentEscEnvironments',
		),
		restoreEnvironment: operation('esc.restoreEnvironment'),
		listAllEnvironmentTagsEsc: operation('esc.listAllEnvironmentTagsEsc'),
		deleteEnvironmentEscEnvironments: operation(
			'esc.deleteEnvironmentEscEnvironments',
		),
		checkEnvironmentEscEnvironments: operation(
			'esc.checkEnvironmentEscEnvironments',
		),
		cloneEnvironment: operation('esc.cloneEnvironment'),
		createEnvironmentDraft: operation('esc.createEnvironmentDraft'),
		updateEnvironmentDraft: operation('esc.updateEnvironmentDraft'),
		createWebhookEscEnvironments: operation('esc.createWebhookEscEnvironments'),
		deleteWebhookEscEnvironments: operation('esc.deleteWebhookEscEnvironments'),
		updateWebhookEscEnvironments: operation('esc.updateWebhookEscEnvironments'),
		redeliverWebhookEventEscEnvironments: operation(
			'esc.redeliverWebhookEventEscEnvironments',
		),
		pingWebhookEscEnvironments: operation('esc.pingWebhookEscEnvironments'),
		getEnvironmentMetadataEscEnvironments: operation(
			'esc.getEnvironmentMetadataEscEnvironments',
		),
		reassignEnvironmentOwnership: operation('esc.reassignEnvironmentOwnership'),
		createEnvironmentSchedule: operation('esc.createEnvironmentSchedule'),
		deleteEnvironmentSchedule: operation('esc.deleteEnvironmentSchedule'),
		updateEnvironmentSchedule: operation('esc.updateEnvironmentSchedule'),
		listEnvironmentScheduleHistory: operation(
			'esc.listEnvironmentScheduleHistory',
		),
		pauseEnvironmentSchedule: operation('esc.pauseEnvironmentSchedule'),
		resumeEnvironmentSchedule: operation('esc.resumeEnvironmentSchedule'),
		listEnvironmentTagsEscEnvironments: operation(
			'esc.listEnvironmentTagsEscEnvironments',
		),
		createEnvironmentTagEscEnvironments: operation(
			'esc.createEnvironmentTagEscEnvironments',
		),
		deleteEnvironmentTagEscEnvironments: operation(
			'esc.deleteEnvironmentTagEscEnvironments',
		),
		getEnvironmentTagEscEnvironments: operation(
			'esc.getEnvironmentTagEscEnvironments',
		),
		updateEnvironmentTagEscEnvironments: operation(
			'esc.updateEnvironmentTagEscEnvironments',
		),
		listRevisionTagsEscEnvironmentsVersions: operation(
			'esc.listRevisionTagsEscEnvironmentsVersions',
		),
		createRevisionTagEscEnvironmentsVersionsTags: operation(
			'esc.createRevisionTagEscEnvironmentsVersionsTags',
		),
		deleteRevisionTagEscEnvironments: operation(
			'esc.deleteRevisionTagEscEnvironments',
		),
		readRevisionTagEscEnvironments: operation(
			'esc.readRevisionTagEscEnvironments',
		),
		updateRevisionTagEscEnvironments: operation(
			'esc.updateRevisionTagEscEnvironments',
		),
		checkEnvironmentEscEnvironmentsVersions: operation(
			'esc.checkEnvironmentEscEnvironmentsVersions',
		),
		retractEnvironmentRevisionEscEnvironments: operation(
			'esc.retractEnvironmentRevisionEscEnvironments',
		),
		listRevisionTagsEscEnvironmentsVersions2: operation(
			'esc.listRevisionTagsEscEnvironmentsVersions2',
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
		listAuditLogEventsHandlerV1: operation(
			'auditlogs.listAuditLogEventsHandlerV1',
		),
		listAuditLogEventTypes: operation('auditlogs.listAuditLogEventTypes'),
		getAuditLogsReaderKind: operation('auditlogs.getAuditLogsReaderKind'),
		listAuditLogEventsHandlerV2: operation(
			'auditlogs.listAuditLogEventsHandlerV2',
		),
	},
	auth: {
		getAuthPolicy: operation('auth.getAuthPolicy'),
		updateAuthPolicy: operation('auth.updateAuthPolicy'),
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
		createCoherenceWindowSubgroup: operation(
			'coherenceWindows.createCoherenceWindowSubgroup',
		),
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
		createOrgInviteLink: operation('invites.createOrgInviteLink'),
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
		deleteNeoUsageCap: operation('neo.deleteNeoUsageCap'),
		getNeoUsageCap: operation('neo.getNeoUsageCap'),
		updateNeoUsageCap: operation('neo.updateNeoUsageCap'),
	},
	notifications: {
		listNotificationDestinations: operation(
			'notifications.listNotificationDestinations',
		),
	},
	oidc: {
		listOrgsOidcIssuers: operation('oidc.listOrgsOidcIssuers'),
		registerOidcIssuer: operation('oidc.registerOidcIssuer'),
		deleteOidcIssuer: operation('oidc.deleteOidcIssuer'),
		getOidcIssuer: operation('oidc.getOidcIssuer'),
		updateOidcIssuer: operation('oidc.updateOidcIssuer'),
		regenerateThumbprints: operation('oidc.regenerateThumbprints'),
	},
	policy: {
		listPolicyExceptions: operation('policy.listPolicyExceptions'),
		createPolicyException: operation('policy.createPolicyException'),
		removePolicyException: operation('policy.removePolicyException'),
		getPolicyException: operation('policy.getPolicyException'),
		listPolicyFindings: operation('policy.listPolicyFindings'),
		getPolicyFindingsCompliance: operation(
			'policy.getPolicyFindingsCompliance',
		),
		getPolicyFindingsFilters: operation('policy.getPolicyFindingsFilters'),
		getPolicyFindingsMetadata: operation('policy.getPolicyFindingsMetadata'),
		listPolicyFindingsPolicies: operation('policy.listPolicyFindingsPolicies'),
		getPolicyFinding: operation('policy.getPolicyFinding'),
		updatePolicyFinding: operation('policy.updatePolicyFinding'),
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
		createRole: operation('roles.createRole'),
		listAvailableScopes: operation('roles.listAvailableScopes'),
		deleteRole: operation('roles.deleteRole'),
		updateRole: operation('roles.updateRole'),
		updateOrganizationDefaultRole: operation(
			'roles.updateOrganizationDefaultRole',
		),
	},
	saml: {
		getSAMLOrganization: operation('saml.getSAMLOrganization'),
		updateSAMLOrganization: operation('saml.updateSAMLOrganization'),
		listSAMLOrganizationAdmins: operation('saml.listSAMLOrganizationAdmins'),
		updateSAMLOrganizationAdmins: operation(
			'saml.updateSAMLOrganizationAdmins',
		),
	},
	search: {
		getResourceColumnFilterSet: operation('search.getResourceColumnFilterSet'),
		getResourceDashboardAggregations: operation(
			'search.getResourceDashboardAggregations',
		),
		getNaturalLanguageQuery: operation('search.getNaturalLanguageQuery'),
		getOrgResourceSearchV2Query: operation(
			'search.getOrgResourceSearchV2Query',
		),
	},
	servicePrincipals: {
		createServicePrincipal: operation(
			'servicePrincipals.createServicePrincipal',
		),
		listServicePrincipalRoles: operation(
			'servicePrincipals.listServicePrincipalRoles',
		),
		updateServicePrincipalRoles: operation(
			'servicePrincipals.updateServicePrincipalRoles',
		),
	},
	services: {
		createService: operation('services.createService'),
		deleteService: operation('services.deleteService'),
		updateService: operation('services.updateService'),
		addServiceItemsV2: operation('services.addServiceItemsV2'),
		removeServiceItemV2: operation('services.removeServiceItemV2'),
	},
	teams: {
		createGitHubTeam: operation('teams.createGitHubTeam'),
		createPulumiTeam: operation('teams.createPulumiTeam'),
		deleteTeam: operation('teams.deleteTeam'),
		updateTeam: operation('teams.updateTeam'),
		enableTeamRoles: operation('teams.enableTeamRoles'),
		deleteTeamRole: operation('teams.deleteTeamRole'),
		updateTeamRoles: operation('teams.updateTeamRoles'),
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
	projects: {
		batchDecryptProjectValue: operation('projects.batchDecryptProjectValue'),
	},
	user: {
		listGitHubOrganizationTeams: operation('user.listGitHubOrganizationTeams'),
		getDefaultOrganization: operation('user.getDefaultOrganization'),
		updateDefaultOrganization: operation('user.updateDefaultOrganization'),
		deletePendingEmailChange: operation('user.deletePendingEmailChange'),
		getLatestPendingEmailChange: operation('user.getLatestPendingEmailChange'),
		listUserOrgInvites: operation('user.listUserOrgInvites'),
		deleteIdentityProvider: operation('user.deleteIdentityProvider'),
		listIdentityProviderOrganizations: operation(
			'user.listIdentityProviderOrganizations',
		),
		syncWithIdentityProvider: operation('user.syncWithIdentityProvider'),
		getUserHasVerifiedEmail: operation('user.getUserHasVerifiedEmail'),
	},
	v2: {
		listAgentAutomationsV2: operation('v2.listAgentAutomationsV2'),
		createAgentAutomationV2: operation('v2.createAgentAutomationV2'),
		deleteAgentAutomationV2: operation('v2.deleteAgentAutomationV2'),
		getAgentAutomationV2: operation('v2.getAgentAutomationV2'),
		updateAgentAutomationV2: operation('v2.updateAgentAutomationV2'),
		updateAgentAutomationV2Paused: operation(
			'v2.updateAgentAutomationV2Paused',
		),
		runAgentAutomationV2Once: operation('v2.runAgentAutomationV2Once'),
		listAgentAutomationV2Tasks: operation('v2.listAgentAutomationV2Tasks'),
		rotateAgentAutomationV2TriggerSecret: operation(
			'v2.rotateAgentAutomationV2TriggerSecret',
		),
	},
};
