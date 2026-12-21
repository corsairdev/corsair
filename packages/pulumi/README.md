# @corsair-dev/pulumi

Inspect Pulumi Cloud stacks, deployment history, teams and policies. Start a deployment using saved settings and handle signed stack notifications.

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

Use `stacks.list` to find the organization, project and stack names. Send continuationToken from the previous response to get another page. A deployment uses the saved settings and can incur charges or destroy infrastructure. Check deployment history before retrying. Configure a [Pulumi webhook](https://www.pulumi.com/docs/deployments/concepts/webhooks/) with a separate shared secret for each receiver. Save it as `webhook_signature`, or set `webhookSecret` for local development. Corsair verifies the SHA-256 HMAC over the original body and returns status metadata only. Deduplicate deliveries before taking action.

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
