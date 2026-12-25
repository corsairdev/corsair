# @corsair-dev/cockroachdb

Manage CockroachDB Cloud clusters: size, upgrades, backups, databases, SQL users, networking, access and invoices.

## Install

```bash
pnpm add @corsair-dev/cockroachdb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `allowlist.add` | `cockroachdb.api.allowlist.add` | `destructive` | Let an address range reach a cluster by SQL or the DB Console. 0.0.0.0 with mask 0 opens it to everyone. |
| `allowlist.list` | `cockroachdb.api.allowlist.list` | `read` | List the addresses that can reach a cluster. |
| `allowlist.remove` | `cockroachdb.api.allowlist.remove` | `destructive` | Remove an address range. Clients there lose their access. |
| `allowlist.update` | `cockroachdb.api.allowlist.update` | `destructive` | Change what an address range can reach, or its name. |
| `apiKeys.create` | `cockroachdb.api.apiKeys.create` | `destructive` | Create an API key for a service account. The reply holds the secret once. |
| `apiKeys.get` | `cockroachdb.api.apiKeys.get` | `read` | Get one API key's name and service account. The secret is never shown. |
| `apiKeys.list` | `cockroachdb.api.apiKeys.list` | `read` | List API keys by name and service account. The secrets are never shown. |
| `apiKeys.remove` | `cockroachdb.api.apiKeys.remove` | `destructive` | Delete an API key. Everything that uses it stops working. |
| `apiKeys.rename` | `cockroachdb.api.apiKeys.rename` | `write` | Rename an API key. |
| `backups.getConfig` | `cockroachdb.api.backups.getConfig` | `read` | Read how often a cluster is backed up and how long backups are kept. |
| `backups.list` | `cockroachdb.api.backups.list` | `read` | List a cluster's managed backups in a time range. |
| `backups.updateConfig` | `cockroachdb.api.backups.updateConfig` | `destructive` | Change how often a cluster is backed up and how long backups are kept, or turn backups off. retention_days can be changed only once. After that, only CockroachDB support can. |
| `clientCertificates.get` | `cockroachdb.api.clientCertificates.get` | `read` | Read the certificate authority a cluster trusts for client certificates. |
| `clientCertificates.remove` | `cockroachdb.api.clientCertificates.remove` | `destructive` | Remove the trusted certificate authority. Clients that sign in with certificates fail. |
| `clientCertificates.set` | `cockroachdb.api.clientCertificates.set` | `destructive` | Set the certificate authority a cluster trusts for client certificates. |
| `clientCertificates.update` | `cockroachdb.api.clientCertificates.update` | `destructive` | Replace the trusted certificate authority, or add one with update_mode APPEND. Clients with certificates of a replaced one can't sign in. |
| `clusters.create` | `cockroachdb.api.clusters.create` | `destructive` | Create a cluster. It is billed by its plan and size. The cost of a Basic one follows its use, and without usage_limits this call sets no cap. A Basic or Standard one starts with nobody let in: add addresses with allowlist.add, or set with_empty_ip_allowlist to false to let every address connect. |
| `clusters.get` | `cockroachdb.api.clusters.get` | `read` | Get one cluster with its plan, regions, version and state. |
| `clusters.getConnectionString` | `cockroachdb.api.clusters.getConnectionString` | `read` | Get the address for a SQL connection, without a password. |
| `clusters.getSecuritySettings` | `cockroachdb.api.clusters.getSecuritySettings` | `read` | Read the TLS policy of a cluster. |
| `clusters.getVersionDeferral` | `cockroachdb.api.clusters.getVersionDeferral` | `read` | See whether patch upgrades of a cluster are put off. |
| `clusters.list` | `cockroachdb.api.clusters.list` | `read` | List clusters with their plan, regions, version and state. |
| `clusters.listNodes` | `cockroachdb.api.clusters.listNodes` | `read` | List the nodes of an Advanced cluster. |
| `clusters.listRegions` | `cockroachdb.api.clusters.listRegions` | `read` | List the cloud regions a cluster can run in. |
| `clusters.listVersions` | `cockroachdb.api.clusters.listVersions` | `read` | List CockroachDB versions and what each one can be upgraded to. |
| `clusters.remove` | `cockroachdb.api.clusters.remove` | `destructive` | Delete a cluster with all its data. This can't be undone. |
| `clusters.setVersionDeferral` | `cockroachdb.api.clusters.setVersionDeferral` | `destructive` | Put off patch upgrades of a cluster, or let them run as released. |
| `clusters.update` | `cockroachdb.api.clusters.update` | `destructive` | Resize, upgrade or change a cluster: nodes, hardware, limits, plan, version, delete protection or folder. It can change the bill and restart nodes. A list of regions replaces the old one. A finalized upgrade can't be rolled back. |
| `clusters.updateLabels` | `cockroachdb.api.clusters.updateLabels` | `write` | Replace a cluster's labels. |
| `clusters.updateSecuritySettings` | `cockroachdb.api.clusters.updateSecuritySettings` | `destructive` | Change the TLS policy of a cluster. Older clients can lose their connection, and the change can restart the cluster's nodes one after another. |
| `databases.create` | `cockroachdb.api.databases.create` | `write` | Create an empty database. |
| `databases.list` | `cockroachdb.api.databases.list` | `read` | List the databases of a cluster. |
| `databases.remove` | `cockroachdb.api.databases.remove` | `destructive` | Delete a database with all its data. This can't be undone. |
| `databases.rename` | `cockroachdb.api.databases.rename` | `destructive` | Rename a database. Clients that use the old name fail. |
| `disruptions.get` | `cockroachdb.api.disruptions.get` | `read` | See which failures are being simulated on a cluster. |
| `disruptions.set` | `cockroachdb.api.disruptions.set` | `destructive` | Simulate failures to test how a cluster copes. It takes the regions, zones or pods you name offline. An empty list ends the test. |
| `egressEndpoints.create` | `cockroachdb.api.egressEndpoints.create` | `destructive` | Connect a cluster privately to a service, such as Amazon MSK. |
| `egressEndpoints.get` | `cockroachdb.api.egressEndpoints.get` | `read` | Get one private connection from a cluster. |
| `egressEndpoints.list` | `cockroachdb.api.egressEndpoints.list` | `read` | List private connections from a cluster to other services. |
| `egressEndpoints.remove` | `cockroachdb.api.egressEndpoints.remove` | `destructive` | Delete a private connection from a cluster. Changefeeds that use it fail. |
| `egressEndpoints.update` | `cockroachdb.api.egressEndpoints.update` | `destructive` | Replace the domain names of a private connection from a cluster. |
| `egressRules.create` | `cockroachdb.api.egressRules.create` | `destructive` | Let a cluster send traffic to an address or domain. |
| `egressRules.get` | `cockroachdb.api.egressRules.get` | `read` | Get one egress rule. |
| `egressRules.list` | `cockroachdb.api.egressRules.list` | `read` | List where a cluster may send traffic. |
| `egressRules.remove` | `cockroachdb.api.egressRules.remove` | `destructive` | Delete an egress rule. Backups, exports and changefeeds that need it fail. |
| `egressRules.setPolicy` | `cockroachdb.api.egressRules.setPolicy` | `destructive` | Allow all outgoing traffic of a cluster, or block everything without a rule. |
| `egressRules.update` | `cockroachdb.api.egressRules.update` | `destructive` | Change an egress rule. Send destination, type and the ports to keep: a rule without ports allows all ports. |
| `encryption.enable` | `cockroachdb.api.encryption.enable` | `destructive` | Encrypt a cluster with your own keys. If CockroachDB can't reach a key, the data can't be read. |
| `encryption.get` | `cockroachdb.api.encryption.get` | `read` | Read the state of a cluster's own encryption keys. |
| `encryption.revoke` | `cockroachdb.api.encryption.revoke` | `destructive` | Revoke CockroachDB's use of your encryption keys. The cluster and its data can no longer be read. |
| `encryption.update` | `cockroachdb.api.encryption.update` | `destructive` | Change the encryption keys of a cluster's regions. |
| `folders.create` | `cockroachdb.api.folders.create` | `write` | Create an empty folder for clusters. |
| `folders.get` | `cockroachdb.api.folders.get` | `read` | Get one folder. |
| `folders.list` | `cockroachdb.api.folders.list` | `read` | List folders, or find one by its path. |
| `folders.listContents` | `cockroachdb.api.folders.listContents` | `read` | List the clusters and folders inside a folder. |
| `folders.move` | `cockroachdb.api.folders.move` | `destructive` | Move a folder into another one, or to the top level. Access given on folders follows the new place. |
| `folders.remove` | `cockroachdb.api.folders.remove` | `destructive` | Delete a folder. |
| `folders.update` | `cockroachdb.api.folders.update` | `write` | Rename a folder or replace its labels. |
| `invoices.get` | `cockroachdb.api.invoices.get` | `read` | Get one invoice with what each cluster cost. |
| `invoices.list` | `cockroachdb.api.invoices.list` | `read` | List invoices with what each cluster cost. |
| `invoices.listDailyUsage` | `cockroachdb.api.invoices.listDailyUsage` | `read` | Read the daily usage behind an invoice. |
| `jwtIssuers.create` | `cockroachdb.api.jwtIssuers.create` | `destructive` | Trust a token issuer. Its tokens can then call the CockroachDB Cloud API as the people and service accounts in identity_map, organization admins included. Whoever controls the issuer gets that access. |
| `jwtIssuers.get` | `cockroachdb.api.jwtIssuers.get` | `read` | Get one token issuer and which people or service accounts its tokens stand for. |
| `jwtIssuers.list` | `cockroachdb.api.jwtIssuers.list` | `read` | List the token issuers whose tokens can call the CockroachDB Cloud API for your organization. |
| `jwtIssuers.remove` | `cockroachdb.api.jwtIssuers.remove` | `destructive` | Stop trusting a token issuer. Its tokens can't call the CockroachDB Cloud API any more. |
| `jwtIssuers.update` | `cockroachdb.api.jwtIssuers.update` | `destructive` | Change a trusted token issuer, or which people and service accounts its tokens can act as in the CockroachDB Cloud API. Organization admins can be among them. CockroachDB does not document what happens to fields you leave out, so send all you want to keep. |
| `logExport.disable` | `cockroachdb.api.logExport.disable` | `destructive` | Stop sending a cluster's logs. |
| `logExport.enable` | `cockroachdb.api.logExport.enable` | `destructive` | Send a cluster's logs to your own cloud. The settings you send replace the old ones. |
| `logExport.get` | `cockroachdb.api.logExport.get` | `read` | Read where a cluster sends its logs. Secrets are left out. |
| `maintenance.createBlackout` | `cockroachdb.api.maintenance.createBlackout` | `destructive` | Block maintenance of an Advanced cluster for a period. |
| `maintenance.getBlackout` | `cockroachdb.api.maintenance.getBlackout` | `read` | Get one blackout window. |
| `maintenance.getWindow` | `cockroachdb.api.maintenance.getWindow` | `read` | Read when a cluster's maintenance may run. |
| `maintenance.listBlackouts` | `cockroachdb.api.maintenance.listBlackouts` | `read` | List the periods when a cluster gets no maintenance. |
| `maintenance.removeBlackout` | `cockroachdb.api.maintenance.removeBlackout` | `destructive` | Delete a blackout window, so maintenance can run again. |
| `maintenance.removeWindow` | `cockroachdb.api.maintenance.removeWindow` | `destructive` | Remove the maintenance window, so maintenance runs at the default time. |
| `maintenance.setWindow` | `cockroachdb.api.maintenance.setWindow` | `destructive` | Set the weekly time when a cluster's maintenance may run. |
| `maintenance.updateBlackout` | `cockroachdb.api.maintenance.updateBlackout` | `destructive` | Change the start or end of a blackout window. |
| `metricExport.disableCloudWatch` | `cockroachdb.api.metricExport.disableCloudWatch` | `destructive` | Stop sending metrics to Amazon CloudWatch. |
| `metricExport.disableDatadog` | `cockroachdb.api.metricExport.disableDatadog` | `destructive` | Stop sending metrics to Datadog. |
| `metricExport.disableOtlp` | `cockroachdb.api.metricExport.disableOtlp` | `destructive` | Stop the OpenTelemetry metric export. |
| `metricExport.disablePrometheus` | `cockroachdb.api.metricExport.disablePrometheus` | `destructive` | Turn off the Prometheus addresses. |
| `metricExport.enableCloudWatch` | `cockroachdb.api.metricExport.enableCloudWatch` | `destructive` | Send a cluster's metrics to Amazon CloudWatch. |
| `metricExport.enableDatadog` | `cockroachdb.api.metricExport.enableDatadog` | `destructive` | Send a cluster's metrics to Datadog with a Datadog API key. |
| `metricExport.enableOtlp` | `cockroachdb.api.metricExport.enableOtlp` | `destructive` | Send a cluster's metrics by OpenTelemetry. |
| `metricExport.enablePrometheus` | `cockroachdb.api.metricExport.enablePrometheus` | `destructive` | Turn on addresses where Prometheus can fetch a cluster's metrics. |
| `metricExport.getCloudWatch` | `cockroachdb.api.metricExport.getCloudWatch` | `read` | Read a cluster's metric export to Amazon CloudWatch. |
| `metricExport.getDatadog` | `cockroachdb.api.metricExport.getDatadog` | `read` | Read a cluster's metric export to Datadog. The Datadog key is left out. |
| `metricExport.getOtlp` | `cockroachdb.api.metricExport.getOtlp` | `read` | Read a cluster's OpenTelemetry metric export. |
| `metricExport.getPrometheus` | `cockroachdb.api.metricExport.getPrometheus` | `read` | Read the addresses where Prometheus can fetch a cluster's metrics. |
| `migrationAssistant.create` | `cockroachdb.api.migrationAssistant.create` | `destructive` | Start a Migration Assistant for a dedicated cluster, for moving data into it. |
| `migrationAssistant.get` | `cockroachdb.api.migrationAssistant.get` | `read` | See the state of a cluster's Migration Assistant. The password is left out: open it from the Cloud Console. |
| `migrationAssistant.getSourceCertificate` | `cockroachdb.api.migrationAssistant.getSourceCertificate` | `read` | Read the certificate the Migration Assistant trusts for the source database. |
| `migrationAssistant.remove` | `cockroachdb.api.migrationAssistant.remove` | `destructive` | Delete a cluster's Migration Assistant. |
| `migrationAssistant.removeSourceCertificate` | `cockroachdb.api.migrationAssistant.removeSourceCertificate` | `destructive` | Remove the certificate the Migration Assistant trusts for the source database. |
| `migrationAssistant.setSourceCertificate` | `cockroachdb.api.migrationAssistant.setSourceCertificate` | `destructive` | Set the certificate the Migration Assistant trusts for the source database. |
| `organization.get` | `cockroachdb.api.organization.get` | `read` | Get the organization behind the key. |
| `organization.listAuditLogs` | `cockroachdb.api.organization.listAuditLogs` | `read` | List audit log events: who changed what in the organization. |
| `privateEndpoints.addConnection` | `cockroachdb.api.privateEndpoints.addConnection` | `destructive` | Accept a private connection to a cluster. |
| `privateEndpoints.addTrustedOwner` | `cockroachdb.api.privateEndpoints.addTrustedOwner` | `destructive` | Trust a cloud account, so its private connections are accepted. |
| `privateEndpoints.createServices` | `cockroachdb.api.privateEndpoints.createServices` | `destructive` | Create the private connection services for every region of a cluster. |
| `privateEndpoints.getTrustedOwner` | `cockroachdb.api.privateEndpoints.getTrustedOwner` | `read` | Get one trusted cloud account. |
| `privateEndpoints.listAwsConnections` | `cockroachdb.api.privateEndpoints.listAwsConnections` | `read` | List AWS PrivateLink connections to a cluster. |
| `privateEndpoints.listConnections` | `cockroachdb.api.privateEndpoints.listConnections` | `read` | List the private connections to a cluster. |
| `privateEndpoints.listServices` | `cockroachdb.api.privateEndpoints.listServices` | `read` | List the services that private connections to a cluster use. |
| `privateEndpoints.listTrustedOwners` | `cockroachdb.api.privateEndpoints.listTrustedOwners` | `read` | List cloud accounts whose private connections are accepted. |
| `privateEndpoints.removeConnection` | `cockroachdb.api.privateEndpoints.removeConnection` | `destructive` | Remove a private connection. Clients behind it lose their access. |
| `privateEndpoints.removeTrustedOwner` | `cockroachdb.api.privateEndpoints.removeTrustedOwner` | `destructive` | Stop trusting a cloud account. |
| `privateEndpoints.setAwsConnection` | `cockroachdb.api.privateEndpoints.setAwsConnection` | `destructive` | Accept or reject an AWS PrivateLink connection. The status in the reply is the one from before the change. |
| `replication.create` | `cockroachdb.api.replication.create` | `destructive` | Start copying a primary cluster to a standby cluster. What the standby holds is replaced. |
| `replication.get` | `cockroachdb.api.replication.get` | `read` | Get one replication stream with its progress. |
| `replication.list` | `cockroachdb.api.replication.list` | `read` | List replication streams between clusters. |
| `replication.update` | `cockroachdb.api.replication.update` | `destructive` | Fail over to the standby with status FAILING_OVER, or end replication with CANCELED. |
| `restores.create` | `cockroachdb.api.restores.create` | `destructive` | Restore a cluster, databases or tables from a backup into a cluster. Without backup_id it uses the latest backup of the source cluster. Restoring a whole cluster deletes all its current data and takes it offline until it is done. |
| `restores.get` | `cockroachdb.api.restores.get` | `read` | Get one restore job with its progress or error. |
| `restores.list` | `cockroachdb.api.restores.list` | `read` | List restore jobs of a cluster. |
| `roles.add` | `cockroachdb.api.roles.add` | `destructive` | Give one role to a person, service account or group. |
| `roles.findPerson` | `cockroachdb.api.roles.findPerson` | `read` | Find a person by email, to get the ID the role calls need. |
| `roles.get` | `cockroachdb.api.roles.get` | `read` | Get the roles of one person, service account or group. |
| `roles.list` | `cockroachdb.api.roles.list` | `read` | List people, service accounts and groups with their roles. |
| `roles.remove` | `cockroachdb.api.roles.remove` | `destructive` | Take one role from a person, service account or group. |
| `roles.replace` | `cockroachdb.api.roles.replace` | `destructive` | Set the roles of a person, service account or group to exactly this list. Roles you leave out are taken away. |
| `runtimeScanning.disable` | `cockroachdb.api.runtimeScanning.disable` | `destructive` | Turn off the security agent on a cluster. |
| `runtimeScanning.enable` | `cockroachdb.api.runtimeScanning.enable` | `destructive` | Turn on the Wiz security agent on a cluster. |
| `runtimeScanning.get` | `cockroachdb.api.runtimeScanning.get` | `read` | See whether a security agent scans a cluster. |
| `serviceAccounts.addAllowlistEntry` | `cockroachdb.api.serviceAccounts.addAllowlistEntry` | `destructive` | Add an address range a service account can be used from. With a list in place, other addresses are refused. If this connection's key belongs to that account, it can cut itself off. |
| `serviceAccounts.create` | `cockroachdb.api.serviceAccounts.create` | `destructive` | Create a service account with its roles. Then make its key with apiKeys.create. |
| `serviceAccounts.createCredential` | `cockroachdb.api.serviceAccounts.createCredential` | `destructive` | Let the holder of a private key sign in as a service account. Send the public key only. |
| `serviceAccounts.get` | `cockroachdb.api.serviceAccounts.get` | `read` | Get one service account. |
| `serviceAccounts.list` | `cockroachdb.api.serviceAccounts.list` | `read` | List service accounts with their roles. |
| `serviceAccounts.listAllowlist` | `cockroachdb.api.serviceAccounts.listAllowlist` | `read` | List the addresses a service account can be used from. |
| `serviceAccounts.listCredentials` | `cockroachdb.api.serviceAccounts.listCredentials` | `read` | List a service account's OAuth credentials. |
| `serviceAccounts.remove` | `cockroachdb.api.serviceAccounts.remove` | `destructive` | Delete a service account. Everything that uses its keys stops working. |
| `serviceAccounts.removeAllowlistEntry` | `cockroachdb.api.serviceAccounts.removeAllowlistEntry` | `destructive` | Remove an address range of a service account. Clients there are refused. CockroachDB doesn't document what happens when the last one goes: the account may then be usable from every address. |
| `serviceAccounts.removeCredential` | `cockroachdb.api.serviceAccounts.removeCredential` | `destructive` | Delete an OAuth credential. Everything that uses it stops working. |
| `serviceAccounts.update` | `cockroachdb.api.serviceAccounts.update` | `write` | Change a service account's name or description. |
| `serviceAccounts.updateAllowlistEntry` | `cockroachdb.api.serviceAccounts.updateAllowlistEntry` | `write` | Rename an address range of a service account. |
| `sqlUsers.create` | `cockroachdb.api.sqlUsers.create` | `destructive` | Create a SQL user with a password. They get the SQL admin role, with full rights on every database, until you limit them with SQL. |
| `sqlUsers.list` | `cockroachdb.api.sqlUsers.list` | `read` | List the SQL users of a cluster. |
| `sqlUsers.remove` | `cockroachdb.api.sqlUsers.remove` | `destructive` | Delete a SQL user. |
| `sqlUsers.setPassword` | `cockroachdb.api.sqlUsers.setPassword` | `destructive` | Set a SQL user's password. Clients with the old one can't sign in again. |
| `workspaces.createCluster` | `cockroachdb.api.workspaces.createCluster` | `destructive` | Create a virtual cluster in a workspace. It uses the workspace's paid capacity. |
| `workspaces.get` | `cockroachdb.api.workspaces.get` | `read` | Get one virtual cluster workspace. |
| `workspaces.list` | `cockroachdb.api.workspaces.list` | `read` | List virtual cluster workspaces. |
| `workspaces.update` | `cockroachdb.api.workspaces.update` | `destructive` | Change a workspace's name or its default CPU limit. |
| `workspaces.updateCluster` | `cockroachdb.api.workspaces.updateCluster` | `destructive` | Change a virtual cluster's regions, CPU limit, delete protection or folder. |

## Auth

In the CockroachDB Cloud Console, open Access Management, then Service Accounts. Create a service account, give it the roles it needs, and create an API key for it. Copy the secret key, which is shown once.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cockroachdb

## License

Apache-2.0
