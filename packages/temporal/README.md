# @corsair-dev/temporal

Administer Temporal Cloud: namespaces, regions, users, roles, API keys, Nexus endpoints, history exports and audit logs. It can't start or query workflows.

## Install

```bash
pnpm add @corsair-dev/temporal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `temporal.api.account.get` | `read` | Get the account with its settings and metrics endpoint. |
| `account.getIdentity` | `temporal.api.account.getIdentity` | `read` | See which user or service account the key belongs to, and its access. |
| `account.listAuditLogs` | `temporal.api.account.listAuditLogs` | `read` | List audit log events in a time range: who changed what. |
| `account.update` | `temporal.api.account.update` | `destructive` | Change the account's settings. The spec replaces the old one, so send all of it. Without metrics, the metrics endpoint is turned off. A changed certificate can cut off metrics clients, and restricted sessions sign people out sooner. Follow it with operations.get. |
| `apiKeys.create` | `temporal.api.apiKeys.create` | `destructive` | Create an API key for a user or service account. The reply holds the token once. Follow it with operations.get. |
| `apiKeys.get` | `temporal.api.apiKeys.get` | `read` | Get one API key's settings. The key itself is never shown. |
| `apiKeys.list` | `temporal.api.apiKeys.list` | `read` | List API keys with their owner and expiry. The keys themselves are never shown. |
| `apiKeys.remove` | `temporal.api.apiKeys.remove` | `destructive` | Delete an API key. Everything that uses it stops working. Follow it with operations.get. |
| `apiKeys.update` | `temporal.api.apiKeys.update` | `destructive` | Rename, turn off or change the description of an API key. The spec replaces the old one, so send all of it. A key that is off stops working. Follow it with operations.get. |
| `auditSinks.create` | `temporal.api.auditSinks.create` | `destructive` | Start sending the account's audit logs to a Kinesis stream or Pub/Sub topic. Follow it with operations.get. |
| `auditSinks.get` | `temporal.api.auditSinks.get` | `read` | Get one audit log destination with its health. |
| `auditSinks.list` | `temporal.api.auditSinks.list` | `read` | List where audit logs are sent. |
| `auditSinks.remove` | `temporal.api.auditSinks.remove` | `destructive` | Stop sending audit logs to a destination. Follow it with operations.get. |
| `auditSinks.update` | `temporal.api.auditSinks.update` | `destructive` | Change an audit log destination or turn it off. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `auditSinks.validate` | `temporal.api.auditSinks.validate` | `destructive` | Test an audit log destination before you create it. It delivers an empty file there. |
| `billingReports.create` | `temporal.api.billingReports.create` | `write` | Ask for a billing report over a period. billingReports.get has the download link when it is ready. Follow it with operations.get. |
| `billingReports.get` | `temporal.api.billingReports.get` | `read` | Get a billing report's state and, when it is ready, its short-lived download link. |
| `connectivityRules.create` | `temporal.api.connectivityRules.create` | `destructive` | Create a connectivity rule for public or private access. It takes effect once a namespace lists it. Follow it with operations.get. |
| `connectivityRules.get` | `temporal.api.connectivityRules.get` | `read` | Get one connectivity rule. |
| `connectivityRules.list` | `temporal.api.connectivityRules.list` | `read` | List rules that limit from where a namespace can be reached. |
| `connectivityRules.remove` | `temporal.api.connectivityRules.remove` | `destructive` | Delete a connectivity rule. Follow it with operations.get. |
| `customRoles.create` | `temporal.api.customRoles.create` | `destructive` | Create a custom role from a list of permissions. Follow it with operations.get. |
| `customRoles.get` | `temporal.api.customRoles.get` | `read` | Get one custom role. |
| `customRoles.list` | `temporal.api.customRoles.list` | `read` | List custom roles with their permissions. |
| `customRoles.remove` | `temporal.api.customRoles.remove` | `destructive` | Delete a custom role. Follow it with operations.get. |
| `customRoles.update` | `temporal.api.customRoles.update` | `destructive` | Change a custom role. The spec replaces the old one, so send all of it. Everyone who has it gains or loses those permissions. Follow it with operations.get. |
| `exportSinks.create` | `temporal.api.exportSinks.create` | `destructive` | Start exporting closed workflow histories to a storage bucket. Export is billed. Follow it with operations.get. |
| `exportSinks.get` | `temporal.api.exportSinks.get` | `read` | Get one history export destination with its health. |
| `exportSinks.list` | `temporal.api.exportSinks.list` | `read` | List where a namespace's workflow history is exported. |
| `exportSinks.remove` | `temporal.api.exportSinks.remove` | `destructive` | Stop exporting workflow histories to a destination. Follow it with operations.get. |
| `exportSinks.update` | `temporal.api.exportSinks.update` | `destructive` | Change a history export destination or turn it off. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `exportSinks.validate` | `temporal.api.exportSinks.validate` | `destructive` | Test a history export destination before you create it. It delivers a test file there. |
| `groups.addMember` | `temporal.api.groups.addMember` | `destructive` | Add a person to a Cloud group, which gives them its access. Follow it with operations.get. |
| `groups.create` | `temporal.api.groups.create` | `destructive` | Create a user group with access for everyone in it. Follow it with operations.get. |
| `groups.get` | `temporal.api.groups.get` | `read` | Get one user group with its access. |
| `groups.list` | `temporal.api.groups.list` | `read` | List user groups with their access. |
| `groups.listMembers` | `temporal.api.groups.listMembers` | `read` | List the people in a user group. |
| `groups.remove` | `temporal.api.groups.remove` | `destructive` | Delete a user group. Its members lose the access it gave. Follow it with operations.get. |
| `groups.removeMember` | `temporal.api.groups.removeMember` | `destructive` | Take a person out of a Cloud group. They lose its access. Follow it with operations.get. |
| `groups.update` | `temporal.api.groups.update` | `destructive` | Change a user group's name or access. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `namespaces.addRegion` | `temporal.api.namespaces.addRegion` | `destructive` | Add a replica of a namespace in another region. Replication raises the bill. Follow it with operations.get. |
| `namespaces.create` | `temporal.api.namespaces.create` | `destructive` | Create a namespace. It adds to the bill as it is used. Replicas or provisioned capacity cost more. Follow it with operations.get. |
| `namespaces.failover` | `temporal.api.namespaces.failover` | `destructive` | Make another region the active one for a namespace. The namespace's traffic moves there. Follow it with operations.get. |
| `namespaces.get` | `temporal.api.namespaces.get` | `read` | Get one namespace with its spec, regions, endpoints and state. |
| `namespaces.getCapacity` | `temporal.api.namespaces.getCapacity` | `read` | Read a namespace's capacity mode, limits and recent use. |
| `namespaces.list` | `temporal.api.namespaces.list` | `read` | List namespaces with their settings, regions, endpoints and state. |
| `namespaces.listGroups` | `temporal.api.namespaces.listGroups` | `read` | List user groups that can reach a namespace. |
| `namespaces.listServiceAccounts` | `temporal.api.namespaces.listServiceAccounts` | `read` | List service accounts that can reach a namespace. |
| `namespaces.listUsers` | `temporal.api.namespaces.listUsers` | `read` | List people who can reach a namespace. |
| `namespaces.move` | `temporal.api.namespaces.move` | `destructive` | Move a namespace to another project. Say which connectivity rules it keeps, or the move can open it to every network. Follow it with operations.get. |
| `namespaces.remove` | `temporal.api.namespaces.remove` | `destructive` | Delete a namespace with all its workflows and history. This can't be undone. Follow it with operations.get. |
| `namespaces.removeRegion` | `temporal.api.namespaces.removeRegion` | `destructive` | Remove a namespace's replica from a region. Follow it with operations.get. |
| `namespaces.renameSearchAttribute` | `temporal.api.namespaces.renameSearchAttribute` | `destructive` | Rename a custom search attribute. Code and queries that use the old name stop working. Follow it with operations.get. |
| `namespaces.setGroupAccess` | `temporal.api.namespaces.setGroupAccess` | `destructive` | Set what a user group can do in a namespace. access null takes it away. resourceVersion is the one of the user group, from groups.get. Follow it with operations.get. |
| `namespaces.setServiceAccountAccess` | `temporal.api.namespaces.setServiceAccountAccess` | `destructive` | Set what a service account can do in a namespace. resourceVersion is the one of the service account, from serviceAccounts.get. Follow it with operations.get. |
| `namespaces.setUserAccess` | `temporal.api.namespaces.setUserAccess` | `destructive` | Set what a person can do in a namespace. resourceVersion is the one of the person, from users.get. Follow it with operations.get. |
| `namespaces.update` | `temporal.api.namespaces.update` | `destructive` | Change a namespace. The spec replaces the old one, so send all of it. It can change retention, certificates, API key access and capacity, which can cut off workers or change the bill. Follow it with operations.get. |
| `namespaces.updateTags` | `temporal.api.namespaces.updateTags` | `write` | Add, change or remove tags on a namespace. Follow it with operations.get. |
| `nexusEndpoints.create` | `temporal.api.nexusEndpoints.create` | `destructive` | Create a Nexus endpoint. The namespaces you allow can call its task queue. Follow it with operations.get. |
| `nexusEndpoints.get` | `temporal.api.nexusEndpoints.get` | `read` | Get one Nexus endpoint with its target and who may call it. |
| `nexusEndpoints.list` | `temporal.api.nexusEndpoints.list` | `read` | List Nexus endpoints, which let one namespace call another. |
| `nexusEndpoints.move` | `temporal.api.nexusEndpoints.move` | `destructive` | Move a Nexus endpoint to another project. Follow it with operations.get. |
| `nexusEndpoints.remove` | `temporal.api.nexusEndpoints.remove` | `destructive` | Delete a Nexus endpoint. Workflows that call it fail. Follow it with operations.get. |
| `nexusEndpoints.update` | `temporal.api.nexusEndpoints.update` | `destructive` | Change a Nexus endpoint's target or who may call it. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `operations.get` | `temporal.api.operations.get` | `read` | See how a change is going. failureReason explains one that failed or was rejected. |
| `projects.create` | `temporal.api.projects.create` | `write` | Create an empty project. Follow it with operations.get. |
| `projects.get` | `temporal.api.projects.get` | `read` | Get one project. |
| `projects.list` | `temporal.api.projects.list` | `read` | List projects. |
| `projects.listGroups` | `temporal.api.projects.listGroups` | `read` | List user groups that can reach a project. |
| `projects.listServiceAccountAccess` | `temporal.api.projects.listServiceAccountAccess` | `read` | List service accounts that can reach a project. |
| `projects.listServiceAccounts` | `temporal.api.projects.listServiceAccounts` | `read` | List service accounts that belong to a project. |
| `projects.listUsers` | `temporal.api.projects.listUsers` | `read` | List people who can reach a project. |
| `projects.remove` | `temporal.api.projects.remove` | `destructive` | Delete a project. Follow it with operations.get. |
| `projects.setGroupAccess` | `temporal.api.projects.setGroupAccess` | `destructive` | Set what a user group can do in a project. access null takes it away. resourceVersion is the one of the user group, from groups.get. Follow it with operations.get. |
| `projects.setServiceAccountAccess` | `temporal.api.projects.setServiceAccountAccess` | `destructive` | Set what a service account can do in a project. access null takes it away. resourceVersion is the one of the service account, from serviceAccounts.get. Follow it with operations.get. |
| `projects.setUserAccess` | `temporal.api.projects.setUserAccess` | `destructive` | Set what a person can do in a project. access null takes it away. resourceVersion is the one of the person, from users.get. Follow it with operations.get. |
| `projects.update` | `temporal.api.projects.update` | `destructive` | Change a project's name, description or delete protection. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `rateLimits.create` | `temporal.api.rateLimits.create` | `destructive` | Limit how fast a caller can use a namespace. 0 blocks the caller. Follow it with operations.get. |
| `rateLimits.get` | `temporal.api.rateLimits.get` | `read` | Get one caller rate limit. |
| `rateLimits.list` | `temporal.api.rateLimits.list` | `read` | List the limits on how fast callers can use a namespace. |
| `rateLimits.remove` | `temporal.api.rateLimits.remove` | `destructive` | Delete a caller rate limit. Follow it with operations.get. |
| `rateLimits.update` | `temporal.api.rateLimits.update` | `destructive` | Change a caller rate limit. The spec replaces the old one, so send all of it. 0 blocks the caller. Follow it with operations.get. |
| `regions.get` | `temporal.api.regions.get` | `read` | Get one region. |
| `regions.list` | `temporal.api.regions.list` | `read` | List the regions a namespace can run in. |
| `serviceAccounts.create` | `temporal.api.serviceAccounts.create` | `destructive` | Create a service account with its access. Then make its key with apiKeys.create. Follow it with operations.get. |
| `serviceAccounts.get` | `temporal.api.serviceAccounts.get` | `read` | Get one service account with its access. |
| `serviceAccounts.list` | `temporal.api.serviceAccounts.list` | `read` | List service accounts with their access. |
| `serviceAccounts.remove` | `temporal.api.serviceAccounts.remove` | `destructive` | Delete a service account. Everything that uses its keys stops working. Follow it with operations.get. |
| `serviceAccounts.update` | `temporal.api.serviceAccounts.update` | `destructive` | Change a service account's name or access. The spec replaces the old one, so send all of it. Follow it with operations.get. |
| `users.create` | `temporal.api.users.create` | `destructive` | Invite a person to the account by email, with their access. Follow it with operations.get. |
| `users.get` | `temporal.api.users.get` | `read` | Get one person with their access. |
| `users.list` | `temporal.api.users.list` | `read` | List people in the account with their access. |
| `users.remove` | `temporal.api.users.remove` | `destructive` | Remove a person from the account. Their API keys stop working. Follow it with operations.get. |
| `users.update` | `temporal.api.users.update` | `destructive` | Change a person's access. The spec replaces the old one, so send all of it. Follow it with operations.get. |

## Auth

In Temporal Cloud, open your profile, then API Keys, and create one. A service account key works too. What it can do follows from the role of its owner.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/temporal

## License

Apache-2.0
