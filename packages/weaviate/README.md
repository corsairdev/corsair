# @corsair-dev/weaviate

Query Weaviate collections, manage objects and schemas, and administer tenants, roles, backups and replication.

## Install

```bash
pnpm add @corsair-dev/weaviate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aggregate.aggregate` | `weaviate.api.aggregate.aggregate` | `read` | Aggregate over a collection |
| `aliases.create` | `weaviate.api.aliases.create` | `write` | Create a new alias |
| `aliases.delete` | `weaviate.api.aliases.delete` | `destructive` | Delete an alias |
| `aliases.get` | `weaviate.api.aliases.get` | `read` | List aliases |
| `aliases.getAlias` | `weaviate.api.aliases.getAlias` | `read` | Get an alias |
| `aliases.update` | `weaviate.api.aliases.update` | `destructive` | Update an alias |
| `authz.addPermissions` | `weaviate.api.authz.addPermissions` | `destructive` | Add permissions to a role |
| `authz.assignRoleToGroup` | `weaviate.api.authz.assignRoleToGroup` | `destructive` | Assign a role to a group |
| `authz.assignRoleToUser` | `weaviate.api.authz.assignRoleToUser` | `destructive` | Assign a role to a user |
| `authz.createRole` | `weaviate.api.authz.createRole` | `write` | Create new role |
| `authz.deleteRole` | `weaviate.api.authz.deleteRole` | `destructive` | Delete a role |
| `authz.getGroups` | `weaviate.api.authz.getGroups` | `read` | List all groups of a specific type |
| `authz.getGroupsForRole` | `weaviate.api.authz.getGroupsForRole` | `read` | Get groups that have a specific role assigned |
| `authz.getRole` | `weaviate.api.authz.getRole` | `read` | Get a role |
| `authz.getRoles` | `weaviate.api.authz.getRoles` | `read` | Get all roles |
| `authz.getRolesForGroup` | `weaviate.api.authz.getRolesForGroup` | `read` | Get roles assigned to a specific group |
| `authz.getRolesForUser` | `weaviate.api.authz.getRolesForUser` | `read` | Get roles assigned to a user |
| `authz.getUsersForRole` | `weaviate.api.authz.getUsersForRole` | `read` | Get users assigned to a role |
| `authz.hasPermission` | `weaviate.api.authz.hasPermission` | `read` | Check whether a role possesses a permission |
| `authz.removePermissions` | `weaviate.api.authz.removePermissions` | `destructive` | Remove permissions from a role |
| `authz.revokeRoleFromGroup` | `weaviate.api.authz.revokeRoleFromGroup` | `destructive` | Revoke a role from a group |
| `authz.revokeRoleFromUser` | `weaviate.api.authz.revokeRoleFromUser` | `destructive` | Revoke a role from a user |
| `backups.cancel` | `weaviate.api.backups.cancel` | `destructive` | Cancel a backup |
| `backups.create` | `weaviate.api.backups.create` | `destructive` | Create a backup |
| `backups.createStatus` | `weaviate.api.backups.createStatus` | `read` | Get backup creation status |
| `backups.list` | `weaviate.api.backups.list` | `read` | List all created backups |
| `backups.restore` | `weaviate.api.backups.restore` | `destructive` | Restore from a backup |
| `backups.restoreCancel` | `weaviate.api.backups.restoreCancel` | `destructive` | Cancel a backup restoration |
| `backups.restoreStatus` | `weaviate.api.backups.restoreStatus` | `read` | Get backup restoration status |
| `batch.objectsCreate` | `weaviate.api.batch.objectsCreate` | `destructive` | Create objects in batch |
| `batch.objectsDelete` | `weaviate.api.batch.objectsDelete` | `destructive` | Delete objects in batch |
| `batch.referencesCreate` | `weaviate.api.batch.referencesCreate` | `destructive` | Create cross-references in bulk |
| `classifications.get` | `weaviate.api.classifications.get` | `read` | Get classification status |
| `classifications.post` | `weaviate.api.classifications.post` | `destructive` | Start a classification |
| `cluster.getStatistics` | `weaviate.api.cluster.getStatistics` | `read` | Get cluster statistics |
| `distributedTasks.get` | `weaviate.api.distributedTasks.get` | `read` | Lists all distributed tasks in the cluster |
| `export.cancel` | `weaviate.api.export.cancel` | `destructive` | Cancel an export |
| `export.create` | `weaviate.api.export.create` | `destructive` | Start a new export |
| `export.status` | `weaviate.api.export.status` | `read` | Get export status |
| `graphql.batch` | `weaviate.api.graphql.batch` | `destructive` | Perform batched GraphQL queries |
| `graphql.post` | `weaviate.api.graphql.post` | `destructive` | Perform a GraphQL query |
| `meta.get` | `weaviate.api.meta.get` | `read` | Get instance metadata |
| `namespaces.createNamespace` | `weaviate.api.namespaces.createNamespace` | `write` | Create a new namespace |
| `namespaces.deleteNamespace` | `weaviate.api.namespaces.deleteNamespace` | `destructive` | Delete a namespace |
| `namespaces.getNamespace` | `weaviate.api.namespaces.getNamespace` | `read` | Get a namespace |
| `namespaces.listNamespaces` | `weaviate.api.namespaces.listNamespaces` | `read` | List namespaces |
| `namespaces.resumeNamespace` | `weaviate.api.namespaces.resumeNamespace` | `write` | Resume a namespace |
| `namespaces.suspendNamespace` | `weaviate.api.namespaces.suspendNamespace` | `destructive` | Suspend a namespace |
| `namespaces.updateNamespace` | `weaviate.api.namespaces.updateNamespace` | `destructive` | Update a namespace |
| `nodes.get` | `weaviate.api.nodes.get` | `read` | Get node status |
| `nodes.getClass` | `weaviate.api.nodes.getClass` | `read` | Get node status by collection |
| `objects.classDelete` | `weaviate.api.objects.classDelete` | `destructive` | Delete an object |
| `objects.classGet` | `weaviate.api.objects.classGet` | `read` | Get an object |
| `objects.classPatch` | `weaviate.api.objects.classPatch` | `write` | Patch an object |
| `objects.classPut` | `weaviate.api.objects.classPut` | `destructive` | Replace an object |
| `objects.classReferencesCreate` | `weaviate.api.objects.classReferencesCreate` | `write` | Add an object reference |
| `objects.classReferencesDelete` | `weaviate.api.objects.classReferencesDelete` | `destructive` | Delete an object reference |
| `objects.classReferencesPut` | `weaviate.api.objects.classReferencesPut` | `destructive` | Replace object references |
| `objects.create` | `weaviate.api.objects.create` | `write` | Create an object |
| `objects.list` | `weaviate.api.objects.list` | `read` | List objects |
| `objects.validate` | `weaviate.api.objects.validate` | `read` | Validate an object |
| `replication.applyReplicationScalePlan` | `weaviate.api.replication.applyReplicationScalePlan` | `destructive` | Apply replication scaling plan |
| `replication.cancelReplication` | `weaviate.api.replication.cancelReplication` | `destructive` | Cancel a replication operation |
| `replication.createRebalancePlan` | `weaviate.api.replication.createRebalancePlan` | `destructive` | Create a rebalance plan |
| `replication.deleteAllReplications` | `weaviate.api.replication.deleteAllReplications` | `destructive` | Delete all replication operations |
| `replication.deleteRebalancePlan` | `weaviate.api.replication.deleteRebalancePlan` | `destructive` | Delete the rebalance plan |
| `replication.deleteReplication` | `weaviate.api.replication.deleteReplication` | `destructive` | Delete a replication operation |
| `replication.forceDeleteReplications` | `weaviate.api.replication.forceDeleteReplications` | `destructive` | Force delete replication operations |
| `replication.getCollectionShardingState` | `weaviate.api.replication.getCollectionShardingState` | `read` | Get sharding state |
| `replication.getRebalancePlan` | `weaviate.api.replication.getRebalancePlan` | `read` | Get the rebalance plan |
| `replication.getReplicationScalePlan` | `weaviate.api.replication.getReplicationScalePlan` | `read` | Get replication scale plan |
| `replication.listReplication` | `weaviate.api.replication.listReplication` | `read` | List replication operations |
| `replication.replicate` | `weaviate.api.replication.replicate` | `destructive` | Initiate a replica movement |
| `replication.replicationDetails` | `weaviate.api.replication.replicationDetails` | `read` | Retrieve a replication operation |
| `replication.stopRebalancePlan` | `weaviate.api.replication.stopRebalancePlan` | `destructive` | Stop the rebalance plan |
| `schema.dump` | `weaviate.api.schema.dump` | `read` | Get all collection definitions |
| `schema.objectsCreate` | `weaviate.api.schema.objectsCreate` | `write` | Create a new collection |
| `schema.objectsDelete` | `weaviate.api.schema.objectsDelete` | `destructive` | Delete a collection (and all associated data) |
| `schema.objectsGet` | `weaviate.api.schema.objectsGet` | `read` | Get a single collection |
| `schema.objectsIndexCancel` | `weaviate.api.schema.objectsIndexCancel` | `destructive` | Cancel the in-flight reindex task on a property's inverted index |
| `schema.objectsIndexesGet` | `weaviate.api.schema.objectsIndexesGet` | `read` | Get index status for all properties of a collection |
| `schema.objectsIndexRebuild` | `weaviate.api.schema.objectsIndexRebuild` | `destructive` | Rebuild a property's inverted index with unchanged configuration |
| `schema.objectsIndexUpsert` | `weaviate.api.schema.objectsIndexUpsert` | `destructive` | Declaratively create or migrate a property's inverted index |
| `schema.objectsPropertiesAdd` | `weaviate.api.schema.objectsPropertiesAdd` | `write` | Add a property to a collection |
| `schema.objectsPropertiesDelete` | `weaviate.api.schema.objectsPropertiesDelete` | `destructive` | Delete a property's inverted index |
| `schema.objectsPropertiesTokenize` | `weaviate.api.schema.objectsPropertiesTokenize` | `read` | Tokenize text using a property's configuration |
| `schema.objectsShardsGet` | `weaviate.api.schema.objectsShardsGet` | `read` | Get the shards status of a collection |
| `schema.objectsShardsUpdate` | `weaviate.api.schema.objectsShardsUpdate` | `destructive` | Update a shard status |
| `schema.objectsUpdate` | `weaviate.api.schema.objectsUpdate` | `destructive` | Update collection definition |
| `schema.objectsVectorsDelete` | `weaviate.api.schema.objectsVectorsDelete` | `destructive` | Delete a collection's vector index. |
| `search.bm25` | `weaviate.api.search.bm25` | `read` | Search a collection with bm25 |
| `search.hybrid` | `weaviate.api.search.hybrid` | `read` | Search a collection with hybrid |
| `search.nearObject` | `weaviate.api.search.nearObject` | `read` | Search a collection with near-object |
| `search.nearText` | `weaviate.api.search.nearText` | `read` | Search a collection with near-text |
| `search.nearVector` | `weaviate.api.search.nearVector` | `read` | Search a collection with near-vector |
| `tenants.create` | `weaviate.api.tenants.create` | `write` | Create a new tenant |
| `tenants.delete` | `weaviate.api.tenants.delete` | `destructive` | Delete tenants |
| `tenants.get` | `weaviate.api.tenants.get` | `read` | Get the list of tenants |
| `tenants.getOne` | `weaviate.api.tenants.getOne` | `read` | Get a specific tenant |
| `tenants.update` | `weaviate.api.tenants.update` | `destructive` | Update a tenant |
| `tokenize.tokenize` | `weaviate.api.tokenize.tokenize` | `read` | Tokenize text |
| `users.activateUser` | `weaviate.api.users.activateUser` | `write` | Activate a user |
| `users.deactivateUser` | `weaviate.api.users.deactivateUser` | `destructive` | Deactivate a user |
| `users.deleteUser` | `weaviate.api.users.deleteUser` | `destructive` | Delete a user |
| `users.getOwnInfo` | `weaviate.api.users.getOwnInfo` | `read` | Get current user info |
| `users.getUserInfo` | `weaviate.api.users.getUserInfo` | `read` | Get user info |
| `users.listAllUsers` | `weaviate.api.users.listAllUsers` | `read` | List all users |
| `users.setUserExpiration` | `weaviate.api.users.setUserExpiration` | `destructive` | Set a user's expiration |
| `weaviate.wellknownLiveness` | `weaviate.api.weaviate.wellknownLiveness` | `read` | Check application liveness |
| `weaviate.wellknownReadiness` | `weaviate.api.weaviate.wellknownReadiness` | `read` | Check application readiness |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/weaviate

## License

Apache-2.0
