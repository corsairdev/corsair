# @corsair-dev/opensearch

Search and manage documents, indexes, snapshots and other OpenSearch cluster resources.

## Install

```bash
pnpm add @corsair-dev/opensearch
```

AWS managed domains support Basic when fine-grained access control uses the internal user database and the access policy permits unsigned requests. IAM master users, policies requiring SigV4 and OpenSearch Serverless are unsupported.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `asynchronousSearch.delete` | `opensearch.api.asynchronousSearch.delete` | `destructive` | Deletes any responses from an asynchronous search. |
| `asynchronousSearch.get` | `opensearch.api.asynchronousSearch.get` | `read` | Gets partial responses from an asynchronous search. |
| `asynchronousSearch.search` | `opensearch.api.asynchronousSearch.search` | `write` | Performs an asynchronous search. |
| `asynchronousSearch.stats` | `opensearch.api.asynchronousSearch.stats` | `read` | Monitors any asynchronous searches that are `running`, `completed`, or `persisted`. |
| `blockCache.prune` | `opensearch.api.blockCache.prune` | `destructive` | Clears all registered block caches on warm nodes. |
| `cat.aliases` | `opensearch.api.cat.aliases` | `read` | Shows information about aliases currently configured to indexes, including filter and routing information. |
| `cat.allocation` | `opensearch.api.cat.allocation` | `read` | Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using. |
| `cat.allPitSegments` | `opensearch.api.cat.allPitSegments` | `read` | Lists all active CAT point-in-time segments. |
| `cat.clusterManager` | `opensearch.api.cat.clusterManager` | `read` | Returns information about the cluster-manager node. |
| `cat.count` | `opensearch.api.cat.count` | `read` | Provides quick access to the document count of the entire cluster or of an individual index. |
| `cat.fielddata` | `opensearch.api.cat.fielddata` | `read` | Shows how much heap memory is currently being used by field data on every data node in the cluster. |
| `cat.health` | `opensearch.api.cat.health` | `read` | Returns a concise representation of the cluster health. |
| `cat.indices` | `opensearch.api.cat.indices` | `read` | Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on. |
| `cat.nodeattrs` | `opensearch.api.cat.nodeattrs` | `read` | Returns information about custom node attributes. |
| `cat.nodes` | `opensearch.api.cat.nodes` | `read` | Returns basic statistics about the performance of cluster nodes. |
| `cat.pendingTasks` | `opensearch.api.cat.pendingTasks` | `read` | Returns a concise representation of the cluster's pending tasks. |
| `cat.plugins` | `opensearch.api.cat.plugins` | `read` | Returns information about the names, components, and versions of the installed plugins. |
| `cat.recovery` | `opensearch.api.cat.recovery` | `read` | Returns all completed and ongoing index and shard recoveries. |
| `cat.repositories` | `opensearch.api.cat.repositories` | `read` | Returns information about all snapshot repositories for a cluster. |
| `cat.segmentReplication` | `opensearch.api.cat.segmentReplication` | `read` | Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. |
| `cat.segments` | `opensearch.api.cat.segments` | `read` | Provides low-level information about the segments in the shards of an index. |
| `cat.shards` | `opensearch.api.cat.shards` | `read` | Lists the states of all primary and replica shards and how they are distributed. |
| `cat.snapshots` | `opensearch.api.cat.snapshots` | `read` | Lists all of the snapshots stored in a specific repository. |
| `cat.tasks` | `opensearch.api.cat.tasks` | `read` | Lists the progress of all tasks currently running on the cluster. |
| `cat.templates` | `opensearch.api.cat.templates` | `read` | Lists the names, patterns, order numbers, and version numbers of index templates. |
| `cat.threadPool` | `opensearch.api.cat.threadPool` | `read` | Returns cluster-wide thread pool statistics per node. |
| `cluster.allocationExplain` | `opensearch.api.cluster.allocationExplain` | `read` | Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node. |
| `cluster.deleteComponentTemplate` | `opensearch.api.cluster.deleteComponentTemplate` | `destructive` | Deletes a component template. |
| `cluster.deleteDecommissionAwareness` | `opensearch.api.cluster.deleteDecommissionAwareness` | `destructive` | Recommissions a decommissioned zone. |
| `cluster.deleteVotingConfigExclusions` | `opensearch.api.cluster.deleteVotingConfigExclusions` | `destructive` | Clears any cluster voting configuration exclusions. |
| `cluster.deleteWeightedRouting` | `opensearch.api.cluster.deleteWeightedRouting` | `destructive` | Delete weighted shard routing weights. |
| `cluster.describeSettings` | `opensearch.api.cluster.describeSettings` | `read` | Returns the definition of each requested cluster setting: whether it is dynamic, its declared default, its value type and bounds, and its description. Accepts exact setting names and prefixes ending in `.*`. Does not return configured values. |
| `cluster.existsComponentTemplate` | `opensearch.api.cluster.existsComponentTemplate` | `read` | Returns information about whether a particular component template exist. |
| `cluster.getComponentTemplate` | `opensearch.api.cluster.getComponentTemplate` | `read` | Returns one or more component templates. |
| `cluster.getDecommissionAwareness` | `opensearch.api.cluster.getDecommissionAwareness` | `read` | Retrieves the decommission status for all zones. |
| `cluster.getDeployment` | `opensearch.api.cluster.getDeployment` | `read` | Returns current cluster deployments, optionally filtered by deployment ID. A missing or finished deployment ID returns an empty deployments object. |
| `cluster.getSettings` | `opensearch.api.cluster.getSettings` | `read` | Returns cluster settings. |
| `cluster.getWeightedRouting` | `opensearch.api.cluster.getWeightedRouting` | `read` | Fetches weighted shard routing weights. |
| `cluster.health` | `opensearch.api.cluster.health` | `read` | Returns basic information about the health of the cluster. |
| `cluster.info` | `opensearch.api.cluster.info` | `read` | Returns basic information about the cluster. |
| `cluster.pendingTasks` | `opensearch.api.cluster.pendingTasks` | `read` | Returns a list of pending cluster-level tasks, such as index creation, mapping updates, |
| `cluster.ping` | `opensearch.api.cluster.ping` | `read` | Returns whether the cluster is running. |
| `cluster.postVotingConfigExclusions` | `opensearch.api.cluster.postVotingConfigExclusions` | `destructive` | Updates the cluster voting configuration by excluding certain node IDs or names. |
| `cluster.putComponentTemplate` | `opensearch.api.cluster.putComponentTemplate` | `destructive` | Creates or updates a component template. |
| `cluster.putDecommissionAwareness` | `opensearch.api.cluster.putDecommissionAwareness` | `destructive` | Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion. |
| `cluster.putSettings` | `opensearch.api.cluster.putSettings` | `destructive` | Apply persistent or transient settings to the running cluster. |
| `cluster.putWeightedRouting` | `opensearch.api.cluster.putWeightedRouting` | `destructive` | Updates weighted shard routing weights. |
| `cluster.remoteInfo` | `opensearch.api.cluster.remoteInfo` | `read` | Returns the information about configured remote clusters. |
| `cluster.reroute` | `opensearch.api.cluster.reroute` | `destructive` | Allows to manually change the allocation of individual shards in the cluster. |
| `cluster.state` | `opensearch.api.cluster.state` | `read` | Returns comprehensive information about the state of the cluster. |
| `cluster.stats` | `opensearch.api.cluster.stats` | `read` | Returns a high-level overview of cluster statistics. |
| `cluster.transitionDeployment` | `opensearch.api.cluster.transitionDeployment` | `destructive` | Drains nodes matching the supplied attributes or finishes a deployment. Finishing a missing deployment succeeds. |
| `danglingIndices.deleteDanglingIndex` | `opensearch.api.danglingIndices.deleteDanglingIndex` | `destructive` | Deletes the specified dangling index. |
| `danglingIndices.importDanglingIndex` | `opensearch.api.danglingIndices.importDanglingIndex` | `destructive` | Imports the specified dangling index. |
| `danglingIndices.listDanglingIndices` | `opensearch.api.danglingIndices.listDanglingIndices` | `read` | Returns all dangling indexes. |
| `documents.add` | `opensearch.api.documents.add` | `write` | Add a new document with an automatically assigned ID. |
| `documents.bulk` | `opensearch.api.documents.bulk` | `destructive` | Index, replace, update or delete documents in one batch. Inspect each item before retrying. |
| `documents.create` | `opensearch.api.documents.create` | `write` | Create a document with an explicit ID. Existing IDs cause a conflict. |
| `documents.delete` | `opensearch.api.documents.delete` | `destructive` | Delete a document by index and ID. |
| `documents.deleteByQuery` | `opensearch.api.documents.deleteByQuery` | `destructive` | Delete every matching document. An interrupted job can still delete some documents. |
| `documents.deleteByQueryRethrottle` | `opensearch.api.documents.deleteByQueryRethrottle` | `write` | Changes the number of requests per second for a particular Delete By Query operation. |
| `documents.exists` | `opensearch.api.documents.exists` | `read` | Returns information about whether a document exists in an index. |
| `documents.get` | `opensearch.api.documents.get` | `read` | Returns a document. |
| `documents.getMany` | `opensearch.api.documents.getMany` | `read` | Allows to get multiple documents in one request. |
| `documents.getSource` | `opensearch.api.documents.getSource` | `read` | Returns the source of a document. |
| `documents.index` | `opensearch.api.documents.index` | `destructive` | Index a document by ID, replacing any previous document. |
| `documents.multiTermVectors` | `opensearch.api.documents.multiTermVectors` | `read` | Returns multiple term vectors in one request. |
| `documents.reindex` | `opensearch.api.documents.reindex` | `destructive` | Copy documents into a destination index. Matching IDs may be overwritten. |
| `documents.reindexRethrottle` | `opensearch.api.documents.reindexRethrottle` | `write` | Changes the number of requests per second for a particular reindex operation. |
| `documents.sourceExists` | `opensearch.api.documents.sourceExists` | `read` | Returns information about whether a document source exists in an index. |
| `documents.termVectors` | `opensearch.api.documents.termVectors` | `read` | Returns information and statistics about terms in the fields of a particular document. |
| `documents.update` | `opensearch.api.documents.update` | `destructive` | Updates a document with a script or partial document. |
| `documents.updateByQuery` | `opensearch.api.documents.updateByQuery` | `destructive` | Update every matching document. Partial changes can survive cancellation. |
| `documents.updateByQueryRethrottle` | `opensearch.api.documents.updateByQueryRethrottle` | `write` | Changes the number of requests per second for a particular Update By Query operation. |
| `fileCache.prune` | `opensearch.api.fileCache.prune` | `destructive` | Prunes the remote file cache on warm nodes. |
| `geospatial.deleteIp2geoDatasource` | `opensearch.api.geospatial.deleteIp2geoDatasource` | `destructive` | Delete a specific IP2Geo data source. |
| `geospatial.getIp2geoDatasource` | `opensearch.api.geospatial.getIp2geoDatasource` | `read` | List IP2Geo data sources or inspect the selected names. |
| `geospatial.getUploadStats` | `opensearch.api.geospatial.getUploadStats` | `read` | Retrieves statistics for all geospatial uploads. |
| `indices.addBlock` | `opensearch.api.indices.addBlock` | `destructive` | Adds a block to an index. |
| `indices.analyze` | `opensearch.api.indices.analyze` | `read` | Performs the analysis process on a text and return the tokens breakdown of the text. |
| `indices.clearCache` | `opensearch.api.indices.clearCache` | `destructive` | Clears all or specific caches for one or more indexes. |
| `indices.clone` | `opensearch.api.indices.clone` | `destructive` | Clones an index. |
| `indices.close` | `opensearch.api.indices.close` | `destructive` | Close indexes and make their data unavailable until reopened. |
| `indices.create` | `opensearch.api.indices.create` | `write` | Creates an index with optional settings and mappings. Creates live shards and may attach write aliases. |
| `indices.createDataStream` | `opensearch.api.indices.createDataStream` | `destructive` | Creates or updates a data stream. |
| `indices.dataStreamsStats` | `opensearch.api.indices.dataStreamsStats` | `read` | Provides statistics on operations happening in a data stream. |
| `indices.delete` | `opensearch.api.indices.delete` | `destructive` | Delete the selected indexes and all their documents. This cannot be undone. |
| `indices.deleteAlias` | `opensearch.api.indices.deleteAlias` | `destructive` | Deletes an alias. |
| `indices.deleteDataStream` | `opensearch.api.indices.deleteDataStream` | `destructive` | Deletes a data stream. |
| `indices.deleteIndexTemplate` | `opensearch.api.indices.deleteIndexTemplate` | `destructive` | Deletes an index template. |
| `indices.exists` | `opensearch.api.indices.exists` | `read` | Returns information about whether a particular index exists. |
| `indices.existsAlias` | `opensearch.api.indices.existsAlias` | `read` | Returns information about whether a particular alias exists. |
| `indices.existsIndexTemplate` | `opensearch.api.indices.existsIndexTemplate` | `read` | Returns information about whether a particular index template exists. |
| `indices.flush` | `opensearch.api.indices.flush` | `write` | Performs the flush operation on one or more indexes. |
| `indices.forcemerge` | `opensearch.api.indices.forcemerge` | `destructive` | Performs the force merge operation on one or more indexes. |
| `indices.get` | `opensearch.api.indices.get` | `read` | Get settings, mappings and aliases for the selected indexes. |
| `indices.getAlias` | `opensearch.api.indices.getAlias` | `read` | Returns an alias. |
| `indices.getDataStream` | `opensearch.api.indices.getDataStream` | `read` | Returns data streams. |
| `indices.getFieldMapping` | `opensearch.api.indices.getFieldMapping` | `read` | Returns mapping for one or more fields. |
| `indices.getIndexTemplate` | `opensearch.api.indices.getIndexTemplate` | `read` | Returns an index template. |
| `indices.getMapping` | `opensearch.api.indices.getMapping` | `read` | Returns mappings for one or more indexes. |
| `indices.getSettings` | `opensearch.api.indices.getSettings` | `read` | Returns settings for one or more indexes. |
| `indices.getTierStatus` | `opensearch.api.indices.getTierStatus` | `read` | Returns the tiering status of an index. |
| `indices.listTierStatus` | `opensearch.api.indices.listTierStatus` | `read` | Lists the in-progress tiering operations in the cluster. |
| `indices.modifyDataStream` | `opensearch.api.indices.modifyDataStream` | `destructive` | Adds or removes backing indexes of a data stream with metadata-only actions. |
| `indices.open` | `opensearch.api.indices.open` | `destructive` | Opens an index. |
| `indices.putAlias` | `opensearch.api.indices.putAlias` | `destructive` | Creates or updates an alias. Changes which indexes receive reads and writes. |
| `indices.putIndexTemplate` | `opensearch.api.indices.putIndexTemplate` | `destructive` | Creates or updates an index template. |
| `indices.putMapping` | `opensearch.api.indices.putMapping` | `destructive` | Updates the index mappings. |
| `indices.putSettings` | `opensearch.api.indices.putSettings` | `destructive` | Updates the index settings. Specify the target index or _all explicitly. |
| `indices.recovery` | `opensearch.api.indices.recovery` | `read` | Returns information about ongoing index shard recoveries. |
| `indices.refresh` | `opensearch.api.indices.refresh` | `write` | Performs the refresh operation in one or more indexes. |
| `indices.resolveIndex` | `opensearch.api.indices.resolveIndex` | `read` | Returns information about any matching indexes, aliases, and data streams. |
| `indices.rollover` | `opensearch.api.indices.rollover` | `destructive` | Create a new write index for an alias or data stream when the rollover conditions are met. |
| `indices.scale` | `opensearch.api.indices.scale` | `destructive` | Scales an index to or from search-only mode. |
| `indices.segments` | `opensearch.api.indices.segments` | `read` | Provides low-level information about segments in a Lucene index. |
| `indices.shardStores` | `opensearch.api.indices.shardStores` | `read` | Provides store information for shard copies of indexes. |
| `indices.shrink` | `opensearch.api.indices.shrink` | `destructive` | Allow to shrink an existing index into a new index with fewer primary shards. |
| `indices.simulateIndexTemplate` | `opensearch.api.indices.simulateIndexTemplate` | `read` | Simulate matching the given index name against the index templates in the system. |
| `indices.simulateTemplate` | `opensearch.api.indices.simulateTemplate` | `read` | Simulate a template. Provide either the existing template name or a body with index_patterns. |
| `indices.split` | `opensearch.api.indices.split` | `destructive` | Allows you to split an existing index into a new index with more primary shards. |
| `indices.stats` | `opensearch.api.indices.stats` | `read` | Provides statistics on operations happening in an index. |
| `indices.tierCancel` | `opensearch.api.indices.tierCancel` | `destructive` | Cancels an in-progress tiering operation on an index. |
| `indices.tierHot` | `opensearch.api.indices.tierHot` | `destructive` | Moves an index from the warm tier to the hot tier. |
| `indices.tierWarm` | `opensearch.api.indices.tierWarm` | `destructive` | Moves an index from the hot tier to the warm tier. |
| `indices.updateAliases` | `opensearch.api.indices.updateAliases` | `destructive` | Updates index aliases. Changes which indexes receive reads and writes. |
| `indices.validateQuery` | `opensearch.api.indices.validateQuery` | `read` | Allows a user to validate a potentially expensive query without executing it. |
| `ingest.deletePipeline` | `opensearch.api.ingest.deletePipeline` | `destructive` | Deletes an ingest pipeline. |
| `ingest.getPipeline` | `opensearch.api.ingest.getPipeline` | `read` | Returns an ingest pipeline. |
| `ingest.processorGrok` | `opensearch.api.ingest.processorGrok` | `read` | Returns a list of built-in grok patterns. |
| `ingest.putPipeline` | `opensearch.api.ingest.putPipeline` | `destructive` | Creates or updates an ingest pipeline. |
| `ingest.simulate` | `opensearch.api.ingest.simulate` | `read` | Preview a pipeline on the supplied documents. |
| `ingestion.getState` | `opensearch.api.ingestion.getState` | `read` | Use this API to retrieve the ingestion state for a given index. |
| `ingestion.pause` | `opensearch.api.ingestion.pause` | `destructive` | Use this API to pause ingestion for a given index. |
| `ingestion.resume` | `opensearch.api.ingestion.resume` | `destructive` | Use this API to resume ingestion for the given index. |
| `insights.topQueries` | `opensearch.api.insights.topQueries` | `read` | Retrieves the top queries based on the given metric type (latency, CPU, or memory). |
| `ism.addPolicy` | `opensearch.api.ism.addPolicy` | `destructive` | Adds a policy to an index. |
| `ism.changePolicy` | `opensearch.api.ism.changePolicy` | `destructive` | Updates the managed index policy to a new policy. |
| `ism.deletePolicy` | `opensearch.api.ism.deletePolicy` | `destructive` | Deletes a policy. |
| `ism.existsPolicy` | `opensearch.api.ism.existsPolicy` | `read` | Checks for the existence of a policy. |
| `ism.explainPolicy` | `opensearch.api.ism.explainPolicy` | `read` | Retrieves the currently applied policy on the specified indexes. |
| `ism.getPolicies` | `opensearch.api.ism.getPolicies` | `read` | Retrieves the policies. |
| `ism.getPolicy` | `opensearch.api.ism.getPolicy` | `read` | Retrieves a specific policy. |
| `ism.putPolicy` | `opensearch.api.ism.putPolicy` | `destructive` | Save a policy. Supply the original error_notification and notification action destinations again because reads remove credentials and webhook URLs. |
| `ism.refreshSearchAnalyzers` | `opensearch.api.ism.refreshSearchAnalyzers` | `write` | Refreshes search analyzers in real time. |
| `ism.removePolicy` | `opensearch.api.ism.removePolicy` | `destructive` | Removes a policy from an index. |
| `ism.retryIndex` | `opensearch.api.ism.retryIndex` | `destructive` | Retries the failed action for an index. |
| `knn.deleteModel` | `opensearch.api.knn.deleteModel` | `destructive` | Used to delete a particular model in the cluster. |
| `knn.getModel` | `opensearch.api.knn.getModel` | `read` | Used to retrieve information about models present in the cluster. |
| `knn.searchModels` | `opensearch.api.knn.searchModels` | `read` | Use an OpenSearch query to search for models in the index. |
| `knn.stats` | `opensearch.api.knn.stats` | `read` | Provides information about the current status of the k-NN plugin. |
| `knn.trainModel` | `opensearch.api.knn.trainModel` | `destructive` | Create and train a model that can be used for initializing k-NN native library indexes during indexing. |
| `knn.warmup` | `opensearch.api.knn.warmup` | `write` | Preloads native library files into memory, reducing initial search latency for specified indexes. |
| `list.indices` | `opensearch.api.list.indices` | `read` | Returns paginated information about indexes including number of primaries and replicas, document counts, disk size. |
| `list.shards` | `opensearch.api.list.shards` | `read` | Returns paginated details of shard allocation on nodes. |
| `list.wlmStats` | `opensearch.api.list.wlmStats` | `read` | Returns paginated workload management statistics in tabular form. |
| `ltr.addFeaturesToSet` | `opensearch.api.ltr.addFeaturesToSet` | `destructive` | Add features to the set. Enabling merge overwrites same-named features. |
| `ltr.addFeaturesToSetByQuery` | `opensearch.api.ltr.addFeaturesToSetByQuery` | `destructive` | Add matching features. Enabling merge overwrites same-named features. |
| `ltr.cacheStats` | `opensearch.api.ltr.cacheStats` | `read` | Retrieves cache statistics for all feature stores. |
| `ltr.clearCache` | `opensearch.api.ltr.clearCache` | `destructive` | Clears the store caches. |
| `ltr.createDefaultStore` | `opensearch.api.ltr.createDefaultStore` | `write` | Creates the default feature store. |
| `ltr.createFeature` | `opensearch.api.ltr.createFeature` | `destructive` | Create or update a feature in the default feature store. |
| `ltr.createFeatureset` | `opensearch.api.ltr.createFeatureset` | `destructive` | Create or update a feature set in the default feature store. |
| `ltr.createModel` | `opensearch.api.ltr.createModel` | `destructive` | Create or update a model in the default feature store. |
| `ltr.createModelFromSet` | `opensearch.api.ltr.createModelFromSet` | `write` | Create a model from an existing feature set in the default feature store. |
| `ltr.createStore` | `opensearch.api.ltr.createStore` | `write` | Creates a new feature store with the specified name. |
| `ltr.deleteDefaultStore` | `opensearch.api.ltr.deleteDefaultStore` | `destructive` | Deletes the default feature store. |
| `ltr.deleteFeature` | `opensearch.api.ltr.deleteFeature` | `destructive` | Delete a feature from the default feature store. |
| `ltr.deleteFeatureset` | `opensearch.api.ltr.deleteFeatureset` | `destructive` | Delete a feature set from the default feature store. |
| `ltr.deleteModel` | `opensearch.api.ltr.deleteModel` | `destructive` | Delete a model from the default feature store. |
| `ltr.deleteStore` | `opensearch.api.ltr.deleteStore` | `destructive` | Deletes a feature store with the specified name. |
| `ltr.getFeature` | `opensearch.api.ltr.getFeature` | `read` | Get a feature from the default feature store. |
| `ltr.getFeatureset` | `opensearch.api.ltr.getFeatureset` | `read` | Get a feature set from the default feature store. |
| `ltr.getModel` | `opensearch.api.ltr.getModel` | `read` | Get a model from the default feature store. |
| `ltr.getStore` | `opensearch.api.ltr.getStore` | `read` | Checks if a store exists. |
| `ltr.listStores` | `opensearch.api.ltr.listStores` | `read` | Lists all available feature stores. |
| `ltr.searchFeatures` | `opensearch.api.ltr.searchFeatures` | `read` | Search for features in a feature store. |
| `ltr.searchFeaturesets` | `opensearch.api.ltr.searchFeaturesets` | `read` | Search for feature sets in a feature store. |
| `ltr.searchModels` | `opensearch.api.ltr.searchModels` | `read` | Search for models in a feature store. |
| `ltr.stats` | `opensearch.api.ltr.stats` | `read` | Provides information about the current status of the LTR plugin. |
| `ltr.updateFeature` | `opensearch.api.ltr.updateFeature` | `destructive` | Update a feature in the default feature store. |
| `ltr.updateFeatureset` | `opensearch.api.ltr.updateFeatureset` | `destructive` | Update a feature set in the default feature store. |
| `ml.deleteModel` | `opensearch.api.ml.deleteModel` | `destructive` | Deletes a model. |
| `ml.deleteModelGroup` | `opensearch.api.ml.deleteModelGroup` | `destructive` | Deletes a model group. |
| `ml.deleteTask` | `opensearch.api.ml.deleteTask` | `destructive` | Deletes a task. |
| `ml.getModel` | `opensearch.api.ml.getModel` | `read` | Retrieves a model. |
| `ml.getModelGroup` | `opensearch.api.ml.getModelGroup` | `read` | Retrieves a model group. |
| `ml.getStats` | `opensearch.api.ml.getStats` | `read` | Get stats. |
| `ml.getTask` | `opensearch.api.ml.getTask` | `read` | Retrieves a task. |
| `ml.registerModelGroup` | `opensearch.api.ml.registerModelGroup` | `destructive` | Registers a model group. |
| `ml.searchModelGroup` | `opensearch.api.ml.searchModelGroup` | `read` | Searches for model groups. |
| `ml.searchModels` | `opensearch.api.ml.searchModels` | `read` | Searches for models. |
| `ml.searchTasks` | `opensearch.api.ml.searchTasks` | `read` | Searches for tasks. |
| `ml.updateModelGroup` | `opensearch.api.ml.updateModelGroup` | `destructive` | Updates a model group. |
| `neural.stats` | `opensearch.api.neural.stats` | `read` | Provides information about the current status of the neural-search plugin. |
| `nodes.info` | `opensearch.api.nodes.info` | `read` | Returns information about nodes in the cluster. |
| `nodes.stats` | `opensearch.api.nodes.stats` | `read` | Returns statistical information about nodes in the cluster. |
| `nodes.usage` | `opensearch.api.nodes.usage` | `read` | Returns low-level information about REST actions usage on nodes. |
| `notifications.deleteConfig` | `opensearch.api.notifications.deleteConfig` | `destructive` | Delete a channel configuration. |
| `notifications.deleteConfigs` | `opensearch.api.notifications.deleteConfigs` | `destructive` | Delete multiple channel configurations. |
| `notifications.listChannels` | `opensearch.api.notifications.listChannels` | `read` | List created notification channels. |
| `notifications.listFeatures` | `opensearch.api.notifications.listFeatures` | `read` | List supported channel configurations. |
| `observability.createObject` | `opensearch.api.observability.createObject` | `write` | Creates a new observability object. |
| `observability.deleteObject` | `opensearch.api.observability.deleteObject` | `destructive` | Deletes specific observability object specified by ID. |
| `observability.deleteObjects` | `opensearch.api.observability.deleteObjects` | `destructive` | Deletes specific observability objects specified by ID or a list of IDs. |
| `observability.getLocalstats` | `opensearch.api.observability.getLocalstats` | `read` | Retrieves local stats of all observability objects. |
| `observability.getObject` | `opensearch.api.observability.getObject` | `read` | Retrieves specific observability object specified by ID. |
| `observability.listObjects` | `opensearch.api.observability.listObjects` | `read` | Retrieves list of all observability objects. |
| `observability.updateObject` | `opensearch.api.observability.updateObject` | `destructive` | Replace the entire observability object. Omitted properties are removed. |
| `ppl.explain` | `opensearch.api.ppl.explain` | `read` | Returns the execution plan for a PPL query. |
| `ppl.getStats` | `opensearch.api.ppl.getStats` | `read` | Retrieves performance metrics for the PPL plugin. |
| `ppl.query` | `opensearch.api.ppl.query` | `read` | Executes a PPL query against OpenSearch indexes. |
| `query.datasourceDelete` | `opensearch.api.query.datasourceDelete` | `destructive` | Deletes a specific data source by name. |
| `query.datasourceRetrieve` | `opensearch.api.query.datasourceRetrieve` | `read` | Retrieves a specific data source by name. |
| `query.datasourcesCreate` | `opensearch.api.query.datasourcesCreate` | `destructive` | Creates a new query data source. |
| `query.datasourcesList` | `opensearch.api.query.datasourcesList` | `read` | Retrieves a list of all available data sources. |
| `query.datasourcesUpdate` | `opensearch.api.query.datasourcesUpdate` | `destructive` | Updates an existing query data source. |
| `remoteStore.metadata` | `opensearch.api.remoteStore.metadata` | `read` | Returns remote segment and translog metadata for an index or shard. |
| `remoteStore.restore` | `opensearch.api.remoteStore.restore` | `destructive` | Restores from remote store. |
| `remoteStore.stats` | `opensearch.api.remoteStore.stats` | `read` | Returns remote store statistics for an index or shard. |
| `replication.autofollowStats` | `opensearch.api.replication.autofollowStats` | `read` | Retrieves information about any auto-follow activity and any replication rules configured on the specified cluster. |
| `replication.createReplicationRule` | `opensearch.api.replication.createReplicationRule` | `destructive` | Automatically starts the replication on indexes matching a specified pattern. |
| `replication.deleteReplicationRule` | `opensearch.api.replication.deleteReplicationRule` | `destructive` | Deletes the specified replication rule. |
| `replication.followerStats` | `opensearch.api.replication.followerStats` | `read` | Retrieves information about any follower (syncing) indexes on a specified cluster. |
| `replication.leaderStats` | `opensearch.api.replication.leaderStats` | `read` | Retrieves information about any replicated leader indexes on a specified cluster. |
| `replication.pause` | `opensearch.api.replication.pause` | `destructive` | Pauses the replication of the leader index. |
| `replication.resume` | `opensearch.api.replication.resume` | `destructive` | Resumes replication of the leader index. |
| `replication.start` | `opensearch.api.replication.start` | `destructive` | Initiates the replication of an index from the leader cluster to the follower cluster. |
| `replication.status` | `opensearch.api.replication.status` | `read` | Retrieves the the status of an index replication. |
| `replication.stop` | `opensearch.api.replication.stop` | `destructive` | Terminates the replication and converts the follower index to a standard index. |
| `replication.updateSettings` | `opensearch.api.replication.updateSettings` | `destructive` | Updates any settings on the follower index. |
| `rollups.delete` | `opensearch.api.rollups.delete` | `destructive` | Deletes an index rollup job configuration. |
| `rollups.explain` | `opensearch.api.rollups.explain` | `read` | Retrieves the execution status information for an index rollup job. |
| `rollups.get` | `opensearch.api.rollups.get` | `read` | Retrieves an index rollup job configuration by ID. |
| `rollups.list` | `opensearch.api.rollups.list` | `read` | List rollup jobs by search term, page and sort order. |
| `rollups.put` | `opensearch.api.rollups.put` | `destructive` | Creates or updates an index rollup job configuration. |
| `rollups.start` | `opensearch.api.rollups.start` | `destructive` | Starts the execution of an index rollup job. |
| `rollups.stop` | `opensearch.api.rollups.stop` | `destructive` | Stops the execution of an index rollup job. |
| `rules.create` | `opensearch.api.rules.create` | `destructive` | Creates an automatic tagging rule for a feature type. |
| `rules.delete` | `opensearch.api.rules.delete` | `destructive` | Deletes an automatic tagging rule. |
| `rules.get` | `opensearch.api.rules.get` | `read` | Returns a rule by ID. |
| `rules.list` | `opensearch.api.rules.list` | `read` | Returns rules for a feature type, optionally filtered by registered rule attributes. |
| `rules.update` | `opensearch.api.rules.update` | `destructive` | Updates an automatic tagging rule. |
| `scripts.context` | `opensearch.api.scripts.context` | `read` | Returns all script contexts. |
| `scripts.delete` | `opensearch.api.scripts.delete` | `destructive` | Deletes a script. |
| `scripts.get` | `opensearch.api.scripts.get` | `read` | Returns a script. |
| `scripts.languages` | `opensearch.api.scripts.languages` | `read` | Returns available script types, languages and contexts. |
| `scripts.painlessContext` | `opensearch.api.scripts.painlessContext` | `read` | Returns Painless allowlist information for all script contexts or for a specified context. |
| `scripts.put` | `opensearch.api.scripts.put` | `destructive` | Creates or updates a script. |
| `search.clearScroll` | `opensearch.api.search.clearScroll` | `destructive` | Clear scroll contexts. Passing _all ends every active scroll on the cluster. |
| `search.count` | `opensearch.api.search.count` | `read` | Returns number of documents matching a query. |
| `search.createPit` | `opensearch.api.search.createPit` | `write` | Creates point in time context. |
| `search.deleteAllPits` | `opensearch.api.search.deleteAllPits` | `destructive` | Deletes all active point in time searches. |
| `search.deletePit` | `opensearch.api.search.deletePit` | `destructive` | Delete point-in-time contexts. Passing _all deletes every point in time. |
| `search.explain` | `opensearch.api.search.explain` | `read` | Returns information about why a specific document matches (or doesn't match) a query. |
| `search.fieldCaps` | `opensearch.api.search.fieldCaps` | `read` | Returns the information about the capabilities of fields among multiple indexes. |
| `search.getAllPits` | `opensearch.api.search.getAllPits` | `read` | Lists all active point in time searches. |
| `search.multi` | `opensearch.api.search.multi` | `read` | Allows to execute several search operations in one request. |
| `search.multiTemplate` | `opensearch.api.search.multiTemplate` | `read` | Allows to execute several search template operations in one request. |
| `search.query` | `opensearch.api.search.query` | `read` | Run a search using query DSL, aggregations, sort and search_after pagination. |
| `search.rankEval` | `opensearch.api.search.rankEval` | `read` | Allows to evaluate the quality of ranked search results over a set of typical search queries. |
| `search.renderSearchTemplate` | `opensearch.api.search.renderSearchTemplate` | `read` | Allows to use the Mustache language to pre-render a search definition. |
| `search.scroll` | `opensearch.api.search.scroll` | `read` | Allows to retrieve a large numbers of results from a single search request. |
| `search.searchShards` | `opensearch.api.search.searchShards` | `read` | Returns information about the indexes and shards that a search request would be executed against. |
| `search.searchTemplate` | `opensearch.api.search.searchTemplate` | `read` | Allows to use the Mustache language to pre-render a search definition. |
| `searchPipeline.delete` | `opensearch.api.searchPipeline.delete` | `destructive` | Deletes the specified search pipeline. |
| `searchPipeline.get` | `opensearch.api.searchPipeline.get` | `read` | Retrieves information about a specified search pipeline. |
| `searchPipeline.put` | `opensearch.api.searchPipeline.put` | `destructive` | Creates or replaces the specified search pipeline. |
| `searchRelevance.deleteExperiments` | `opensearch.api.searchRelevance.deleteExperiments` | `destructive` | Deletes a specified experiment. |
| `searchRelevance.deleteJudgments` | `opensearch.api.searchRelevance.deleteJudgments` | `destructive` | Deletes a specified judgment. |
| `searchRelevance.deleteQuerySets` | `opensearch.api.searchRelevance.deleteQuerySets` | `destructive` | Deletes a query set. |
| `searchRelevance.deleteScheduledExperiments` | `opensearch.api.searchRelevance.deleteScheduledExperiments` | `destructive` | Deletes a specified scheduled experiment. |
| `searchRelevance.deleteSearchConfigurations` | `opensearch.api.searchRelevance.deleteSearchConfigurations` | `destructive` | Deletes a specified search configuration. |
| `searchRelevance.experimentsSearch` | `opensearch.api.searchRelevance.experimentsSearch` | `read` | Searches for experiments. |
| `searchRelevance.getExperiments` | `opensearch.api.searchRelevance.getExperiments` | `read` | Gets experiments. |
| `searchRelevance.getJudgments` | `opensearch.api.searchRelevance.getJudgments` | `read` | Gets judgments. |
| `searchRelevance.getNodeStats` | `opensearch.api.searchRelevance.getNodeStats` | `read` | Gets stats by node. |
| `searchRelevance.getQuerySets` | `opensearch.api.searchRelevance.getQuerySets` | `read` | Lists the current query sets available. |
| `searchRelevance.getScheduledExperiments` | `opensearch.api.searchRelevance.getScheduledExperiments` | `read` | Gets the scheduled experiments. |
| `searchRelevance.getSearchConfigurations` | `opensearch.api.searchRelevance.getSearchConfigurations` | `read` | Gets the search configurations. |
| `searchRelevance.getStats` | `opensearch.api.searchRelevance.getStats` | `read` | Gets stats. |
| `searchRelevance.judgmentsSearch` | `opensearch.api.searchRelevance.judgmentsSearch` | `read` | Searches for judgments. |
| `searchRelevance.patchExperiment` | `opensearch.api.searchRelevance.patchExperiment` | `write` | Partially updates an experiment's name or description. |
| `searchRelevance.postQuerySets` | `opensearch.api.searchRelevance.postQuerySets` | `write` | Creates a new query set by sampling queries from the user behavior data. |
| `searchRelevance.postScheduledExperiments` | `opensearch.api.searchRelevance.postScheduledExperiments` | `destructive` | Creates a scheduled experiment. |
| `searchRelevance.putExperiments` | `opensearch.api.searchRelevance.putExperiments` | `destructive` | Creates an experiment. |
| `searchRelevance.putJudgments` | `opensearch.api.searchRelevance.putJudgments` | `destructive` | Creates a judgment. LLM_JUDGMENT can invoke a paid model for each query and document pair. |
| `searchRelevance.putQuerySets` | `opensearch.api.searchRelevance.putQuerySets` | `write` | Creates a new query set by uploading manually. |
| `searchRelevance.putSearchConfigurations` | `opensearch.api.searchRelevance.putSearchConfigurations` | `write` | Creates a search configuration. |
| `searchRelevance.querySetsSearch` | `opensearch.api.searchRelevance.querySetsSearch` | `read` | Searches for queries in the query sets. |
| `searchRelevance.retryJudgments` | `opensearch.api.searchRelevance.retryJudgments` | `destructive` | Retries the failed documents in an existing LLM judgment. |
| `searchRelevance.searchConfigurationsSearch` | `opensearch.api.searchRelevance.searchConfigurationsSearch` | `read` | Searches for search configurations. |
| `searchRelevance.updateJudgmentRatings` | `opensearch.api.searchRelevance.updateJudgmentRatings` | `write` | Adjusts one or more ratings on an existing LLM judgment in place. Only the listed (`query`, `docId`) pairs are updated; all other ratings are left unchanged. |
| `searchRelevance.validateExperiments` | `opensearch.api.searchRelevance.validateExperiments` | `read` | Validates whether an experiment's inputs have drifted from the fingerprint recorded at execution time. |
| `security.authinfo` | `opensearch.api.security.authinfo` | `read` | Read the authenticated identity, roles and tenant memberships. |
| `security.configUpgradeCheck` | `opensearch.api.security.configUpgradeCheck` | `read` | Checks whether or not an upgrade can be performed and which security resources can be updated. |
| `security.createActionGroup` | `opensearch.api.security.createActionGroup` | `destructive` | Creates or replaces the specified action group. |
| `security.createActionGroups` | `opensearch.api.security.createActionGroups` | `destructive` | Creates or replaces multiple action groups. Action groups omitted from the request are unchanged. All entries are validated before any changes are written. |
| `security.createAllowlist` | `opensearch.api.security.createAllowlist` | `destructive` | Creates or replaces APIs permitted for users on the allow list. Requires a super admin certificate or REST API permissions. |
| `security.createApiKey` | `opensearch.api.security.createApiKey` | `destructive` | Grant API access and return the new token once. Store it securely. |
| `security.createRole` | `opensearch.api.security.createRole` | `destructive` | Creates or replaces the specified role. |
| `security.createRoleMapping` | `opensearch.api.security.createRoleMapping` | `destructive` | Creates or replaces the specified role mapping. |
| `security.createRoleMappings` | `opensearch.api.security.createRoleMappings` | `destructive` | Creates or replaces multiple role mappings. Role mappings omitted from the request are unchanged. Every named role must exist, and all entries are validated before any changes are written. |
| `security.createTenant` | `opensearch.api.security.createTenant` | `destructive` | Creates or replaces the specified tenant. |
| `security.createUpdateTenancyConfig` | `opensearch.api.security.createUpdateTenancyConfig` | `destructive` | Creates or replaces the multi-tenancy configuration. Requires super admin or REST API permissions. |
| `security.createUser` | `opensearch.api.security.createUser` | `destructive` | Creates or replaces the specified user. Can change credentials and access. |
| `security.deleteActionGroup` | `opensearch.api.security.deleteActionGroup` | `destructive` | Deletes the specified action group. |
| `security.deleteApiKey` | `opensearch.api.security.deleteApiKey` | `destructive` | Revokes an API key, making it immediately unusable for authentication. |
| `security.deleteDistinguishedName` | `opensearch.api.security.deleteDistinguishedName` | `destructive` | Deletes all distinguished names in the specified cluster or node allowlist. Requires super admin or REST API permissions. |
| `security.deleteRole` | `opensearch.api.security.deleteRole` | `destructive` | Deletes the specified role. |
| `security.deleteRoleMapping` | `opensearch.api.security.deleteRoleMapping` | `destructive` | Deletes the specified role mapping. |
| `security.deleteTenant` | `opensearch.api.security.deleteTenant` | `destructive` | Deletes the specified tenant. |
| `security.deleteUser` | `opensearch.api.security.deleteUser` | `destructive` | Deletes the specified internal user. |
| `security.flushCache` | `opensearch.api.security.flushCache` | `destructive` | Flushes the Security plugin's user, authentication, and authorization cache. |
| `security.getAccountDetails` | `opensearch.api.security.getAccountDetails` | `read` | Returns account information for the current user. |
| `security.getActionGroup` | `opensearch.api.security.getActionGroup` | `read` | Retrieves one action group. |
| `security.getActionGroups` | `opensearch.api.security.getActionGroups` | `read` | Retrieves all action groups. |
| `security.getAllowlist` | `opensearch.api.security.getAllowlist` | `read` | Retrieves the current list of allowed APIs accessible to a normal user. |
| `security.getApiKeys` | `opensearch.api.security.getApiKeys` | `read` | List API key metadata without secret token values. |
| `security.getDashboardsInfo` | `opensearch.api.security.getDashboardsInfo` | `read` | Retrieves the current values for dynamic security settings for OpenSearch Dashboards. |
| `security.getDistinguishedName` | `opensearch.api.security.getDistinguishedName` | `read` | Retrieves all node distinguished names. Requires super admin or REST API permissions. |
| `security.getDistinguishedNames` | `opensearch.api.security.getDistinguishedNames` | `read` | Retrieves all node distinguished names. Requires super admin or REST API permissions. |
| `security.getPermissionsInfo` | `opensearch.api.security.getPermissionsInfo` | `read` | Retrieves the evaluated REST API permissions for the currently logged in user. |
| `security.getRole` | `opensearch.api.security.getRole` | `read` | Retrieves one role. |
| `security.getRoleMapping` | `opensearch.api.security.getRoleMapping` | `read` | Retrieves the specified role mapping. |
| `security.getRoleMappings` | `opensearch.api.security.getRoleMappings` | `read` | Retrieves all role mappings. |
| `security.getRoles` | `opensearch.api.security.getRoles` | `read` | Retrieves all roles. |
| `security.getTenancyConfig` | `opensearch.api.security.getTenancyConfig` | `read` | Retrieves the multi-tenancy configuration. Requires super admin or REST API permissions. |
| `security.getTenant` | `opensearch.api.security.getTenant` | `read` | Retrieves the specified tenant. |
| `security.getTenants` | `opensearch.api.security.getTenants` | `read` | Retrieves all tenants. |
| `security.getUser` | `opensearch.api.security.getUser` | `read` | Retrieve information about the specified internal user. |
| `security.getUsers` | `opensearch.api.security.getUsers` | `read` | Retrieve all internal users. |
| `security.health` | `opensearch.api.security.health` | `read` | Checks to see if the Security plugin is running. |
| `security.patchActionGroup` | `opensearch.api.security.patchActionGroup` | `destructive` | Updates the individual attributes of an action group. |
| `security.patchActionGroups` | `opensearch.api.security.patchActionGroups` | `destructive` | Creates, updates, or deletes multiple action groups in a single request. |
| `security.patchAllowlist` | `opensearch.api.security.patchAllowlist` | `destructive` | Updates the current list of APIs accessible for users on the allow list. |
| `security.patchDistinguishedName` | `opensearch.api.security.patchDistinguishedName` | `destructive` | Updates the distinguished cluster name for the specified cluster. Requires super admin or REST API permissions. |
| `security.patchDistinguishedNames` | `opensearch.api.security.patchDistinguishedNames` | `destructive` | Bulk updates specified node distinguished names. Requires super admin or REST API permissions. |
| `security.patchRole` | `opensearch.api.security.patchRole` | `destructive` | Updates the individual attributes of a role. |
| `security.patchRoleMapping` | `opensearch.api.security.patchRoleMapping` | `destructive` | Updates the individual attributes of a role mapping. |
| `security.patchRoleMappings` | `opensearch.api.security.patchRoleMappings` | `destructive` | Creates or updates multiple role mappings in a single request. |
| `security.patchRoles` | `opensearch.api.security.patchRoles` | `destructive` | Creates, updates, or deletes multiple roles in a single call. |
| `security.patchTenant` | `opensearch.api.security.patchTenant` | `destructive` | Adds, deletes, or modifies a single tenant. |
| `security.patchTenants` | `opensearch.api.security.patchTenants` | `destructive` | Adds, deletes, or modifies multiple tenants in a single request. |
| `security.patchUser` | `opensearch.api.security.patchUser` | `destructive` | Updates individual attributes for an internal user. Can change credentials and access. |
| `security.patchUsers` | `opensearch.api.security.patchUsers` | `destructive` | Creates, updates, or deletes multiple internal users in a single request. |
| `security.tenantInfo` | `opensearch.api.security.tenantInfo` | `read` | Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions. |
| `security.updateDistinguishedName` | `opensearch.api.security.updateDistinguishedName` | `destructive` | Adds or updates the specified distinguished names in the cluster or node allowlist. Requires super admin or REST API permissions. |
| `security.whoAmI` | `opensearch.api.security.whoAmI` | `read` | Gets the identity information for the user currently logged in. |
| `security.whoAmIProtected` | `opensearch.api.security.whoAmIProtected` | `read` | Gets the identity information for the user currently logged in. To use this operation, you must have access to this endpoint when authorization at REST layer is enabled. |
| `securityAnalytics.getAlerts` | `opensearch.api.securityAnalytics.getAlerts` | `read` | Retrieve alerts related to a specific detector type or detector ID. |
| `securityAnalytics.getFindings` | `opensearch.api.securityAnalytics.getFindings` | `read` | Retrieve findings related to a specific detector type or detector ID. |
| `securityAnalytics.searchFindingCorrelations` | `opensearch.api.securityAnalytics.searchFindingCorrelations` | `read` | List correlations for a finding. |
| `sm.createPolicy` | `opensearch.api.sm.createPolicy` | `destructive` | Creates a snapshot management policy. |
| `sm.deletePolicy` | `opensearch.api.sm.deletePolicy` | `destructive` | Deletes a snapshot management policy. |
| `sm.explainPolicy` | `opensearch.api.sm.explainPolicy` | `read` | Explains the state of the snapshot management policy. |
| `sm.getPolicies` | `opensearch.api.sm.getPolicies` | `read` | Retrieves all snapshot management policies with optional pagination and filtering. |
| `sm.getPolicy` | `opensearch.api.sm.getPolicy` | `read` | Retrieves a specific snapshot management policy by name. |
| `sm.startPolicy` | `opensearch.api.sm.startPolicy` | `destructive` | Starts a snapshot management policy. |
| `sm.stopPolicy` | `opensearch.api.sm.stopPolicy` | `destructive` | Stops a snapshot management policy. |
| `sm.updatePolicy` | `opensearch.api.sm.updatePolicy` | `destructive` | Updates an existing snapshot management policy. Requires `if_seq_no` and `if_primary_term`. |
| `snapshot.cleanupRepository` | `opensearch.api.snapshot.cleanupRepository` | `destructive` | Removes any stale data from a snapshot repository. |
| `snapshot.clone` | `opensearch.api.snapshot.clone` | `destructive` | Creates a clone of all or part of a snapshot in the same repository as the original snapshot. |
| `snapshot.create` | `opensearch.api.snapshot.create` | `write` | Creates a snapshot within an existing repository. |
| `snapshot.createRepository` | `opensearch.api.snapshot.createRepository` | `destructive` | Creates a snapshot repository. |
| `snapshot.delete` | `opensearch.api.snapshot.delete` | `destructive` | Deletes a snapshot. |
| `snapshot.deleteRepository` | `opensearch.api.snapshot.deleteRepository` | `destructive` | Deletes a snapshot repository. |
| `snapshot.get` | `opensearch.api.snapshot.get` | `read` | Returns information about a snapshot. |
| `snapshot.getRepository` | `opensearch.api.snapshot.getRepository` | `read` | Returns information about a snapshot repository. |
| `snapshot.restore` | `opensearch.api.snapshot.restore` | `destructive` | Restore a snapshot. This can replace closed indexes and cluster state. |
| `snapshot.status` | `opensearch.api.snapshot.status` | `read` | Returns information about the status of a snapshot. |
| `snapshot.verifyRepository` | `opensearch.api.snapshot.verifyRepository` | `write` | Verifies a repository. |
| `sql.close` | `opensearch.api.sql.close` | `write` | Release the supplied SQL cursor. |
| `sql.explain` | `opensearch.api.sql.explain` | `read` | Returns the execution plan for a SQL or PPL query. |
| `sql.getStats` | `opensearch.api.sql.getStats` | `read` | Retrieves performance metrics for the SQL plugin. |
| `sql.query` | `opensearch.api.sql.query` | `read` | Run SELECT, SHOW or DESCRIBE. Set fetch_size for pagination and send the returned cursor for the next page. Use documents.deleteByQuery for deletions. |
| `sql.settings` | `opensearch.api.sql.settings` | `destructive` | Updates SQL plugin settings in the OpenSearch cluster configuration. |
| `tasks.cancel` | `opensearch.api.tasks.cancel` | `destructive` | Cancels a task, if it can be cancelled through an API. |
| `tasks.delete` | `opensearch.api.tasks.delete` | `destructive` | Deletes a stored completed task result. |
| `tasks.get` | `opensearch.api.tasks.get` | `read` | Returns information about a task. |
| `tasks.list` | `opensearch.api.tasks.list` | `read` | Returns a list of tasks. |
| `transforms.delete` | `opensearch.api.transforms.delete` | `destructive` | Delete an index transform. |
| `transforms.explain` | `opensearch.api.transforms.explain` | `read` | Returns the status and metadata of a transform job. |
| `transforms.get` | `opensearch.api.transforms.get` | `read` | Returns the status and metadata of a transform job. |
| `transforms.preview` | `opensearch.api.transforms.preview` | `read` | Returns a preview of what a transformed index would look like. |
| `transforms.put` | `opensearch.api.transforms.put` | `destructive` | Create an index transform, or update a transform if `if_seq_no` and `if_primary_term` are provided. |
| `transforms.search` | `opensearch.api.transforms.search` | `read` | Returns the details of all transform jobs. |
| `transforms.start` | `opensearch.api.transforms.start` | `destructive` | Start transform. |
| `transforms.stop` | `opensearch.api.transforms.stop` | `destructive` | Stop transform. |
| `ubi.initialize` | `opensearch.api.ubi.initialize` | `write` | Initializes the UBI indexes. |
| `wlm.createWorkloadGroup` | `opensearch.api.wlm.createWorkloadGroup` | `destructive` | Creates a new workload group and sets the resource limits for the new workload group. |
| `wlm.deleteWorkloadGroup` | `opensearch.api.wlm.deleteWorkloadGroup` | `destructive` | Deletes the specified workload group. |
| `wlm.getWorkloadGroup` | `opensearch.api.wlm.getWorkloadGroup` | `read` | Retrieves the specified workload group. If no workload group is specified, all workload groups in the cluster are retrieved. |
| `wlm.stats` | `opensearch.api.wlm.stats` | `read` | Retrieves workload management statistics for workload groups on one or more nodes. |
| `wlm.updateWorkloadGroup` | `opensearch.api.wlm.updateWorkloadGroup` | `destructive` | Updates the specified workload group. |

## Auth

Connect to the HTTPS REST endpoint of a secured cluster with an API key, Basic credentials or a JWT.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/opensearch

## License

Apache-2.0

## Cluster setup

Use the REST endpoint of a secured OpenSearch cluster, including its port and proxy prefix. Browser links under /app, /_dashboards or /_plugins/_dashboards are trimmed. If Dashboards has a separate host or port, use the cluster address. Bare names use HTTPS. Only loopback accepts HTTP. Credentials are never forwarded to redirects.

OpenSearch 1.0 and newer support the core document API. The connection check uses GET / and requires cluster:monitor/main. Use a cluster with authentication required. API keys cannot call Security endpoints. Use Basic or JWT with the appropriate role for those. Supply a Basic username with a password, choose Bearer for JWT, or use a scoped [API key](https://docs.opensearch.org/latest/security/access-control/api-keys/) on 3.7 or newer. Grant read access only to needed indexes. Authorize writes, snapshot administration and cluster management separately. Additional APIs require their matching cluster version and plugins. AWS domains requiring SigV4 need a separate signing client.

Provide body as a JSON object. For bulk use one action, meta and optional document per item. For multi-search pair each header with a body. Pass index as a string or supported list. Use from and size for short pages, then sort and search_after, or return the scroll ID with search.scroll. Use _seq_no and _primary_term from a document as if_seq_no and if_primary_term on the next change.

Check errors and each item in a bulk response. Do not repeat a whole batch after partial completion. Verify task, index and document state before retrying an interrupted write. Requests and responses are limited to 128 MiB. Preserve a newly created API key securely because it is returned only once.

[REST reference](https://docs.opensearch.org/latest/api-reference/) · [Bulk operations](https://docs.opensearch.org/latest/api-reference/document-apis/bulk/)
