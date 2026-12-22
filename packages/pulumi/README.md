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

Use `stacks.list` to find the organization, project and stack names. Send continuationToken from the previous response to get another page. A deployment uses the saved settings and can incur charges or destroy infrastructure. Check deployment history before retrying. Run update-engine calls in the same process and tenant as begin or start. Update leases are kept in memory until expiry, eviction or completion. They are not returned or persisted. If a lease is unavailable, check the update in Pulumi before continuing. Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action. Publication starts take the files up front. The plugin uploads them to the signed storage destinations without forwarding the account token. Active engine leases renew in this process until completion, cancellation, eviction or 15 minutes without activity. File inputs accept public URLs or base64 content with an optional filename up to 256 MiB. The JSON response limit is 32 MiB. Configure a [Pulumi webhook](https://www.pulumi.com/docs/deployments/concepts/webhooks/) with a separate shared secret for each receiver. Save it as `webhook_signature`, or set `webhookSecret` for local development. Corsair verifies the SHA-256 HMAC over the original body and returns status metadata only. Deduplicate deliveries before taking action. The optional delivery ID comes from the unsigned Pulumi-Webhook-ID header. Use the signed resource ID where present to correlate updates.

[API reference](https://www.pulumi.com/docs/pulumi-cloud/cloud-rest-api/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.current` | read | Returns the authenticated user's profile information, including login name, display name, email, avatar URL, and organization memberships. |
| `stacks.list` | read | Lists all stacks accessible to the authenticated user. |
| `changes.listRequests` | read | Lists change requests for an organization with support for pagination and filtering by entity type and entity ID. |
| `changes.get` | read | Retrieves the details of a specific change request, including its current status, description, approvals, and the proposed infrastructure changes. |
| `organizations.get` | read | Returns detailed information about the specified organization, including its name, display name, avatar URL, enabled features, subscription tier, and access control settings. |
| `organizations.listOrgAgentPool` | read | Returns all agent pools configured for an organization. |
| `organizations.getAgentPool` | read | Returns the details of a specific agent pool, including its name, ID, creation timestamp, and configuration. |
| `organizations.listAgentPoolStacks` | read | Lists one page of the stacks whose deployment settings use an agent pool. |
| `organizations.listOrgDeployments` | read | Returns a paginated list of all Pulumi Deployments executions across an organization, filtered to only include deployments for stacks the requesting user has access to. |
| `organizations.orgDeploymentsMetadata` | read | Returns metadata about the organization's Pulumi Deployments state. |
| `organizations.getUsageSummaryDeployCompute` | read | Retrieves a summary of Pulumi Deployments compute usage (deployment minutes) for an organization. |
| `organizations.getDeployUsageReport` | read | Retrieves raw deployment usage records for self-hosted Pulumi Cloud customers to self-report deployment consumption. |
| `organizations.getUsageSummaryDiscoveredResourceHours` | read | GetUsageSummaryDiscoveredResourceHours handles request to fetch the summary. |
| `organizations.listOrgInvites` | read | Lists all pending invitations for an organization. |
| `organizations.getOrgInvite` | read | Validates the organization name and invite ID from the URL and, if they correspond to an active invitation, returns basic organization metadata. |
| `organizations.listMembers` | read | Lists the members of an organization. |
| `organizations.getMemberTeams` | read | Lists the teams a user belongs to within an organization. |
| `organizations.getPackageUsedByStacks` | read | Returns the stacks within an organization that use a specific Pulumi package, helping track package adoption and identify affected stacks when planning package upgrades or deprecations. |
| `organizations.listPolicyGroups` | read | Returns a list of all Policy Groups for the organization. |
| `organizations.getPolicyGroupMetadata` | read | Returns high-level policy protection metrics for an organization, including the number of stacks protected by policy enforcement, the total number of Policy Groups, and overall policy coverage statistics. |
| `organizations.getPolicyGroup` | read | Returns the details of a specific Policy Group, including the list of Policy Packs applied to it and their enforcement levels (advisory, mandatory, or disabled), as well as the stacks and cloud accounts added to the group. |
| `organizations.listPolicyGroupAccounts` | read | Lists one page of a policy group's member Insights accounts that the caller can access, with how each became a member. |
| `organizations.listPolicyGroupStacks` | read | Lists one page of a policy group's member stacks that the caller can access, with how each became a member. |
| `organizations.listPolicyPacksOrgs` | read | Returns a list of all complete Policy Packs for the organization. |
| `organizations.getPolicyPack` | read | Returns the metadata and list of individual policies for a specific version of a Policy Pack. |
| `organizations.getUsageSummaryResourceHours` | read | GetUsageSummaryResourceHours handles request to fetch the summary. |
| `organizations.listRoles` | read | List custom organization roles for the selected purpose. Use role, role_private or policy. |
| `organizations.getRole` | read | Returns the details of a specific custom role, including its name, description, and the set of permission scopes it grants. |
| `organizations.listTeamsWithRole` | read | List teams with role. |
| `organizations.listUsersWithRole` | read | List users with role. |
| `organizations.listServices` | read | Returns the services in an organization that the authenticated user has access to. |
| `organizations.getService` | read | Returns the details of a specific service, including its name, owner, description, members, and the stacks, environments, and other items it groups together. |
| `organizations.listTeams` | read | Retrieves all teams within an organization. |
| `organizations.getTeam` | read | Retrieves detailed information about a specific team within an organization. |
| `organizations.listTeamRoles` | read | Lists the roles assigned to a team. |
| `organizations.getOrgTemplates` | read | Returns a combined list of all templates available to the organization and the current user. |
| `organizations.getOrgTemplateCollections` | read | Returns all template collections (sources) configured for an organization. |
| `registry.listPackages` | read | Retrieves all registry packages accessible to the caller, with support for filtering, sorting, and pagination. |
| `registry.listTemplates` | read | Lists templates with optional filtering, search, and pagination. |
| `registry.listTerraformModules` | read | Browses Terraform modules hosted in the Pulumi Cloud registry. |
| `stacks.get` | read | Get stack. |
| `stacks.getActivity` | read | Returns the activity history for a stack, including updates, configuration changes, and other operations. |
| `stacks.listDeployments` | read | Returns a paginated list of Pulumi Deployments executions for a specific stack. |
| `stacks.getDeploymentMetadata` | read | Read deployment metadata for one stack. |
| `stacks.listScheduledDeployment` | read | Returns all scheduled deployment actions configured for a stack. |
| `stacks.readScheduledDeployment` | read | Retrieves the full configuration and metadata for a specific scheduled deployment action. |
| `stacks.listScheduledDeploymentHistory` | read | Returns the execution history for a specific scheduled deployment action. |
| `stacks.getDeploymentVersion` | read | Retrieves detailed information about a specific Pulumi Deployments execution by its version number within the stack. |
| `stacks.getDeployment` | read | Retrieves detailed information about a specific Pulumi Deployments execution by its deployment ID. |
| `stacks.getDeploymentUpdates` | read | Retrieves all stack updates (program updates) associated with a specific Pulumi Deployments execution. |
| `stacks.getUpdateStatusForDestroy` | read | Returns the current status and results of a destroy update, including whether it is still in progress, succeeded, or failed. |
| `stacks.listDownstreamStackReferences` | read | Returns all stacks that reference the specified stack as a dependency in their Pulumi programs (via StackReference). |
| `stacks.listDriftRuns` | read | Returns a paginated list of all drift detection runs for a stack. |
| `stacks.getDriftRun` | read | Returns a single drift detection run by its unique identifier. |
| `stacks.getDriftStatus` | read | Retrieves the current drift detection status and associated metadata for a stack. |
| `stacks.getMetadata` | read | Returns metadata about a stack including the requesting user's permission level and the stack's notification settings (such as whether to notify on update success or failure). |
| `stacks.getPolicyGroups` | read | Returns the list of policy groups that include the specified stack. |
| `stacks.getPolicyPacks` | read | Returns the policy packs currently enforced on the specified stack through its policy group memberships. |
| `stacks.getUpdateStatusForPreview` | read | Returns the current status and results of a preview update, including whether it is still in progress, succeeded, or failed. |
| `stacks.getPreview` | read | Returns details of a specific preview operation identified by its update ID. |
| `stacks.getPreviewSummary` | read | Returns a concise summary of a specific preview operation, including the update kind, result status, start and end times, and resource change counts. |
| `stacks.getUpdateStatusForRefresh` | read | Returns the current status and results of a refresh update, including whether it is still in progress, succeeded, or failed. |
| `stacks.getResourceCount` | read | Returns the total number of resources currently managed by the stack, based on the most recent update. |
| `stacks.getLatestStackResources` | read | Retrieves all resources currently managed by the stack from the most recent update. |
| `stacks.getLatestStackResource` | read | Returns detailed information about a specific resource identified by its URN from the most recent stack update. |
| `stacks.getResources` | read | Retrieves all resources as they existed at a specific historical stack update version. |
| `stacks.getResource` | read | Returns detailed information about a specific resource identified by its URN at a specific historical update version. |
| `stacks.listTeams` | read | Lists all teams within the organization that have been granted access to the specified stack. |
| `stacks.getUpdateStatusForUpdate` | read | Returns the current status and results of a standard (pulumi up) update, including whether it is still in progress, succeeded, or failed. |
| `stacks.getLatestStackUpdate` | read | Returns information about the most recent update to the stack, including the update kind (update, preview, refresh, destroy, import), start and end times, result status, resource changes summary, configuration, and environment details. |
| `stacks.getLatestStackPreviews` | read | Returns all preview operations associated with the latest stack update version. |
| `stacks.getLatestUpdateTimeline` | read | Returns the timeline of all relevant events culminating with the most recent stack update. |
| `stacks.getUpdate` | read | Returns detailed information about a specific stack update identified by its version number. |
| `stacks.getPreviews` | read | Returns all preview operations associated with a specific stack update version. |
| `stacks.getUpdateSummary` | read | Returns a concise summary of a specific stack update by version number, including the update kind, result status, start and end times, and resource change counts. |
| `stacks.getUpdateTimeline` | read | Returns the timeline of all relevant events culminating with a specific stack update version. |
| `stacks.listUpstreamStackReferences` | read | Returns all stacks that the specified stack references as dependencies in its Pulumi program (via StackReference). |
| `deployments.create` | destructive | Initiates a new Pulumi Deployments execution for a stack. |
| `capabilities.get` | read | Read the capabilities available to the current Pulumi account. |
| `changeGates.listGates` | read | Lists change gates for an entity within the organization. |
| `changeGates.createGate` | destructive | Creates a new change gate for an entity in the organization. |
| `changeGates.deleteGate` | destructive | Deletes a change gate, removing the approval requirement from the protected entity. |
| `changeGates.readGate` | read | Retrieves the configuration and status of a specific change gate, including its approval requirements and the entity it protects. |
| `changeGates.updateGate` | destructive | Updates the configuration of an existing change gate, such as modifying its approval requirements or protected entity. |
| `changeRequests.update` | write | Updates a change request's metadata. |
| `changeRequests.apply` | destructive | Applies an approved change request, triggering the execution of the proposed infrastructure changes. |
| `changeRequests.unapprove` | destructive | Withdraws a previously given approval for a change request. |
| `changeRequests.approve` | destructive | Records an approval for a change request from the authenticated user. |
| `changeRequests.close` | write | Closes a change request without applying it. |
| `changeRequests.addComment` | destructive | Adds a comment to a change request without approving or closing it. |
| `changeRequests.submit` | destructive | Submits a draft change request for approval. |
| `deployments.getStatus` | read | Returns the current execution status of a Pulumi Deployments run. |
| `esc.configureAws` | destructive | Sets up AWS infrastructure using provided static credentials. |
| `esc.configureAwsSsoListAccounts` | read | Lists AWS accounts accessible with the provided session. |
| `esc.configureAwsSso` | destructive | Sets up AWS infrastructure and ESC environments using AWS SSO. |
| `esc.azureListAccounts` | read | Lists Azure subscriptions accessible with the provided ARM session. |
| `esc.azureSetup` | destructive | Sets up Azure infrastructure and ESC environments using OAuth credentials. |
| `esc.configureGcpListAccounts` | read | Lists GCP projects accessible with the provided OAuth session. |
| `esc.configureGcp` | destructive | Sets up GCP infrastructure using OAuth credentials. |
| `esc.getContextSchema` | read | Get context schema for esc. |
| `esc.listEnvironmentsEsc` | read | Returns a paginated list of all Pulumi ESC environments accessible to the authenticated user across all organizations they belong to. |
| `esc.listOrgEnvironmentsEsc` | read | Returns a paginated list of all Pulumi ESC environments within a specific organization. |
| `esc.createEnvironment` | write | Creates a new Pulumi ESC (Environments, Secrets, and Configuration) environment within the specified organization. |
| `esc.restoreEnvironment` | destructive | Restores a previously deleted Pulumi ESC environment within an organization. |
| `esc.listAllEnvironmentTagsEsc` | read | Returns a map of all unique tag names and their distinct values across all Pulumi ESC environments in the organization. |
| `esc.deleteEnvironment` | destructive | Deletes a Pulumi ESC environment and all of its revision history, tags, and associated configuration. |
| `esc.checkEnvironment` | read | Checks a Pulumi ESC environment definition for errors without applying changes. |
| `esc.cloneEnvironment` | destructive | Creates a duplicate of a Pulumi ESC environment in a new project and/or under a new name. |
| `esc.createEnvironmentDraft` | write | Creates a new draft change request for a Pulumi ESC environment. |
| `esc.updateEnvironmentDraft` | write | Updates the YAML definition of an existing draft change request for a Pulumi ESC environment. |
| `esc.createWebhook` | destructive | Creates a new webhook for a Pulumi ESC environment. |
| `esc.deleteWebhook` | destructive | Deletes a webhook from a Pulumi ESC environment. |
| `esc.updateWebhook` | destructive | Updates the configuration of an existing webhook on a Pulumi ESC environment. |
| `esc.redeliverWebhookEvent` | destructive | Triggers the Pulumi Service to redeliver a specific event to a webhook on a Pulumi ESC environment. |
| `esc.pingWebhook` | destructive | Sends a test ping event to a webhook on a Pulumi ESC environment to verify that the webhook endpoint is reachable and functioning correctly. |
| `esc.getEnvironmentMetadata` | read | Returns metadata for a Pulumi ESC environment, including the calling user's effective permission level (read, open, write, admin), creation and modification timestamps, the environment's project, and other administrative information. |
| `esc.reassignEnvironmentOwnership` | destructive | Changes the ownership of the specified environment to the provided user. |
| `esc.createEnvironmentSchedule` | destructive | Creates a new scheduled action for a Pulumi ESC environment. |
| `esc.deleteEnvironmentSchedule` | destructive | Deletes a scheduled action from a Pulumi ESC environment. |
| `esc.updateEnvironmentSchedule` | destructive | Updates the configuration of a scheduled action for a Pulumi ESC environment. |
| `esc.listEnvironmentScheduleHistory` | read | Returns the execution history for a specific scheduled action on a Pulumi ESC environment. |
| `esc.pauseEnvironmentSchedule` | destructive | Pauses a scheduled action on a Pulumi ESC environment, preventing any future executions until the schedule is resumed. |
| `esc.resumeEnvironmentSchedule` | destructive | Resumes a previously paused scheduled action on a Pulumi ESC environment, re-enabling future executions. |
| `esc.listEnvironmentTags` | read | Returns a paginated list of user-defined tags for a Pulumi ESC environment. |
| `esc.createEnvironmentTag` | write | Adds a new user-defined tag to a Pulumi ESC environment. |
| `esc.deleteEnvironmentTag` | destructive | Removes a user-defined tag from a Pulumi ESC environment. |
| `esc.getEnvironmentTag` | read | Returns a single user-defined tag for a Pulumi ESC environment, identified by the tag name in the URL path. |
| `esc.updateEnvironmentTag` | write | Modifies the value of an existing user-defined tag on a Pulumi ESC environment. |
| `esc.listRevisionTagsRevision` | read | Returns a paginated list of revision tags for a Pulumi ESC environment. |
| `esc.createRevisionTagRevisionTags` | destructive | Creates a new revision tag for a Pulumi ESC environment. |
| `esc.deleteRevisionTag` | destructive | Deletes a named revision tag from a Pulumi ESC environment. |
| `esc.readRevisionTag` | read | Returns the details of a specific revision tag for a Pulumi ESC environment. |
| `esc.updateRevisionTag` | destructive | Updates an existing revision tag for a Pulumi ESC environment to point to a different revision number. |
| `esc.checkEnvironmentRevision` | read | Checks a Pulumi ESC environment definition for errors without applying changes. |
| `esc.retractEnvironmentRevision` | destructive | Retracts a specific revision of a Pulumi ESC environment, marking it as withdrawn. |
| `esc.listRevisionTagsRevisionByVersion` | read | Returns a paginated list of revision tags for a Pulumi ESC environment. |
| `esc.listProvidersEsc` | read | Returns a list of all available Pulumi ESC providers. |
| `esc.getProviderSchemaEsc` | read | Returns the JSON schema for a Pulumi ESC provider. |
| `esc.listRotators` | read | Returns a list of all available Pulumi ESC secret rotators. |
| `esc.getRotatorSchema` | read | Returns the JSON schema for a Pulumi ESC secret rotator. |
| `insights.getGraphQuerySchema` | read | Returns the graph query schema as JSON. |
| `insights.graphQuery` | read | Executes a graph selection query over the organization's resource graph, returning the matching subgraph or flat aggregation buckets. |
| `orgs.updateOrganizationSettings` | destructive | Updates an organization's settings, such as the default stack permission level for new members, whether members can create teams, and other organization-wide configuration options. |
| `agentPools.createOrgAgentPool` | destructive | Creates a new agent pool for an organization. |
| `agentPools.deleteOrgAgentPool` | destructive | Deletes an agent pool from an organization. |
| `agentPools.patchOrgAgentPool` | destructive | Updates an existing agent pool's configuration for an organization. |
| `assignments.listEntityAssignments` | read | Lists every principal (users and teams) granted a permission set on an entity, and the permission sets available for assignment on its type. |
| `assignments.updateEntityAssignment` | destructive | Grants, changes or revokes a user's direct assignment on an entity. |
| `auditlogs.listAuditLogEvents` | read | Lists audit log events for an organization. |
| `auditlogs.listAuditLogEventTypes` | read | Returns the catalog of audit log event types that an organization's audit log can contain. |
| `auditlogs.getAuditLogsReaderKind` | read | Returns whether the audit log is being read. |
| `auditlogs.listAuditLogEventsByOrgName` | read | Lists audit log events for an organization. |
| `auth.getPolicy` | read | Returns the authentication policy associated with a specific OIDC issuer registration. |
| `auth.updatePolicy` | destructive | Updates an authentication policy for an organization. |
| `billing.startOrganizationTrial` | destructive | Starts a free trial of the Business Enterprise edition for an organization on the Free plan and returns the edition being trialed and when the trial ends. |
| `bulkTransfer.transferAllStacks` | destructive | Transfers all active stacks from one organization to another. |
| `cmk.listOrganizationKeys` | read | Returns all customer managed keys (CMK) configured for an organization, including their key identifiers, cloud provider details, enabled status, and which key is set as the default for new stacks. |
| `cmk.createOrganizationKey` | destructive | Creates a new customer managed key (CMK) for an organization, allowing the organization to use their own encryption keys for securing secrets stored in Pulumi Cloud. |
| `cmk.disableAllOrganizationKeys` | destructive | Disables all customer managed keys (CMK) for an organization, reverting to Pulumi-managed encryption for secrets. |
| `cmk.listOrganizationKeyMigrations` | read | Returns all key encryption key (KEK) migrations for an organization. |
| `cmk.retryOrganizationKeyMigrations` | destructive | Retries any failed key encryption key (KEK) migrations for an organization. |
| `cmk.setDefaultOrganizationKey` | destructive | Sets a customer managed key as the default encryption key for the organization. |
| `cmk.disableOrganizationKey` | destructive | Disables a specific customer managed key (CMK) for an organization. |
| `coherenceWindows.createSubgroup` | destructive | Creates a subgroup of a stack update coherence window, for a set of stacks that will be updated together without the caller knowing the order they depend on each other in. |
| `coherenceWindows.closeCoherenceWindowSubgroup` | destructive | Closes a subgroup of a stack update coherence window. |
| `deployments.pauseOrgDeployments` | destructive | Pauses all future Pulumi Deployments executions across an entire organization. |
| `deployments.resumeOrgDeployments` | destructive | Resumes Pulumi Deployments executions for an organization that was previously paused via PauseOrgDeployments. |
| `hooks.listOrganizationWebhooks` | read | Returns all webhooks configured at the organization level. |
| `hooks.createOrganizationWebhook` | destructive | Creates a new webhook for an organization to notify external services when events occur. |
| `hooks.deleteOrganizationWebhook` | destructive | Deletes an organization-level webhook. |
| `hooks.getOrganizationWebhook` | read | Get organization webhook for hooks. |
| `hooks.updateOrganizationWebhook` | destructive | Updates an existing organization-level webhook's configuration, including its destination URL, format, active status, event filter subscriptions, and shared secret. |
| `hooks.getOrganizationWebhookDeliveries` | read | Returns the recent delivery history for a specific webhook, including the HTTP status code, response time, request payload, and delivery timestamp for each attempt. |
| `hooks.redeliverOrganizationWebhookEvent` | destructive | Triggers the Pulumi Service to redeliver. |
| `hooks.pingOrganizationWebhook` | destructive | Sends a test ping to an organization webhook to validate that it is working. |
| `insightsScans.getUsageSummaryInsightsScans` | read | Returns a summary of Insights scan usage for an organization, grouped by the specified time granularity. |
| `invites.batchCreateOrgInviteEmail` | destructive | Creates multiple organization invitations in a single request and sends email notifications to each invitee. |
| `invites.cancelOrgInvite` | destructive | Cancels a pending organization invitation, reclaiming the seat it reserves in the organization. |
| `invites.acceptOrgInvite` | destructive | Accepts an organization invitation. |
| `invites.resendOrgInvite` | destructive | Resends an existing organization invitation. |
| `members.deleteOrganizationMember` | destructive | Removes a user from an organization. |
| `members.updateOrganizationMember` | destructive | Modifies a user's role within an organization. |
| `members.addOrganizationMember` | destructive | Adds an existing Pulumi user to an organization with a built-in role. |
| `members.setSoleOrganizationAdmin` | destructive | Promotes a member to administrator on organizations that are limited to a single admin. |
| `metadata.getOrganizationMetadata` | read | Returns metadata about the given organization. |
| `neo.getOrgNeoTokenBudget` | read | Returns the current Neo-token allowance and consumption for the binding (closest-to-exhaustion) in-force Neo limit for a context. |
| `neo.deleteUsageCap` | destructive | Removes the monthly Neo usage cap for an organization, returning it to the uncapped default. |
| `neo.getUsageCap` | read | Returns the org admin-configured monthly Neo usage cap for an organization, or 204 (no content) when no cap is configured (the default). |
| `neo.updateUsageCap` | destructive | Creates or replaces the monthly Neo usage cap for an organization. |
| `notifications.listDestinations` | read | Lists destinations available for use as notification targets. |
| `oidc.listOrgsOidcIssuers` | read | Returns all OIDC issuer registrations for an organization. |
| `oidc.registerOidcIssuer` | destructive | Registers a new OIDC issuer for an organization, establishing a trust relationship with an external identity provider. |
| `oidc.deleteIssuer` | destructive | Deletes an OIDC issuer registration from an organization, removing the trust relationship between the organization and the identity provider. |
| `oidc.getIssuer` | read | Returns the details of a specific OIDC issuer registration, including the issuer URL, audience restrictions, TLS thumbprints, and trust policy configuration. |
| `oidc.updateIssuer` | destructive | Updates an existing OIDC issuer registration for an organization. |
| `oidc.regenerateThumbprints` | destructive | Regenerates the TLS certificate thumbprints for an OIDC issuer by re-fetching the issuer's public keys. |
| `policy.listExceptions` | read | Lists the organization's policy exceptions, most recently created first. |
| `policy.createException` | destructive | Create policy exception for policy. |
| `policy.removeException` | destructive | Marks an active policy exception removed and returns it. |
| `policy.getException` | read | Returns a policy exception by ID, active or removed. |
| `policy.listFindings` | read | Returns the policy Findings for an organization, with pagination and filtering via the grid request format. |
| `policy.getFindingsCompliance` | read | Returns compliance data for policy Findings grouped by entity. |
| `policy.getFindingsFilters` | read | Returns the available filter options for listing policy Findings, such as policy pack names, enforcement levels, severity values, and resource types. |
| `policy.getFindingsMetadata` | read | Returns high-level policy compliance counts for an organization: the number of enabled policies, the number of policies with open Findings, the number of resources with open Findings, and the number of resources governed by a policy group. |
| `policy.listFindingsPolicies` | read | Returns policy compliance data grouped by policy pack and policy name, showing how many stacks are in compliance or have open Findings for each individual policy rule. |
| `policy.getFinding` | read | Returns the details of a specific policy Finding, including the failing resource, the policy pack and policy that flagged it, the enforcement level (advisory or mandatory), severity, and the current triage status. |
| `policy.updateFinding` | write | Updates a policy Finding's triage status and other mutable fields. |
| `policygroups.newPolicyGroup` | destructive | Creates a new Policy Group for an organization. |
| `policygroups.previewAccountMatchRule` | read | Evaluates an account match rule without saving it, returning one page of the Insights accounts it matches with their tags, and on the first page how many accounts it matches out of the total. |
| `policygroups.previewStackMatchRule` | read | Evaluates a stack match rule without saving it, returning one page of the stacks it matches with their tags, and on the first page how many stacks it matches out of the total. |
| `policygroups.deletePolicyGroup` | destructive | Deletes a Policy Group from an organization. |
| `policygroups.updatePolicyGroup` | destructive | Updates a Policy Group's configuration. |
| `policygroups.batchUpdatePolicyGroup` | destructive | BatchUpdatePolicyGroup applies multiple update operations to the Policy Group efficiently. |
| `policypacks.createPolicyPack` | destructive | Start publication and upload the supplied files using the provider’s private upload URLs. Complete the publication separately. |
| `policypacks.deletePolicyPackOrgsPolicypacks` | destructive | Deletes all versions of a Policy Pack, the associated. |
| `policypacks.deletePolicyPackVersion` | destructive | Deletes a specific version of a Policy Pack and deletes. |
| `policypacks.completePolicyPack` | destructive | Transitions the publish status of a specific Policy Pack version to 'complete', making it available for enforcement. |
| `policypacks.getPolicyPackConfigSchema` | read | Returns the JSON configuration schema for a specific version of a Policy Pack. |
| `registry.getOrgRegistryPolicyPack` | read | Retrieves lightweight registry metadata for a policy pack (source/publisher/name) without loading detailed policy definitions. |
| `restoreStack.listDeletedStacks` | read | Returns the last 25 deleted stacks for a given org. |
| `restoreStack.restoreDeletedStack` | destructive | RestoreDeletedStack un-deletes a soft-deleted stack for the given programID. |
| `roles.create` | destructive | Creates a new custom role for an organization. |
| `roles.listAvailableScopes` | read | Returns all available permission scopes that can be assigned to custom roles, organized by category (e.g., stacks, teams, organization settings). |
| `roles.delete` | destructive | Deletes a custom role from an organization. |
| `roles.update` | destructive | Updates an existing custom role's name, description, or permission scopes. |
| `roles.updateOrganizationDefaultRole` | destructive | Sets the default custom role for the organization. |
| `saml.getSamlOrganization` | read | Returns the SAML configuration data for an organization, including the SSO endpoint URL, identity provider metadata, and SAML attribute mappings. |
| `saml.updateSamlOrganization` | destructive | Updates the SAML configuration for a SAML-backed organization, including the identity provider SSO descriptor, attribute mappings, and other SAML settings. |
| `saml.listSamlOrganizationAdmins` | read | Returns the list of SAML admins for an organization. |
| `saml.updateSamlOrganizationAdmins` | destructive | Updates the SAML admin for an organization. |
| `search.getResourceColumnFilterSet` | read | Returns aggregation results for a given field in resource search, providing the unique values and counts for a specific field like 'type', 'package', or 'project'. |
| `search.getResourceDashboardAggregations` | read | Returns aggregated resource data for display on organization dashboard cards, including resource counts grouped by package and other dimensions. |
| `search.getNaturalLanguageQuery` | read | GetNaturalLanguageQuery converts a natural language query into a structured Pulumi search query using AI. |
| `search.getOrgResourceSearchQuery` | read | Searches for resources within an organization with advanced filtering, sorting, and pagination capabilities. |
| `servicePrincipals.create` | destructive | Creates a user-defined service principal: a non-human member of the organization that automation authenticates as, with access tokens created by CreateServicePrincipalToken. |
| `servicePrincipals.listRoles` | read | Lists the organization-wide roles of a user-defined service principal: the custom roles and built-in roles it holds. |
| `servicePrincipals.updateRoles` | destructive | Sets the organization-wide roles of a user-defined service principal, named by its login or ID, and returns them. |
| `services.create` | destructive | Creates a new service in an organization. |
| `services.delete` | destructive | Deletes a service from an organization. |
| `services.update` | write | Updates the metadata of an existing service, such as its name, description, and properties. |
| `services.addItems` | destructive | Adds items, such as stacks or ESC environments, to an existing service. |
| `services.removeItem` | destructive | Removes a specific item (such as a stack or ESC environment) from a service. |
| `teams.createGitHubTeam` | destructive | Creates a new Pulumi team backed by a GitHub team. |
| `teams.createPulumiTeam` | destructive | Creates a "Pulumi" team, i.e. |
| `teams.delete` | destructive | Removes a team from an organization. |
| `teams.update` | destructive | Updates a team's membership and configuration. |
| `teams.enableRoles` | destructive | Enables custom role-based access control for a team. |
| `teams.deleteRole` | destructive | Removes a custom role assignment from a team. |
| `teams.updateRoles` | destructive | UpdateTeamRoles upserts the role assigned to a team since we currently only support. |
| `template.getProjectTemplate` | read | GetProjectTemplate attempts to fetch Pulumi.yaml from a template. |
| `template.getOrgTemplateDownload` | read | Downloads a template archive for an organization as an application/x-tar binary stream. |
| `template.getOrgTemplateReadme` | read | Returns the README content for an organization template as Markdown text. |
| `templates.createOrgTemplateCollection` | destructive | Creates a new template collection (source) for an organization. |
| `templates.deleteOrgTemplateCollection` | destructive | Removes a template collection (source) from an organization. |
| `templates.updateOrgTemplateCollection` | destructive | Updates an existing template collection for an organization, allowing modification of the template source URL, name, or other configuration. |
| `registry.postPublishPackageVersion` | destructive | Start publication and upload the supplied files using the provider’s private upload URLs. Complete the publication separately. |
| `registry.deletePublishPackageVersion` | destructive | Removes a specific version of a package from the registry. |
| `registry.getPackageVersion` | read | Retrieves metadata for a specific version of a registry package. |
| `registry.postPublishPackageVersionComplete` | destructive | Finalizes the second step of the two-phase package version publish workflow. |
| `registry.getPackageDocs` | read | Returns API documentation for a single resource or function identified by its URL-encoded Pulumi type token. |
| `registry.getPackageExamples` | read | Returns code examples aggregated across the package's resources and functions. |
| `registry.getPackageInstallation` | read | Returns installation configuration as an ordered list of content nodes. |
| `registry.getPackageNav` | read | Returns the package navigation: a flat list of modules in schema-declaration order. |
| `registry.getPackageReadme` | read | Returns the package README as an ordered list of content nodes. |
| `registry.listPolicyPacksPost` | read | Lists all policy packs accessible to the calling user, with support for filtering by access level, organization, and specific policy pack IDs. |
| `registry.listPolicyPackVersions` | read | Lists all versions of a specific policy pack. |
| `registry.getPolicyPackVersion` | read | Retrieves detailed information about a specific version of a policy pack, including the individual policy definitions. |
| `registry.listTemplateVersions` | read | Lists all versions of a specific template, ordered by version descending (latest first). |
| `registry.postPublishTemplateVersion` | destructive | Start publication and upload the supplied files using the provider’s private upload URLs. Complete the publication separately. |
| `registry.deleteTemplateVersion` | destructive | Removes a specific version of a template from the registry. |
| `registry.getTemplateVersion` | read | Retrieves metadata for a specific version of a registry template. |
| `registry.postPublishTemplateVersionComplete` | destructive | Finalizes the second step of the two-phase template version publish workflow. |
| `registry.getTemplateReadme` | read | Returns the template README as an ordered list of content nodes. |
| `registry.listTerraformModuleVersions` | read | Lists all versions of a Terraform module, ordered by version descending (latest first). |
| `registry.deleteTerraformModuleVersion` | destructive | Removes a specific version of a Terraform module from the registry. |
| `registry.getTerraformModuleVersion` | read | Retrieves the detail for a specific version of a Terraform module, including the README and the inputs, outputs, and provider requirements parsed from the tarball at publish time. |
| `stacks.create` | write | Creates a new stack within a project in the organization. Use stacks.createWithAccess for teams, state, config, createManagedEnvironment. |
| `stacks.delete` | destructive | Removes a stack from Pulumi Cloud. |
| `stacks.getAnnotation` | read | Retrieves an annotation for a stack, identified by the annotation kind. |
| `stacks.upsertStacksAnnotations` | write | Creates or updates an annotation for a stack, identified by the annotation kind. |
| `stacks.beginUpdate` | destructive | BeginUpdate combines CreateUpdate, StartUpdate, ExportStackDeployment, and GetStack into a single endpoint for improved performance. |
| `stacks.deletePermission` | destructive | Removes a specific user's direct permission to access a stack. |
| `stacks.clearProjectCache` | destructive | Clears all cached dependency and build artifacts associated with the project for Pulumi Deployments. |
| `stacks.createScheduledDriftDeployment` | destructive | Creates a drift detection schedule for a stack using Pulumi Deployments. |
| `stacks.updateScheduledDriftDeployment` | destructive | Updates the configuration of an existing drift detection schedule. |
| `stacks.pauseStackDeployments` | destructive | Pauses all future Pulumi Deployments executions for a specific stack. |
| `stacks.resumeStackDeployments` | destructive | Resumes Pulumi Deployments executions for a stack that was previously paused via PauseStackDeployments. |
| `stacks.createScheduledDeployment` | destructive | Creates a custom deployment schedule for a stack using Pulumi Deployments. |
| `stacks.deleteScheduledDeployment` | destructive | Deletes a scheduled deployment action from a stack. |
| `stacks.updateScheduledDeployment` | destructive | Updates the configuration of an existing custom deployment schedule. |
| `stacks.pauseScheduledDeployment` | destructive | Temporarily suspends future executions of a scheduled deployment action without deleting the schedule configuration. |
| `stacks.resumeScheduledDeployment` | destructive | Reactivates a previously paused scheduled deployment action. |
| `stacks.createScheduledTtlDeployment` | destructive | Creates a TTL (time-to-live) schedule for a stack using Pulumi Deployments. |
| `stacks.updateScheduledTtlDeployment` | destructive | Updates the configuration of an existing TTL (time-to-live) schedule. |
| `stacks.cancelDeployment` | destructive | Terminates an in-progress Pulumi Deployments execution for a specific stack. |
| `stacks.createUpdateForDestroy` | destructive | Creates a new destroy update for the given stack. |
| `stacks.startUpdateForDestroy` | destructive | Starts execution of a previously created destroy update. |
| `stacks.cancelUpdateDestroy` | destructive | Requests cancellation of a service-managed update that is currently in progress. |
| `stacks.completeUpdateDestroy` | destructive | Marks a service-managed update as complete. |
| `stacks.createJournalEntriesDestroy` | destructive | Creates new journal entries for the specified update. |
| `stacks.appendUpdateLogEntryDestroy` | destructive | Appends a log entry to the specified update's log stream. |
| `stacks.listWebhooks` | read | Returns all webhooks configured for the specified stack. |
| `stacks.createWebhook` | destructive | Creates a new webhook for the specified stack. |
| `stacks.deleteWebhook` | destructive | Deletes a webhook from the specified stack. |
| `stacks.getWebhook` | read | Returns the details of a single webhook identified by its name, including its configuration, filters, groups, and active status. |
| `stacks.updateWebhook` | destructive | Updates an existing webhook's configuration. |
| `stacks.getWebhookDeliveries` | read | Returns the recent delivery history for a specific webhook. |
| `stacks.redeliverStackWebhookEvent` | destructive | Triggers the Pulumi Service to redeliver a specific event to a webhook. |
| `stacks.pingStackWebhook` | destructive | Issues a test ping event to the specified webhook to verify it is properly configured and reachable. |
| `stacks.reassignStackOwnership` | destructive | Changes the ownership of the specified stack to the provided user. |
| `stacks.createUpdateForPreview` | destructive | Creates a new preview update for the given stack. |
| `stacks.startUpdateForPreview` | destructive | Starts execution of a previously created preview update. |
| `stacks.cancelUpdatePreview` | destructive | Requests cancellation of a service-managed update that is currently in progress. |
| `stacks.completeUpdatePreview` | destructive | Marks a service-managed update as complete. |
| `stacks.createJournalEntriesPreview` | destructive | Creates new journal entries for the specified update. |
| `stacks.appendUpdateLogEntryPreview` | destructive | Appends a log entry to the specified update's log stream. |
| `stacks.createUpdateForRefresh` | destructive | Creates a new refresh update for the given stack. |
| `stacks.startUpdateForRefresh` | destructive | Starts execution of a previously created refresh update. |
| `stacks.cancelUpdateRefresh` | destructive | Requests cancellation of a service-managed update that is currently in progress. |
| `stacks.completeUpdateRefresh` | destructive | Marks a service-managed update as complete. |
| `stacks.createJournalEntriesRefresh` | destructive | Creates new journal entries for the specified update. |
| `stacks.appendUpdateLogEntryRefresh` | destructive | Appends a log entry to the specified update's log stream. |
| `stacks.rename` | write | Changes an existing stack's name, its project name, or both. |
| `stacks.updateTags` | destructive | Replaces all tags on the specified stack with the tags provided in the request body. |
| `stacks.addTag` | write | Creates a new tag on the specified stack. |
| `stacks.deleteTag` | destructive | Removes a specific tag from the stack, identified by the tag name in the URL path. |
| `stacks.updateTag` | write | Updates the value of an existing tag on the specified stack. |
| `stacks.transferStack` | destructive | Transfers a stack from one organization to another. |
| `stacks.createUpdateForUpdate` | destructive | Creates a new standard update (pulumi up) for the given stack. |
| `stacks.startUpdateForUpdate` | destructive | Starts execution of a previously created standard (pulumi up) update. |
| `stacks.cancelUpdateUpdate` | destructive | Requests cancellation of a service-managed update that is currently in progress. |
| `stacks.completeUpdateUpdate` | destructive | Marks a service-managed update as complete. |
| `stacks.createJournalEntriesUpdate` | destructive | Creates new journal entries for the specified update. |
| `stacks.appendUpdateLogEntryUpdate` | destructive | Appends a log entry to the specified update's log stream. |
| `stacks.getUpdates` | read | Returns the update history for a stack. |
| `stacks.getStarterWorkflow` | read | Generates a customized CI/CD workflow template for the specified stack. |
| `user.listGitHubOrganizationTeams` | read | Returns all GitHub teams the requesting user has access to see. |
| `user.getDefaultOrganization` | read | Returns the default organization for the current user. |
| `user.updateDefaultOrganization` | destructive | UpdateDefaultOrganization sets the default organization for the current user. |
| `user.deletePendingEmailChange` | destructive | Removes the pending email change for the currently logged-in user. |
| `user.getLatestPendingEmailChange` | read | Returns only the latest email change,. |
| `user.listOrgInvites` | read | Lists the pending invites for the requesting user. |
| `user.deleteIdentityProvider` | destructive | Removes a VCS identity provider from the current user's account. |
| `user.listIdentityProviderOrganizations` | read | Lists all of the organizations from a backing VCS visible to the Pulumi Service. |
| `user.syncWithIdentityProvider` | destructive | SyncWithIdentityProvider contacts the requesting user's identity provider,. |
| `user.getHasVerifiedEmail` | read | Returns a success response if the user has a verified email,. |
| `automations.listAgentAutomations` | read | Lists organization-owned scheduled and triggered agent automations in the specified organization. |
| `automations.createAgentAutomation` | destructive | Creates an organization-owned scheduled or triggered agent automation in the specified organization. |
| `automations.deleteAgentAutomation` | destructive | Deletes an organization-owned scheduled or triggered agent automation. |
| `automations.getAgentAutomation` | read | Retrieves an organization-owned scheduled or triggered agent automation. |
| `automations.updateAgentAutomation` | destructive | Updates an organization-owned scheduled or triggered agent automation. |
| `automations.updateAgentAutomationPaused` | destructive | Pauses or resumes an organization-owned scheduled or triggered agent automation. |
| `automations.runAgentAutomationOnce` | destructive | Runs an organization-owned scheduled agent automation immediately without changing the recurring schedule. |
| `automations.listAgentAutomationTasks` | read | Lists tasks created by a specific organization-owned agent automation. |
| `automations.rotateAgentAutomationTriggerSecret` | destructive | Invalidates the previous webhook trigger secret and returns a replacement. |
| `stacks.createWithAccess` | destructive | Creates a new stack within a project in the organization. Can change teams, state, config, createManagedEnvironment. |
