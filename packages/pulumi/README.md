# @corsair-dev/pulumi

Manage Pulumi Cloud stacks, deployments, organization membership, policies, teams and registry packages. Receive signed infrastructure events.

Install with `pnpm add corsair @corsair-dev/pulumi zod`.

In Pulumi Cloud, open Settings, Access Tokens and create a personal token. Set it as the API key.

```ts
import { createCorsair } from 'corsair/core';
import { pulumi } from '@corsair-dev/pulumi';

const app = createCorsair({
  plugins: [pulumi({
    key: process.env.PULUMI_API_KEY,
  })],
});
const result = await app.pulumi.api.account.current({});
```

Use `stacks.list` to find the organization, project and stack names. Send continuationToken from the previous response to get another page. A deployment uses the saved settings and can incur charges or destroy infrastructure. Check deployment history before retrying. Configure a [Pulumi webhook](https://www.pulumi.com/docs/deployments/concepts/webhooks/) with a separate shared secret for each receiver. Save it as `webhook_signature`, or set `webhookSecret` for local development. Corsair verifies the SHA-256 HMAC over the original body and returns status metadata only. Deduplicate deliveries before taking action. The optional delivery ID comes from the unsigned Pulumi-Webhook-ID header. Use the signed resource ID where present to correlate updates.

[API reference](https://www.pulumi.com/docs/pulumi-cloud/cloud-rest-api/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Read the authenticated Pulumi profile. |
| `stacks.list` | read | List accessible stacks. |
| `changes.listChangeRequests` | read | List change requests. |
| `changes.get` | read | Read change request. |
| `organizations.getOrganization` | read | Get organization. |
| `organizations.listOrgAgentPool` | read | List org agent pool. |
| `organizations.getAgentPool` | read | Get agent pool. |
| `organizations.listAgentPoolStacks` | read | List agent pool stacks. |
| `organizations.listOrgDeployments` | read | List org deployments. |
| `organizations.orgDeploymentsMetadata` | read | Org deployments metadata. |
| `organizations.getUsageSummaryDeployCompute` | read | Get usage summary deploy compute. |
| `organizations.getDeployUsageReport` | read | Get deploy usage report. |
| `organizations.getUsageSummaryDiscoveredResourceHours` | read | Get usage summary discovered resource hours. |
| `organizations.listOrgInvites` | read | List org invites. |
| `organizations.getOrgInvite` | read | Get org invite. |
| `organizations.listOrganizationMembers` | read | List organization members. |
| `organizations.getOrganizationMemberTeams` | read | Get organization member teams. |
| `organizations.getPackageUsedByStacks` | read | Get package used by stacks. |
| `organizations.listPolicyGroups` | read | List policy groups. |
| `organizations.getPolicyGroupMetadata` | read | Get policy group metadata. |
| `organizations.getPolicyGroup` | read | Get policy group. |
| `organizations.listPolicyGroupAccounts` | read | List policy group accounts. |
| `organizations.listPolicyGroupStacks` | read | List policy group stacks. |
| `organizations.listPolicyPacksOrgs` | read | List policy packs. |
| `organizations.getPolicyPack` | read | Get policy pack. |
| `organizations.getUsageSummaryResourceHours` | read | Get usage summary resource hours. |
| `organizations.listRolesByOrgIDAndUXPurpose` | read | List roles by org idand uxpurpose. |
| `organizations.getRole` | read | Get role. |
| `organizations.listTeamsWithRole` | read | List teams with role. |
| `organizations.listUsersWithRole` | read | List users with role. |
| `organizations.listServices` | read | List services. |
| `organizations.getService` | read | Get service. |
| `organizations.listTeams` | read | List teams. |
| `organizations.getTeam` | read | Get team. |
| `organizations.listTeamRoles` | read | List team roles. |
| `organizations.getOrgTemplates` | read | Get org templates. |
| `organizations.getOrgTemplateCollections` | read | Get org template collections. |
| `registry.listPackages` | read | List packages. |
| `registry.listTemplates` | read | List templates. |
| `registry.listTerraformModules` | read | List terraform modules. |
| `stacks.getStack` | read | Get stack. |
| `stacks.getStackActivity` | read | Get stack activity. |
| `stacks.listStackDeploymentsHandlerV2` | read | List stack deployments. |
| `stacks.stackDeploymentsMetadata` | read | Stack deployments metadata. |
| `stacks.listScheduledDeployment` | read | List scheduled deployment. |
| `stacks.readScheduledDeployment` | read | Read scheduled deployment. |
| `stacks.listScheduledDeploymentHistory` | read | List scheduled deployment history. |
| `stacks.getDeploymentVersion` | read | Get deployment. |
| `stacks.getDeployment` | read | Get deployment. |
| `stacks.getDeploymentUpdates` | read | Get deployment updates. |
| `stacks.getUpdateStatusForDestroy` | read | Get update status for destroy. |
| `stacks.listDownstreamStackReferences` | read | List downstream stack references. |
| `stacks.listDriftRuns` | read | List drift runs. |
| `stacks.getDriftRun` | read | Get drift run. |
| `stacks.getStackDriftStatus` | read | Get stack drift status. |
| `stacks.getStackMetadata` | read | Get stack metadata. |
| `stacks.getStackPolicyGroups` | read | Get stack policy groups. |
| `stacks.getStackPolicyPacks` | read | Get stack policy packs. |
| `stacks.getUpdateStatusForPreview` | read | Get update status for preview. |
| `stacks.getStackPreview` | read | Get stack preview. |
| `stacks.getStackPreviewSummary` | read | Get stack preview summary. |
| `stacks.getUpdateStatusForRefresh` | read | Get update status for refresh. |
| `stacks.getStackResourceCount` | read | Get stack resource count. |
| `stacks.getLatestStackResources` | read | Get latest stack resources. |
| `stacks.getLatestStackResource` | read | Get latest stack resource. |
| `stacks.getStackResources` | read | Get stack resources. |
| `stacks.getStackResource` | read | Get stack resource. |
| `stacks.listStackTeams` | read | List stack teams. |
| `stacks.getUpdateStatusForUpdate` | read | Get update status for update. |
| `stacks.getLatestStackUpdate` | read | Get latest stack update. |
| `stacks.getLatestStackPreviews` | read | Get latest stack previews. |
| `stacks.getLatestUpdateTimeline` | read | Get latest update timeline. |
| `stacks.getStackUpdate` | read | Get stack update. |
| `stacks.getStackPreviews` | read | Get stack previews. |
| `stacks.getStackUpdateSummary` | read | Get stack update summary. |
| `stacks.getUpdateTimeline` | read | Get update timeline. |
| `stacks.listUpstreamStackReferences` | read | List upstream stack references. |
| `deployments.create` | destructive | Run a deployment with the stack’s saved settings. |
| `capabilities.capabilities` | read | Capabilities for capabilities. |
| `changeGates.listGates` | read | List gates for change gates. |
| `changeGates.createGate` | destructive | Create gate for change gates. |
| `changeGates.deleteGate` | destructive | Delete gate for change gates. |
| `changeGates.readGate` | read | Read gate for change gates. |
| `changeGates.updateGate` | destructive | Update gate for change gates. |
| `changeRequests.update` | destructive | Update for change requests. |
| `changeRequests.apply` | destructive | Apply for change requests. |
| `changeRequests.unapprove` | destructive | Unapprove for change requests. |
| `changeRequests.approve` | destructive | Approve for change requests. |
| `changeRequests.close` | destructive | Close for change requests. |
| `changeRequests.addComment` | write | Add comment for change requests. |
| `changeRequests.submit` | destructive | Submit for change requests. |
| `deployments.getDeploymentsStatus` | read | Get deployments status for deployments. |
| `esc.aWSSetup` | destructive | A wssetup for esc. |
| `esc.aWSSSOListAccounts` | read | A wsssolist accounts for esc. |
| `esc.aWSSSOInitiate` | destructive | A wsssoinitiate for esc. |
| `esc.aWSSSOSetup` | destructive | A wsssosetup for esc. |
| `esc.azureListAccounts` | read | Azure list accounts for esc. |
| `esc.azureSetup` | destructive | Azure setup for esc. |
| `esc.completeOAuth` | destructive | Complete oauth for esc. |
| `esc.gCPListAccounts` | read | G cplist accounts for esc. |
| `esc.gCPSetup` | destructive | G cpsetup for esc. |
| `esc.initiateOAuth` | destructive | Initiate oauth for esc. |
| `esc.getContextSchema` | read | Get context schema for esc. |
| `esc.listEnvironmentsEsc` | read | List environments esc for esc. |
| `esc.listOrgEnvironmentsEsc` | read | List org environments esc for esc. |
| `esc.createEnvironmentEscEnvironments` | destructive | Create environment esc environments for esc. |
| `esc.restoreEnvironment` | destructive | Restore environment for esc. |
| `esc.listAllEnvironmentTagsEsc` | read | List all environment tags esc for esc. |
| `esc.deleteEnvironmentEscEnvironments` | destructive | Delete environment esc environments for esc. |
| `esc.checkEnvironmentEscEnvironments` | destructive | Check environment esc environments for esc. |
| `esc.cloneEnvironment` | destructive | Clone environment for esc. |
| `esc.createEnvironmentDraft` | destructive | Create environment draft for esc. |
| `esc.updateEnvironmentDraft` | destructive | Update environment draft for esc. |
| `esc.createWebhookEscEnvironments` | destructive | Create webhook esc environments for esc. |
| `esc.deleteWebhookEscEnvironments` | destructive | Delete webhook esc environments for esc. |
| `esc.updateWebhookEscEnvironments` | destructive | Update webhook esc environments for esc. |
| `esc.redeliverWebhookEventEscEnvironments` | destructive | Redeliver webhook event esc environments for esc. |
| `esc.pingWebhookEscEnvironments` | destructive | Ping webhook esc environments for esc. |
| `esc.getEnvironmentMetadataEscEnvironments` | read | Get environment metadata esc environments for esc. |
| `esc.reassignEnvironmentOwnership` | destructive | Reassign environment ownership for esc. |
| `esc.createEnvironmentSchedule` | destructive | Create environment schedule for esc. |
| `esc.deleteEnvironmentSchedule` | destructive | Delete environment schedule for esc. |
| `esc.updateEnvironmentSchedule` | destructive | Update environment schedule for esc. |
| `esc.listEnvironmentScheduleHistory` | read | List environment schedule history for esc. |
| `esc.pauseEnvironmentSchedule` | destructive | Pause environment schedule for esc. |
| `esc.resumeEnvironmentSchedule` | destructive | Resume environment schedule for esc. |
| `esc.listEnvironmentTagsEscEnvironments` | read | List environment tags esc environments for esc. |
| `esc.createEnvironmentTagEscEnvironments` | destructive | Create environment tag esc environments for esc. |
| `esc.deleteEnvironmentTagEscEnvironments` | destructive | Delete environment tag esc environments for esc. |
| `esc.getEnvironmentTagEscEnvironments` | read | Get environment tag esc environments for esc. |
| `esc.updateEnvironmentTagEscEnvironments` | destructive | Update environment tag esc environments for esc. |
| `esc.listRevisionTagsEscEnvironmentsVersions` | read | List revision tags esc environments versions for esc. |
| `esc.createRevisionTagEscEnvironmentsVersionsTags` | destructive | Create revision tag esc environments versions tags for esc. |
| `esc.deleteRevisionTagEscEnvironments` | destructive | Delete revision tag esc environments for esc. |
| `esc.readRevisionTagEscEnvironments` | read | Read revision tag esc environments for esc. |
| `esc.updateRevisionTagEscEnvironments` | destructive | Update revision tag esc environments for esc. |
| `esc.checkEnvironmentEscEnvironmentsVersions` | destructive | Check environment esc environments versions for esc. |
| `esc.retractEnvironmentRevisionEscEnvironments` | destructive | Retract environment revision esc environments for esc. |
| `esc.listRevisionTagsEscEnvironmentsVersions2` | read | List revision tags esc environments versions2 for esc. |
| `esc.listProvidersEsc` | read | List providers esc for esc. |
| `esc.getProviderSchemaEsc` | read | Get provider schema esc for esc. |
| `esc.listRotators` | read | List rotators for esc. |
| `esc.getRotatorSchema` | read | Get rotator schema for esc. |
| `insights.getGraphQuerySchema` | read | Get graph query schema for insights. |
| `insights.graphQuery` | destructive | Graph query for insights. |
| `orgs.updateOrganizationSettings` | destructive | Update organization settings for orgs. |
| `agentPools.createOrgAgentPool` | destructive | Create org agent pool for agent pools. |
| `agentPools.deleteOrgAgentPool` | destructive | Delete org agent pool for agent pools. |
| `agentPools.patchOrgAgentPool` | destructive | Patch org agent pool for agent pools. |
| `assignments.listEntityAssignments` | destructive | List entity assignments for assignments. |
| `assignments.updateEntityAssignment` | destructive | Update entity assignment for assignments. |
| `auditlogs.listAuditLogEventsHandlerV1` | read | List audit log events handler v1 for auditlogs. |
| `auditlogs.listAuditLogEventTypes` | read | List audit log event types for auditlogs. |
| `auditlogs.getAuditLogsReaderKind` | read | Get audit logs reader kind for auditlogs. |
| `auditlogs.listAuditLogEventsHandlerV2` | read | List audit log events handler v2 for auditlogs. |
| `auth.getAuthPolicy` | read | Get auth policy for auth. |
| `auth.updateAuthPolicy` | destructive | Update auth policy for auth. |
| `billing.startOrganizationTrial` | destructive | Start organization trial for billing. |
| `bulkTransfer.transferAllStacks` | destructive | Transfer all stacks for bulk transfer. |
| `cmk.listOrganizationKeys` | read | List organization keys for cmk. |
| `cmk.createOrganizationKey` | destructive | Create organization key for cmk. |
| `cmk.disableAllOrganizationKeys` | destructive | Disable all organization keys for cmk. |
| `cmk.listOrganizationKeyMigrations` | read | List organization key migrations for cmk. |
| `cmk.retryOrganizationKeyMigrations` | destructive | Retry organization key migrations for cmk. |
| `cmk.setDefaultOrganizationKey` | destructive | Set default organization key for cmk. |
| `cmk.disableOrganizationKey` | destructive | Disable organization key for cmk. |
| `coherenceWindows.createCoherenceWindowSubgroup` | destructive | Create coherence window subgroup for coherence windows. |
| `coherenceWindows.closeCoherenceWindowSubgroup` | destructive | Close coherence window subgroup for coherence windows. |
| `deployments.pauseOrgDeployments` | destructive | Pause org deployments for deployments. |
| `deployments.resumeOrgDeployments` | destructive | Resume org deployments for deployments. |
| `hooks.listOrganizationWebhooks` | read | List organization webhooks for hooks. |
| `hooks.createOrganizationWebhook` | destructive | Create organization webhook for hooks. |
| `hooks.deleteOrganizationWebhook` | destructive | Delete organization webhook for hooks. |
| `hooks.getOrganizationWebhook` | read | Get organization webhook for hooks. |
| `hooks.updateOrganizationWebhook` | destructive | Update organization webhook for hooks. |
| `hooks.getOrganizationWebhookDeliveries` | read | Get organization webhook deliveries for hooks. |
| `hooks.redeliverOrganizationWebhookEvent` | destructive | Redeliver organization webhook event for hooks. |
| `hooks.pingOrganizationWebhook` | destructive | Ping organization webhook for hooks. |
| `insightsScans.getUsageSummaryInsightsScans` | read | Get usage summary insights scans for insights scans. |
| `invites.batchCreateOrgInviteEmail` | destructive | Batch create org invite email for invites. |
| `invites.createOrgInviteLink` | destructive | Create org invite link for invites. |
| `invites.cancelOrgInvite` | destructive | Cancel org invite for invites. |
| `invites.acceptOrgInvite` | destructive | Accept org invite for invites. |
| `invites.resendOrgInvite` | destructive | Resend org invite for invites. |
| `members.deleteOrganizationMember` | destructive | Delete organization member for members. |
| `members.updateOrganizationMember` | destructive | Update organization member for members. |
| `members.addOrganizationMember` | destructive | Add organization member for members. |
| `members.setSoleOrganizationAdmin` | destructive | Set sole organization admin for members. |
| `metadata.getOrganizationMetadata` | read | Get organization metadata for metadata. |
| `neo.getOrgNeoTokenBudget` | read | Get org neo token budget for neo. |
| `neo.deleteNeoUsageCap` | destructive | Delete neo usage cap for neo. |
| `neo.getNeoUsageCap` | read | Get neo usage cap for neo. |
| `neo.updateNeoUsageCap` | destructive | Update neo usage cap for neo. |
| `notifications.listNotificationDestinations` | read | List notification destinations for notifications. |
| `oidc.listOrgsOidcIssuers` | read | List orgs oidc issuers for oidc. |
| `oidc.registerOidcIssuer` | destructive | Register oidc issuer for oidc. |
| `oidc.deleteOidcIssuer` | destructive | Delete oidc issuer for oidc. |
| `oidc.getOidcIssuer` | read | Get oidc issuer for oidc. |
| `oidc.updateOidcIssuer` | destructive | Update oidc issuer for oidc. |
| `oidc.regenerateThumbprints` | destructive | Regenerate thumbprints for oidc. |
| `policy.listPolicyExceptions` | read | List policy exceptions for policy. |
| `policy.createPolicyException` | destructive | Create policy exception for policy. |
| `policy.removePolicyException` | destructive | Remove policy exception for policy. |
| `policy.getPolicyException` | read | Get policy exception for policy. |
| `policy.listPolicyFindings` | destructive | List policy findings for policy. |
| `policy.getPolicyFindingsCompliance` | destructive | Get policy findings compliance for policy. |
| `policy.getPolicyFindingsFilters` | destructive | Get policy findings filters for policy. |
| `policy.getPolicyFindingsMetadata` | read | Get policy findings metadata for policy. |
| `policy.listPolicyFindingsPolicies` | destructive | List policy findings policies for policy. |
| `policy.getPolicyFinding` | read | Get policy finding for policy. |
| `policy.updatePolicyFinding` | destructive | Update policy finding for policy. |
| `policygroups.newPolicyGroup` | destructive | New policy group for policygroups. |
| `policygroups.previewAccountMatchRule` | destructive | Preview account match rule for policygroups. |
| `policygroups.previewStackMatchRule` | destructive | Preview stack match rule for policygroups. |
| `policygroups.deletePolicyGroup` | destructive | Delete policy group for policygroups. |
| `policygroups.updatePolicyGroup` | destructive | Update policy group for policygroups. |
| `policygroups.batchUpdatePolicyGroup` | destructive | Batch update policy group for policygroups. |
| `policypacks.createPolicyPack` | destructive | Create policy pack for policypacks. |
| `policypacks.deletePolicyPackOrgsPolicypacks` | destructive | Delete policy pack orgs policypacks for policypacks. |
| `policypacks.deletePolicyPackVersion` | destructive | Delete policy pack version for policypacks. |
| `policypacks.completePolicyPack` | destructive | Complete policy pack for policypacks. |
| `policypacks.getPolicyPackConfigSchema` | read | Get policy pack config schema for policypacks. |
| `registry.getOrgRegistryPolicyPack` | read | Get org registry policy pack for registry. |
| `restoreStack.listDeletedStacks` | read | List deleted stacks for restore stack. |
| `restoreStack.restoreDeletedStack` | destructive | Restore deleted stack for restore stack. |
| `roles.createRole` | destructive | Create role for roles. |
| `roles.listAvailableScopes` | read | List available scopes for roles. |
| `roles.deleteRole` | destructive | Delete role for roles. |
| `roles.updateRole` | destructive | Update role for roles. |
| `roles.updateOrganizationDefaultRole` | destructive | Update organization default role for roles. |
| `saml.getSAMLOrganization` | read | Get samlorganization for saml. |
| `saml.updateSAMLOrganization` | destructive | Update samlorganization for saml. |
| `saml.listSAMLOrganizationAdmins` | read | List samlorganization admins for saml. |
| `saml.updateSAMLOrganizationAdmins` | destructive | Update samlorganization admins for saml. |
| `search.getResourceColumnFilterSet` | read | Get resource column filter set for search. |
| `search.getResourceDashboardAggregations` | read | Get resource dashboard aggregations for search. |
| `search.getNaturalLanguageQuery` | read | Get natural language query for search. |
| `search.getOrgResourceSearchV2Query` | read | Get org resource search v2query for search. |
| `servicePrincipals.createServicePrincipal` | destructive | Create service principal for service principals. |
| `servicePrincipals.listServicePrincipalRoles` | read | List service principal roles for service principals. |
| `servicePrincipals.updateServicePrincipalRoles` | destructive | Update service principal roles for service principals. |
| `services.createService` | destructive | Create service for services. |
| `services.deleteService` | destructive | Delete service for services. |
| `services.updateService` | destructive | Update service for services. |
| `services.addServiceItemsV2` | destructive | Add service items v2 for services. |
| `services.removeServiceItemV2` | destructive | Remove service item v2 for services. |
| `teams.createGitHubTeam` | destructive | Create git hub team for teams. |
| `teams.createPulumiTeam` | destructive | Create pulumi team for teams. |
| `teams.deleteTeam` | destructive | Delete team for teams. |
| `teams.updateTeam` | destructive | Update team for teams. |
| `teams.enableTeamRoles` | destructive | Enable team roles for teams. |
| `teams.deleteTeamRole` | destructive | Delete team role for teams. |
| `teams.updateTeamRoles` | destructive | Update team roles for teams. |
| `template.getProjectTemplate` | read | Get project template for template. |
| `template.getOrgTemplateDownload` | read | Get org template download for template. |
| `template.getOrgTemplateReadme` | read | Get org template readme for template. |
| `templates.createOrgTemplateCollection` | destructive | Create org template collection for templates. |
| `templates.deleteOrgTemplateCollection` | destructive | Delete org template collection for templates. |
| `templates.updateOrgTemplateCollection` | destructive | Update org template collection for templates. |
| `projects.batchDecryptProjectValue` | destructive | Batch decrypt project value for projects. |
| `registry.postPublishPackageVersion` | destructive | Post publish package version for registry. |
| `registry.deletePublishPackageVersion` | destructive | Delete publish package version for registry. |
| `registry.getPackageVersion` | read | Get package version for registry. |
| `registry.postPublishPackageVersionComplete` | destructive | Post publish package version complete for registry. |
| `registry.getPackageDocs` | read | Get package docs for registry. |
| `registry.getPackageExamples` | read | Get package examples for registry. |
| `registry.getPackageInstallation` | read | Get package installation for registry. |
| `registry.getPackageNav` | read | Get package nav for registry. |
| `registry.getPackageReadme` | read | Get package readme for registry. |
| `registry.listPolicyPacksPost` | destructive | List policy packs post for registry. |
| `registry.listPolicyPackVersionsForRegistry` | read | List policy pack versions for registry for registry. |
| `registry.getPolicyPackVersionForRegistry` | read | Get policy pack version for registry for registry. |
| `registry.listTemplateVersions` | read | List template versions for registry. |
| `registry.postPublishTemplateVersion` | destructive | Post publish template version for registry. |
| `registry.deleteTemplateVersion` | destructive | Delete template version for registry. |
| `registry.getTemplateVersion` | read | Get template version for registry. |
| `registry.postPublishTemplateVersionComplete` | destructive | Post publish template version complete for registry. |
| `registry.getTemplateReadme` | read | Get template readme for registry. |
| `registry.listTerraformModuleVersions` | read | List terraform module versions for registry. |
| `registry.deleteTerraformModuleVersion` | destructive | Delete terraform module version for registry. |
| `registry.getTerraformModuleVersion` | read | Get terraform module version for registry. |
| `stacks.createStack` | destructive | Create stack for stacks. |
| `stacks.deleteStack` | destructive | Delete stack for stacks. |
| `stacks.getStacksAnnotation` | read | Get stacks annotation for stacks. |
| `stacks.upsertStacksAnnotations` | destructive | Upsert stacks annotations for stacks. |
| `stacks.batchDecryptValue` | destructive | Batch decrypt value for stacks. |
| `stacks.batchEncryptValue` | destructive | Batch encrypt value for stacks. |
| `stacks.beginUpdate` | destructive | Begin update for stacks. |
| `stacks.deleteStackPermission` | destructive | Delete stack permission for stacks. |
| `stacks.clearProjectCache` | destructive | Clear project cache for stacks. |
| `stacks.createScheduledDriftDeployment` | destructive | Create scheduled drift deployment for stacks. |
| `stacks.updateScheduledDriftDeployment` | destructive | Update scheduled drift deployment for stacks. |
| `stacks.pauseStackDeployments` | destructive | Pause stack deployments for stacks. |
| `stacks.resumeStackDeployments` | destructive | Resume stack deployments for stacks. |
| `stacks.createScheduledDeployment` | destructive | Create scheduled deployment for stacks. |
| `stacks.deleteScheduledDeployment` | destructive | Delete scheduled deployment for stacks. |
| `stacks.updateScheduledDeployment` | destructive | Update scheduled deployment for stacks. |
| `stacks.pauseScheduledDeployment` | destructive | Pause scheduled deployment for stacks. |
| `stacks.resumeScheduledDeployment` | destructive | Resume scheduled deployment for stacks. |
| `stacks.createScheduledTTLDeployment` | destructive | Create scheduled ttldeployment for stacks. |
| `stacks.updateScheduledTTLDeployment` | destructive | Update scheduled ttldeployment for stacks. |
| `stacks.cancelDeployment` | destructive | Cancel deployment for stacks. |
| `stacks.createUpdateForDestroy` | destructive | Create update for destroy for stacks. |
| `stacks.startUpdateForDestroy` | destructive | Start update for destroy for stacks. |
| `stacks.cancelUpdateDestroy` | destructive | Cancel update destroy for stacks. |
| `stacks.completeUpdateDestroy` | destructive | Complete update destroy for stacks. |
| `stacks.createJournalEntriesDestroy` | destructive | Create journal entries destroy for stacks. |
| `stacks.appendUpdateLogEntryDestroy` | destructive | Append update log entry destroy for stacks. |
| `stacks.listStackWebhooks` | read | List stack webhooks for stacks. |
| `stacks.createStackWebhook` | destructive | Create stack webhook for stacks. |
| `stacks.deleteStackWebhook` | destructive | Delete stack webhook for stacks. |
| `stacks.getStackWebhook` | read | Get stack webhook for stacks. |
| `stacks.updateStackWebhook` | destructive | Update stack webhook for stacks. |
| `stacks.getStackWebhookDeliveries` | read | Get stack webhook deliveries for stacks. |
| `stacks.redeliverStackWebhookEvent` | destructive | Redeliver stack webhook event for stacks. |
| `stacks.pingStackWebhook` | destructive | Ping stack webhook for stacks. |
| `stacks.reassignStackOwnership` | destructive | Reassign stack ownership for stacks. |
| `stacks.createUpdateForPreview` | destructive | Create update for preview for stacks. |
| `stacks.startUpdateForPreview` | destructive | Start update for preview for stacks. |
| `stacks.cancelUpdatePreview` | destructive | Cancel update preview for stacks. |
| `stacks.completeUpdatePreview` | destructive | Complete update preview for stacks. |
| `stacks.createJournalEntriesPreview` | destructive | Create journal entries preview for stacks. |
| `stacks.appendUpdateLogEntryPreview` | destructive | Append update log entry preview for stacks. |
| `stacks.createUpdateForRefresh` | destructive | Create update for refresh for stacks. |
| `stacks.startUpdateForRefresh` | destructive | Start update for refresh for stacks. |
| `stacks.cancelUpdateRefresh` | destructive | Cancel update refresh for stacks. |
| `stacks.completeUpdateRefresh` | destructive | Complete update refresh for stacks. |
| `stacks.createJournalEntriesRefresh` | destructive | Create journal entries refresh for stacks. |
| `stacks.appendUpdateLogEntryRefresh` | destructive | Append update log entry refresh for stacks. |
| `stacks.renameStack` | destructive | Rename stack for stacks. |
| `stacks.updateStackTags` | destructive | Update stack tags for stacks. |
| `stacks.addStackTag` | destructive | Add stack tag for stacks. |
| `stacks.deleteStackTag` | destructive | Delete stack tag for stacks. |
| `stacks.updateStackTag` | destructive | Update stack tag for stacks. |
| `stacks.transferStack` | destructive | Transfer stack for stacks. |
| `stacks.createUpdateForUpdate` | destructive | Create update for update for stacks. |
| `stacks.startUpdateForUpdate` | destructive | Start update for update for stacks. |
| `stacks.cancelUpdateUpdate` | destructive | Cancel update update for stacks. |
| `stacks.completeUpdateUpdate` | destructive | Complete update update for stacks. |
| `stacks.createJournalEntriesUpdate` | destructive | Create journal entries update for stacks. |
| `stacks.appendUpdateLogEntryUpdate` | destructive | Append update log entry update for stacks. |
| `stacks.getStackUpdates` | read | Get stack updates for stacks. |
| `stacks.getStackStarterWorkflow` | destructive | Get stack starter workflow for stacks. |
| `user.listGitHubOrganizationTeams` | read | List git hub organization teams for user. |
| `user.getDefaultOrganization` | read | Get default organization for user. |
| `user.updateDefaultOrganization` | destructive | Update default organization for user. |
| `user.deletePendingEmailChange` | destructive | Delete pending email change for user. |
| `user.getLatestPendingEmailChange` | read | Get latest pending email change for user. |
| `user.listUserOrgInvites` | read | List user org invites for user. |
| `user.deleteIdentityProvider` | destructive | Delete identity provider for user. |
| `user.listIdentityProviderOrganizations` | read | List identity provider organizations for user. |
| `user.syncWithIdentityProvider` | destructive | Sync with identity provider for user. |
| `user.getUserHasVerifiedEmail` | read | Get user has verified email for user. |
| `v2.listAgentAutomationsV2` | read | List agent automations v2 for v2. |
| `v2.createAgentAutomationV2` | destructive | Create agent automation v2 for v2. |
| `v2.deleteAgentAutomationV2` | destructive | Delete agent automation v2 for v2. |
| `v2.getAgentAutomationV2` | read | Get agent automation v2 for v2. |
| `v2.updateAgentAutomationV2` | destructive | Update agent automation v2 for v2. |
| `v2.updateAgentAutomationV2Paused` | destructive | Update agent automation v2paused for v2. |
| `v2.runAgentAutomationV2Once` | destructive | Run agent automation v2once for v2. |
| `v2.listAgentAutomationV2Tasks` | read | List agent automation v2tasks for v2. |
| `v2.rotateAgentAutomationV2TriggerSecret` | destructive | Rotate agent automation v2trigger secret for v2. |
