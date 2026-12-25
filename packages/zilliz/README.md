# @corsair-dev/zilliz

Search vectors in Zilliz Cloud (hosted Milvus), add and query data, and manage collections, indexes, clusters and backups.

## Install

```bash
pnpm add @corsair-dev/zilliz
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.findMember` | `zilliz.api.access.findMember` | `read` | Find a member of the organization by email or user ID. |
| `access.getIdentity` | `zilliz.api.access.getIdentity` | `read` | See which kind of key this is, and the organization and account it belongs to. |
| `access.grantGroupRole` | `zilliz.api.access.grantGroupRole` | `destructive` | Give everyone in a group a role. |
| `access.grantMemberRole` | `zilliz.api.access.grantMemberRole` | `destructive` | Give a member a role. |
| `access.listGroupMembers` | `zilliz.api.access.listGroupMembers` | `read` | List the members of a group. |
| `access.listGroupRoles` | `zilliz.api.access.listGroupRoles` | `read` | List the roles of a group. |
| `access.listGroups` | `zilliz.api.access.listGroups` | `read` | List user groups. |
| `access.listMemberRoles` | `zilliz.api.access.listMemberRoles` | `read` | List the roles of a member. |
| `access.revokeGroupRole` | `zilliz.api.access.revokeGroupRole` | `destructive` | Take a role from a group. |
| `access.revokeMemberRole` | `zilliz.api.access.revokeMemberRole` | `destructive` | Take a role from a member. |
| `alertRules.create` | `zilliz.api.alertRules.create` | `destructive` | Create an alert rule. Zilliz messages the people or channels in actions when it fires. |
| `alertRules.list` | `zilliz.api.alertRules.list` | `read` | List alert rules of a project. Provider keys are left out and webhook addresses show only their host. |
| `alertRules.remove` | `zilliz.api.alertRules.remove` | `destructive` | Delete an alert rule. |
| `alertRules.replace` | `zilliz.api.alertRules.replace` | `destructive` | Replace an alert rule, including who is told. Send every field you want to keep. alertRules.list hides the provider keys and webhook addresses in actions, so get those from the person who set them up and give them again. |
| `aliases.create` | `zilliz.api.aliases.create` | `write` | Give a collection another name. |
| `aliases.get` | `zilliz.api.aliases.get` | `read` | Get one alias with the collection it points to. |
| `aliases.list` | `zilliz.api.aliases.list` | `read` | List aliases, other names for collections. |
| `aliases.remove` | `zilliz.api.aliases.remove` | `destructive` | Delete an alias. Searches that use it fail. The collection stays. |
| `aliases.update` | `zilliz.api.aliases.update` | `destructive` | Point an alias at another collection. Live searches move there at once. |
| `backups.create` | `zilliz.api.backups.create` | `destructive` | Back up a whole cluster (CLUSTER) or the collections you name (COLLECTION). Backup storage is billed. |
| `backups.export` | `zilliz.api.backups.export` | `destructive` | Copy a backup's files to your own storage. |
| `backups.get` | `zilliz.api.backups.get` | `read` | Get one backup. |
| `backups.getPolicy` | `zilliz.api.backups.getPolicy` | `read` | Read the schedule of a cluster's automatic backups. |
| `backups.list` | `zilliz.api.backups.list` | `read` | List backups by project, cluster, kind and time. |
| `backups.remove` | `zilliz.api.backups.remove` | `destructive` | Delete a backup. This can't be undone. |
| `backups.restoreCluster` | `zilliz.api.backups.restoreCluster` | `destructive` | Restore a backup into a new cluster, which is billed. The reply holds its admin password once. |
| `backups.restoreCollections` | `zilliz.api.backups.restoreCollections` | `destructive` | Restore collections from a backup into a cluster. Name them in dbCollections. |
| `backups.setPolicy` | `zilliz.api.backups.setPolicy` | `destructive` | Set the schedule of a cluster's automatic backups, or turn them off. Send the whole schedule. Zilliz does not document what happens to parts you leave out. |
| `batchJobs.backfill` | `zilliz.api.batchJobs.backfill` | `destructive` | Fill new fields of a collection from files. It is billed. |
| `batchJobs.cancel` | `zilliz.api.batchJobs.cancel` | `destructive` | Cancel a batch job. |
| `batchJobs.cluster` | `zilliz.api.batchJobs.cluster` | `destructive` | Group the vectors in files into clusters. It is billed. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `batchJobs.dedupeByKey` | `zilliz.api.batchJobs.dedupeByKey` | `destructive` | Remove rows with the same primary key from files. It is billed. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `batchJobs.dedupeByVector` | `zilliz.api.batchJobs.dedupeByVector` | `destructive` | Remove rows with nearly the same vector from files. It is billed. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `batchJobs.exactSearch` | `zilliz.api.batchJobs.exactSearch` | `destructive` | Run an exact search over the vectors in files. It is billed. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `batchJobs.findAnomalies` | `zilliz.api.batchJobs.findAnomalies` | `destructive` | Find the rows in files whose vectors stand out. It is billed. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `batchJobs.get` | `zilliz.api.batchJobs.get` | `read` | Get one batch job with its state and result. |
| `batchJobs.list` | `zilliz.api.batchJobs.list` | `read` | List batch jobs. Batch jobs have to be turned on for your organization by Zilliz. |
| `batchJobs.listLogs` | `zilliz.api.batchJobs.listLogs` | `read` | Read the log of a PySpark job. |
| `batchJobs.precheckBackfill` | `zilliz.api.batchJobs.precheckBackfill` | `destructive` | Check whether files can fill new fields of a collection. It runs as a billed job. |
| `batchJobs.runPyspark` | `zilliz.api.batchJobs.runPyspark` | `destructive` | Run your own PySpark code on Zilliz's compute. It is billed and can change the data it reaches. output.writeMode OVERWRITE replaces the files that are already at the output path. |
| `cloudRoles.create` | `zilliz.api.cloudRoles.create` | `destructive` | Create a project role from policies. |
| `cloudRoles.get` | `zilliz.api.cloudRoles.get` | `read` | Get one role with its policies. |
| `cloudRoles.list` | `zilliz.api.cloudRoles.list` | `read` | List organization and project roles. |
| `cloudRoles.listPrincipals` | `zilliz.api.cloudRoles.listPrincipals` | `read` | List who has a role. |
| `cloudRoles.remove` | `zilliz.api.cloudRoles.remove` | `destructive` | Delete a project role. |
| `cloudRoles.replace` | `zilliz.api.cloudRoles.replace` | `destructive` | Replace a project role's policies. Everyone who has it gains or loses them. |
| `clusters.createDedicated` | `zilliz.api.clusters.createDedicated` | `destructive` | Create a dedicated cluster, billed by its size while it runs. The reply holds its admin password once. |
| `clusters.createFree` | `zilliz.api.clusters.createFree` | `destructive` | Create a free cluster. The reply holds its admin password once. |
| `clusters.createServerless` | `zilliz.api.clusters.createServerless` | `destructive` | Create a serverless cluster, billed by use. The reply holds its admin password once. |
| `clusters.get` | `zilliz.api.clusters.get` | `read` | Get one cluster with its size, status and endpoint. |
| `clusters.getLabels` | `zilliz.api.clusters.getLabels` | `read` | Read a cluster's labels. |
| `clusters.list` | `zilliz.api.clusters.list` | `read` | List clusters with their plan, region, status and endpoint. |
| `clusters.listVersions` | `zilliz.api.clusters.listVersions` | `read` | List the versions a new or restored cluster can run. |
| `clusters.remove` | `zilliz.api.clusters.remove` | `destructive` | Delete a cluster with all its data. |
| `clusters.replaceLabels` | `zilliz.api.clusters.replaceLabels` | `write` | Set a cluster's labels to exactly these. Labels you leave out are removed. |
| `clusters.resize` | `zilliz.api.clusters.resize` | `destructive` | Change a cluster's size, replicas or autoscaling. This changes the bill. An empty autoscaling.cu or autoscaling.replica turns that autoscaling off. |
| `clusters.resume` | `zilliz.api.clusters.resume` | `destructive` | Start a suspended cluster. Billing for compute starts again. |
| `clusters.suspend` | `zilliz.api.clusters.suspend` | `destructive` | Suspend a dedicated cluster. Clients can't reach it until clusters.resume. Storage is still billed. |
| `clusters.update` | `zilliz.api.clusters.update` | `destructive` | Change a cluster's name, description or whether it can be reached from the internet. Turning public access off cuts clients off. |
| `collections.addField` | `zilliz.api.collections.addField` | `destructive` | Add a field to a collection. Existing rows get its default or null. |
| `collections.addFunction` | `zilliz.api.collections.addFunction` | `destructive` | Add a function to a collection, such as BM25 or a text embedding model. |
| `collections.addFunctionField` | `zilliz.api.collections.addFunctionField` | `destructive` | Add a function together with the field it fills. |
| `collections.addStructField` | `zilliz.api.collections.addStructField` | `destructive` | Add a field that holds a list of records to a collection. |
| `collections.analyzeText` | `zilliz.api.collections.analyzeText` | `read` | See how an analyzer splits a text into tokens. |
| `collections.compact` | `zilliz.api.collections.compact` | `destructive` | Merge small segments of a collection and clear out deleted rows. It uses the cluster's compute. |
| `collections.create` | `zilliz.api.collections.create` | `write` | Create a collection, either quickly from a dimension or with your own fields and indexes. |
| `collections.exists` | `zilliz.api.collections.exists` | `read` | Check whether a collection exists. |
| `collections.flush` | `zilliz.api.collections.flush` | `write` | Write the newest rows of a collection to storage now. |
| `collections.get` | `zilliz.api.collections.get` | `read` | Get one collection with its fields, indexes and settings. |
| `collections.getCompactionState` | `zilliz.api.collections.getCompactionState` | `read` | See how far a compaction is. |
| `collections.getLoadState` | `zilliz.api.collections.getLoadState` | `read` | See whether a collection is loaded and can be searched. |
| `collections.getStats` | `zilliz.api.collections.getStats` | `read` | Count the rows of a collection. |
| `collections.list` | `zilliz.api.collections.list` | `read` | List the collections of the connected cluster. |
| `collections.load` | `zilliz.api.collections.load` | `destructive` | Load a collection into memory so it can be searched. It uses the cluster's compute. |
| `collections.refreshLoad` | `zilliz.api.collections.refreshLoad` | `destructive` | Load new data of a collection that is already loaded. |
| `collections.release` | `zilliz.api.collections.release` | `destructive` | Take a whole collection out of memory. Searches on it fail until collections.load. For some partitions, use partitions.release. |
| `collections.remove` | `zilliz.api.collections.remove` | `destructive` | Delete a collection with all its data. This can't be undone. |
| `collections.removeField` | `zilliz.api.collections.removeField` | `destructive` | Delete a field from a collection with its data. This can't be undone. |
| `collections.removeFunction` | `zilliz.api.collections.removeFunction` | `destructive` | Delete a function from a collection. The field it filled stays. |
| `collections.removeFunctionField` | `zilliz.api.collections.removeFunctionField` | `destructive` | Delete a function together with the field it filled. |
| `collections.removeProperties` | `zilliz.api.collections.removeProperties` | `destructive` | Set settings of a collection back to their defaults. |
| `collections.rename` | `zilliz.api.collections.rename` | `destructive` | Rename a collection or move it to another database. Clients that use the old name fail. For a collection outside the default database, give newDbName as well, or it could move. |
| `collections.truncate` | `zilliz.api.collections.truncate` | `destructive` | Delete every row of a collection, in all partitions, and keep its settings. This can't be undone. |
| `collections.updateField` | `zilliz.api.collections.updateField` | `destructive` | Change settings of a field, such as its maximum length. |
| `collections.updateFunction` | `zilliz.api.collections.updateFunction` | `destructive` | Change a function of a collection. |
| `collections.updateProperties` | `zilliz.api.collections.updateProperties` | `destructive` | Change settings of a collection, such as how long rows are kept or memory mapping. A shorter time to live deletes older rows. |
| `databaseRoles.create` | `zilliz.api.databaseRoles.create` | `write` | Create an empty role in the cluster. |
| `databaseRoles.get` | `zilliz.api.databaseRoles.get` | `read` | Get one role of the cluster with its privileges. |
| `databaseRoles.grant` | `zilliz.api.databaseRoles.grant` | `destructive` | Give a cluster role a privilege or privilege group on a collection. |
| `databaseRoles.list` | `zilliz.api.databaseRoles.list` | `read` | List the roles of the connected cluster. |
| `databaseRoles.remove` | `zilliz.api.databaseRoles.remove` | `destructive` | Delete a cluster role. force also deletes one that still has privileges. |
| `databaseRoles.revoke` | `zilliz.api.databaseRoles.revoke` | `destructive` | Take a privilege or privilege group from a cluster role. |
| `databaseRoles.update` | `zilliz.api.databaseRoles.update` | `write` | Change the description of a cluster role. |
| `databases.create` | `zilliz.api.databases.create` | `write` | Create a database in a dedicated cluster. |
| `databases.get` | `zilliz.api.databases.get` | `read` | Get one database with its settings. |
| `databases.list` | `zilliz.api.databases.list` | `read` | List the databases of the connected cluster. |
| `databases.remove` | `zilliz.api.databases.remove` | `destructive` | Delete an empty database. |
| `databases.removeProperties` | `zilliz.api.databases.removeProperties` | `destructive` | Set settings of a database back to their defaults. |
| `databases.updateProperties` | `zilliz.api.databases.updateProperties` | `destructive` | Change settings of a database, such as its limits. |
| `databaseUsers.create` | `zilliz.api.databaseUsers.create` | `destructive` | Create a user of the cluster with a password. |
| `databaseUsers.get` | `zilliz.api.databaseUsers.get` | `read` | Get one user of the cluster with their roles. |
| `databaseUsers.grantRole` | `zilliz.api.databaseUsers.grantRole` | `destructive` | Give a cluster user a role. |
| `databaseUsers.list` | `zilliz.api.databaseUsers.list` | `read` | List the users of the connected cluster. |
| `databaseUsers.remove` | `zilliz.api.databaseUsers.remove` | `destructive` | Delete a cluster user. |
| `databaseUsers.revokeRole` | `zilliz.api.databaseUsers.revokeRole` | `destructive` | Take a role from a cluster user. |
| `databaseUsers.setPassword` | `zilliz.api.databaseUsers.setPassword` | `destructive` | Change the password of a cluster user. Clients with the old one can't sign in. |
| `encryptionKeys.create` | `zilliz.api.encryptionKeys.create` | `destructive` | Let Zilliz use one of your own encryption keys. |
| `encryptionKeys.get` | `zilliz.api.encryptionKeys.get` | `read` | Get one of your own encryption keys. |
| `encryptionKeys.list` | `zilliz.api.encryptionKeys.list` | `read` | List your own encryption keys that Zilliz may use. |
| `encryptionKeys.remove` | `zilliz.api.encryptionKeys.remove` | `destructive` | Remove one of your own encryption keys. |
| `encryptionKeys.validate` | `zilliz.api.encryptionKeys.validate` | `read` | Check that Zilliz can use one of your own encryption keys. |
| `externalCollections.getJob` | `zilliz.api.externalCollections.getJob` | `read` | See how far a refresh is. |
| `externalCollections.listJobs` | `zilliz.api.externalCollections.listJobs` | `read` | List refresh jobs. |
| `externalCollections.refresh` | `zilliz.api.externalCollections.refresh` | `destructive` | Read a collection's outside source again, or point it at another one. |
| `globalClusters.addSecondaries` | `zilliz.api.globalClusters.addSecondaries` | `destructive` | Add copies of a global cluster in other regions, which are billed. |
| `globalClusters.convert` | `zilliz.api.globalClusters.convert` | `destructive` | Turn a cluster into a global one with copies in other regions, which are billed. |
| `globalClusters.create` | `zilliz.api.globalClusters.create` | `destructive` | Create a global cluster, billed in every region. The reply holds its admin password once. |
| `globalClusters.failover` | `zilliz.api.globalClusters.failover` | `destructive` | Make another region the primary one right away. Newest writes can be lost. |
| `globalClusters.get` | `zilliz.api.globalClusters.get` | `read` | Get one global cluster with its members. |
| `globalClusters.getReplicationLag` | `zilliz.api.globalClusters.getReplicationLag` | `read` | See how far the other regions are behind. |
| `globalClusters.list` | `zilliz.api.globalClusters.list` | `read` | List global clusters, which copy data between regions. |
| `globalClusters.listRegions` | `zilliz.api.globalClusters.listRegions` | `read` | List the regions a global cluster can use. |
| `globalClusters.removeEndpoint` | `zilliz.api.globalClusters.removeEndpoint` | `destructive` | Remove the shared endpoint of a global cluster. Clients that use it fail. |
| `globalClusters.removeMember` | `zilliz.api.globalClusters.removeMember` | `destructive` | Delete one member of a global cluster. |
| `globalClusters.resize` | `zilliz.api.globalClusters.resize` | `destructive` | Change the size of a global cluster. This changes the bill. |
| `globalClusters.switchover` | `zilliz.api.globalClusters.switchover` | `destructive` | Make another region the primary one, after it has caught up. |
| `imports.create` | `zilliz.api.imports.create` | `destructive` | Load files from a volume or your own cloud storage into a collection of the cluster you name. It doesn't check for primary keys that exist. Send idempotencyKey, so repeating the call within a day can't start a second job. |
| `imports.get` | `zilliz.api.imports.get` | `read` | See how far an import is and why it failed. Pass the clusterId it was started with. |
| `imports.list` | `zilliz.api.imports.list` | `read` | List the import jobs of a cluster. Pass clusterId, or projectId with regionId for on-demand clusters. |
| `indexes.create` | `zilliz.api.indexes.create` | `destructive` | Build an index on a field. It uses the cluster's compute. |
| `indexes.get` | `zilliz.api.indexes.get` | `read` | Get one index with its type and progress. |
| `indexes.list` | `zilliz.api.indexes.list` | `read` | List the indexes of a collection. |
| `indexes.remove` | `zilliz.api.indexes.remove` | `destructive` | Delete an index. A vector field needs one before its collection can be loaded. |
| `indexes.removeProperties` | `zilliz.api.indexes.removeProperties` | `destructive` | Set settings of an index back to their defaults. |
| `indexes.updateProperties` | `zilliz.api.indexes.updateProperties` | `destructive` | Change settings of an index, such as memory mapping. |
| `invoices.download` | `zilliz.api.invoices.download` | `read` | Download an invoice as a PDF. |
| `invoices.get` | `zilliz.api.invoices.get` | `read` | Get one invoice. |
| `invoices.list` | `zilliz.api.invoices.list` | `read` | List invoices. |
| `invoices.queryUsage` | `zilliz.api.invoices.queryUsage` | `read` | Read the daily usage and cost of the organization. |
| `jobs.get` | `zilliz.api.jobs.get` | `read` | See how far a backup, restore or other long job is. |
| `metrics.export` | `zilliz.api.metrics.export` | `read` | Read a cluster's current metrics as Prometheus text. |
| `metrics.query` | `zilliz.api.metrics.query` | `read` | Read a cluster's metrics over a period, such as request rate or latency. |
| `modelIntegrations.create` | `zilliz.api.modelIntegrations.create` | `destructive` | Save an AI model provider and its key, so functions can use it. Its use is billed to that key. |
| `modelIntegrations.get` | `zilliz.api.modelIntegrations.get` | `read` | Get one AI model provider. Its key is left out. |
| `modelIntegrations.list` | `zilliz.api.modelIntegrations.list` | `read` | List the AI model providers that functions can use. Their keys are left out. |
| `modelIntegrations.remove` | `zilliz.api.modelIntegrations.remove` | `destructive` | Delete an AI model provider. Functions that use it fail. |
| `modelIntegrations.update` | `zilliz.api.modelIntegrations.update` | `destructive` | Change an AI model provider's name, description or key. |
| `modelIntegrations.validate` | `zilliz.api.modelIntegrations.validate` | `read` | Check that an AI model provider accepts a key. |
| `onDemand.create` | `zilliz.api.onDemand.create` | `destructive` | Create an on-demand cluster, billed while it runs. Its data can't be searched through this connection, which reaches the saved cluster only. |
| `onDemand.enable` | `zilliz.api.onDemand.enable` | `destructive` | Turn on-demand compute on for a project and region. |
| `onDemand.get` | `zilliz.api.onDemand.get` | `read` | Get one on-demand cluster. |
| `onDemand.getStatus` | `zilliz.api.onDemand.getStatus` | `read` | See whether on-demand compute is on for a project and region. |
| `onDemand.list` | `zilliz.api.onDemand.list` | `read` | List on-demand clusters. |
| `onDemand.remove` | `zilliz.api.onDemand.remove` | `destructive` | Delete an on-demand cluster. |
| `onDemand.update` | `zilliz.api.onDemand.update` | `destructive` | Change an on-demand cluster's name, size or when it suspends itself. |
| `partitions.create` | `zilliz.api.partitions.create` | `write` | Create a partition in a collection. |
| `partitions.exists` | `zilliz.api.partitions.exists` | `read` | Check whether a partition exists. |
| `partitions.getStats` | `zilliz.api.partitions.getStats` | `read` | Count the rows of a partition. |
| `partitions.list` | `zilliz.api.partitions.list` | `read` | List the partitions of a collection. |
| `partitions.load` | `zilliz.api.partitions.load` | `destructive` | Load partitions into memory so they can be searched. |
| `partitions.release` | `zilliz.api.partitions.release` | `destructive` | Take partitions out of memory. Searches on them fail until they are loaded. |
| `partitions.remove` | `zilliz.api.partitions.remove` | `destructive` | Delete a partition with all its data. This can't be undone. |
| `privateEndpoints.allowAccount` | `zilliz.api.privateEndpoints.allowAccount` | `destructive` | Let a cloud account make private connections to a project. |
| `privateEndpoints.create` | `zilliz.api.privateEndpoints.create` | `destructive` | Accept a private connection to a project's clusters. |
| `privateEndpoints.list` | `zilliz.api.privateEndpoints.list` | `read` | List the private connections of a project. |
| `privateEndpoints.listServices` | `zilliz.api.privateEndpoints.listServices` | `read` | List the services that private connections use. |
| `privateEndpoints.remove` | `zilliz.api.privateEndpoints.remove` | `destructive` | Remove a private connection. Clients behind it lose their access. |
| `privilegeGroups.add` | `zilliz.api.privilegeGroups.add` | `destructive` | Add privileges to a group. Every role that has the group gets them. |
| `privilegeGroups.create` | `zilliz.api.privilegeGroups.create` | `write` | Create an empty privilege group. Fill it with privilegeGroups.add. |
| `privilegeGroups.list` | `zilliz.api.privilegeGroups.list` | `read` | List privilege groups of the connected cluster. |
| `privilegeGroups.remove` | `zilliz.api.privilegeGroups.remove` | `destructive` | Delete a whole privilege group. To take out single privileges, use privilegeGroups.removePrivileges. |
| `privilegeGroups.removePrivileges` | `zilliz.api.privilegeGroups.removePrivileges` | `destructive` | Take privileges out of a group. Every role that has the group loses them. |
| `projects.addRegions` | `zilliz.api.projects.addRegions` | `destructive` | Let a project use more cloud regions. |
| `projects.create` | `zilliz.api.projects.create` | `destructive` | Create a project on a plan, which decides what its clusters cost. |
| `projects.get` | `zilliz.api.projects.get` | `read` | Get one project. |
| `projects.list` | `zilliz.api.projects.list` | `read` | List projects with their plan. |
| `projects.remove` | `zilliz.api.projects.remove` | `destructive` | Delete a project. |
| `projects.removeRegion` | `zilliz.api.projects.removeRegion` | `destructive` | Take a cloud region away from a project. |
| `projects.update` | `zilliz.api.projects.update` | `write` | Change a project's name or description. |
| `projects.upgradePlan` | `zilliz.api.projects.upgradePlan` | `destructive` | Move a project to a higher plan. This raises the bill. |
| `regions.list` | `zilliz.api.regions.list` | `read` | List the cloud regions a cluster can run in. |
| `regions.listClouds` | `zilliz.api.regions.listClouds` | `read` | List the cloud providers Zilliz runs on. |
| `serviceAccounts.assignProject` | `zilliz.api.serviceAccounts.assignProject` | `destructive` | Give a service account access to a project. |
| `serviceAccounts.create` | `zilliz.api.serviceAccounts.create` | `destructive` | Create a service account with its roles. Then make its key with serviceAccounts.createKey. |
| `serviceAccounts.createInProject` | `zilliz.api.serviceAccounts.createInProject` | `destructive` | Create a service account that belongs to one project. |
| `serviceAccounts.createKey` | `zilliz.api.serviceAccounts.createKey` | `destructive` | Create an API key for a service account. The reply holds the key once. |
| `serviceAccounts.get` | `zilliz.api.serviceAccounts.get` | `read` | Get one service account with its projects and roles. |
| `serviceAccounts.getKey` | `zilliz.api.serviceAccounts.getKey` | `read` | Get one API key's settings. The key itself is never shown. |
| `serviceAccounts.list` | `zilliz.api.serviceAccounts.list` | `read` | List service accounts. |
| `serviceAccounts.listKeys` | `zilliz.api.serviceAccounts.listKeys` | `read` | List a service account's API keys. The keys themselves are never shown. |
| `serviceAccounts.remove` | `zilliz.api.serviceAccounts.remove` | `destructive` | Delete a service account. Everything that uses its keys stops working. |
| `serviceAccounts.removeKey` | `zilliz.api.serviceAccounts.removeKey` | `destructive` | Delete an API key. Everything that uses it stops working. |
| `serviceAccounts.replaceAccess` | `zilliz.api.serviceAccounts.replaceAccess` | `destructive` | Set a service account's access to exactly this: one organization role, or a list of projects. Everything else is taken away, and an empty list takes away all of it. |
| `serviceAccounts.unassignProject` | `zilliz.api.serviceAccounts.unassignProject` | `destructive` | Take a service account's access to a project away. |
| `serviceAccounts.update` | `zilliz.api.serviceAccounts.update` | `destructive` | Change a service account's name or description, or turn it on or off. Its keys stop working while it is off. |
| `serviceAccounts.updateKey` | `zilliz.api.serviceAccounts.updateKey` | `write` | Change an API key's name or description. |
| `serviceAccounts.updateProjectRoles` | `zilliz.api.serviceAccounts.updateProjectRoles` | `destructive` | Set what a service account can do in a project. |
| `snapshots.export` | `zilliz.api.snapshots.export` | `destructive` | Copy a snapshot of a collection to your own storage. |
| `snapshots.getJob` | `zilliz.api.snapshots.getJob` | `read` | See how far a snapshot restore is. |
| `snapshots.listJobs` | `zilliz.api.snapshots.listJobs` | `read` | List snapshot restore jobs. |
| `snapshots.restore` | `zilliz.api.snapshots.restore` | `destructive` | Create a collection from a snapshot in your own storage. |
| `storageIntegrations.create` | `zilliz.api.storageIntegrations.create` | `destructive` | Let Zilliz reach a bucket in your own cloud account. |
| `storageIntegrations.get` | `zilliz.api.storageIntegrations.get` | `read` | Get one link to your own cloud storage. |
| `storageIntegrations.list` | `zilliz.api.storageIntegrations.list` | `read` | List the links to your own cloud storage. |
| `storageIntegrations.remove` | `zilliz.api.storageIntegrations.remove` | `destructive` | Delete a link to your own cloud storage. |
| `storageIntegrations.validate` | `zilliz.api.storageIntegrations.validate` | `read` | Check that Zilliz can reach a bucket before you link it. |
| `vectors.get` | `zilliz.api.vectors.get` | `read` | Get rows by their primary keys. |
| `vectors.hybridSearch` | `zilliz.api.vectors.hybridSearch` | `read` | Search several vector fields at once and merge the results with a rerank strategy. |
| `vectors.insert` | `zilliz.api.vectors.insert` | `write` | Add rows to a collection. It doesn't check for primary keys that exist: use vectors.upsert to replace rows. |
| `vectors.query` | `zilliz.api.vectors.query` | `read` | Find rows by a filter, without vectors. Uses limit and offset. |
| `vectors.remove` | `zilliz.api.vectors.remove` | `destructive` | Delete every row that matches a filter, such as `id in [1,2]`. It works on one partition when you give partitionName, and on all of them when you don't. This can't be undone. Check the match with vectors.query first. |
| `vectors.search` | `zilliz.api.vectors.search` | `read` | Find the rows whose vectors are nearest to yours, with an optional filter. |
| `vectors.upsert` | `zilliz.api.vectors.upsert` | `destructive` | Add rows, or replace the ones with the same primary key as a whole. With partialUpdate true, only the fields you send change. |
| `volumes.create` | `zilliz.api.volumes.create` | `destructive` | Create a volume. Its storage is billed. |
| `volumes.get` | `zilliz.api.volumes.get` | `read` | Get one volume. |
| `volumes.getDownloadLink` | `zilliz.api.volumes.getDownloadLink` | `read` | Get a link that opens one file of a volume for a short time. |
| `volumes.list` | `zilliz.api.volumes.list` | `read` | List volumes, storage for files to import. |
| `volumes.listFiles` | `zilliz.api.volumes.listFiles` | `read` | List the files in a volume. Pass continuationToken for the next page. |
| `volumes.remove` | `zilliz.api.volumes.remove` | `destructive` | Delete a volume. |
| `volumes.removeFiles` | `zilliz.api.volumes.removeFiles` | `destructive` | Delete one file of a volume (dir false), or a folder with everything in it (dir true). This can't be undone. |
| `volumes.update` | `zilliz.api.volumes.update` | `write` | Change a volume's description. |

## Auth

In the Zilliz Cloud console, open API Keys and copy a key. Then open your cluster and copy its public endpoint from the Connect panel.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zilliz

## License

Apache-2.0
