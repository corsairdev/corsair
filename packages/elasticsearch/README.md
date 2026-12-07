# @corsair-dev/elasticsearch

Search and administer Elasticsearch documents, indices, data streams, ingest, cluster resources, and security settings.

## Install

```bash
pnpm add @corsair-dev/elasticsearch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aliases.applyChanges` | `elasticsearch.api.aliases.applyChanges` | `write` | Update aliases and delete indices atomically. |
| `aliases.delete` | `elasticsearch.api.aliases.delete` | `destructive` | Delete an alias (DELETE /{index}/_alias/{name}). |
| `aliases.get` | `elasticsearch.api.aliases.get` | `read` | Get aliases (GET /_alias/{name}). |
| `aliases.list` | `elasticsearch.api.aliases.list` | `read` | Get aliases (GET /_alias). |
| `aliases.replace` | `elasticsearch.api.aliases.replace` | `write` | Create or update an alias. |
| `cat.aliases` | `elasticsearch.api.cat.aliases` | `read` | Get a compact list of aliases. |
| `cat.allocation` | `elasticsearch.api.cat.allocation` | `read` | Get shard allocation information. |
| `cat.circuitBreaker` | `elasticsearch.api.cat.circuitBreaker` | `read` | Get circuit breakers statistics. |
| `cat.componentTemplates` | `elasticsearch.api.cat.componentTemplates` | `read` | Get a compact list of component templates. |
| `cat.count` | `elasticsearch.api.cat.count` | `read` | Get a document count. |
| `cat.fielddata` | `elasticsearch.api.cat.fielddata` | `read` | Get field data cache information. |
| `cat.health` | `elasticsearch.api.cat.health` | `read` | Get a compact cluster health summary. |
| `cat.help` | `elasticsearch.api.cat.help` | `read` | Get CAT help (GET /_cat). |
| `cat.master` | `elasticsearch.api.cat.master` | `read` | Get master node information. |
| `cat.mlDatafeeds` | `elasticsearch.api.cat.mlDatafeeds` | `read` | Get datafeeds (GET /_cat/ml/datafeeds). |
| `cat.mlDataFrameAnalytics` | `elasticsearch.api.cat.mlDataFrameAnalytics` | `read` | Get data frame analytics jobs. |
| `cat.mlJobs` | `elasticsearch.api.cat.mlJobs` | `read` | Get anomaly detection jobs. |
| `cat.mlTrainedModels` | `elasticsearch.api.cat.mlTrainedModels` | `read` | Get trained models (GET /_cat/ml/trained_models). |
| `cat.nodeattrs` | `elasticsearch.api.cat.nodeattrs` | `read` | Get node attribute information. |
| `cat.nodes` | `elasticsearch.api.cat.nodes` | `read` | Get a compact list of nodes. |
| `cat.pendingTasks` | `elasticsearch.api.cat.pendingTasks` | `read` | Get pending task information. |
| `cat.plugins` | `elasticsearch.api.cat.plugins` | `read` | Get plugin information. |
| `cat.recovery` | `elasticsearch.api.cat.recovery` | `read` | Get shard recovery information. |
| `cat.repositories` | `elasticsearch.api.cat.repositories` | `read` | Get a compact list of snapshot repositories. |
| `cat.segments` | `elasticsearch.api.cat.segments` | `read` | Get segment information. |
| `cat.shards` | `elasticsearch.api.cat.shards` | `read` | Get shard information. |
| `cat.snapshots` | `elasticsearch.api.cat.snapshots` | `read` | Get a compact list of snapshots. |
| `cat.templates` | `elasticsearch.api.cat.templates` | `read` | Get index template information. |
| `cat.threadPool` | `elasticsearch.api.cat.threadPool` | `read` | Get thread pool statistics. |
| `cat.transforms` | `elasticsearch.api.cat.transforms` | `read` | Get transform information. |
| `ccr.autoFollowPattern.delete` | `elasticsearch.api.ccr.autoFollowPattern.delete` | `destructive` | Delete auto-follow patterns. |
| `ccr.autoFollowPattern.get` | `elasticsearch.api.ccr.autoFollowPattern.get` | `read` | Get auto-follow patterns. |
| `ccr.autoFollowPattern.replace` | `elasticsearch.api.ccr.autoFollowPattern.replace` | `write` | Create or update auto-follow patterns. |
| `ccr.follow` | `elasticsearch.api.ccr.follow` | `write` | Create a follower (PUT /{index}/_ccr/follow). |
| `ccr.followInfo` | `elasticsearch.api.ccr.followInfo` | `read` | Get follower information. |
| `ccr.followStats` | `elasticsearch.api.ccr.followStats` | `read` | Get follower stats (GET /{index}/_ccr/stats). |
| `ccr.forgetFollower` | `elasticsearch.api.ccr.forgetFollower` | `write` | Forget a follower (POST /{index}/_ccr/forget_follower). |
| `ccr.pauseAutoFollowPattern` | `elasticsearch.api.ccr.pauseAutoFollowPattern` | `write` | Pause an auto-follow pattern. |
| `ccr.pauseFollow` | `elasticsearch.api.ccr.pauseFollow` | `write` | Pause a follower (POST /{index}/_ccr/pause_follow). |
| `ccr.resumeAutoFollowPattern` | `elasticsearch.api.ccr.resumeAutoFollowPattern` | `write` | Resume an auto-follow pattern. |
| `ccr.resumeFollow` | `elasticsearch.api.ccr.resumeFollow` | `write` | Resume a follower (POST /{index}/_ccr/resume_follow). |
| `ccr.stats` | `elasticsearch.api.ccr.stats` | `read` | Get cross-cluster replication stats. |
| `ccr.unfollow` | `elasticsearch.api.ccr.unfollow` | `write` | Unfollow an index (POST /{index}/_ccr/unfollow). |
| `cluster.allocationExplain` | `elasticsearch.api.cluster.allocationExplain` | `read` | Explain the shard allocations. |
| `cluster.getClusterInfo` | `elasticsearch.api.cluster.getClusterInfo` | `read` | Get cluster subsystem info. |
| `cluster.getSettings` | `elasticsearch.api.cluster.getSettings` | `read` | Get cluster-wide settings. |
| `cluster.health` | `elasticsearch.api.cluster.health` | `read` | Get the cluster health status. |
| `cluster.indexHealth` | `elasticsearch.api.cluster.indexHealth` | `read` | Get the cluster health status. |
| `cluster.info` | `elasticsearch.api.cluster.info` | `read` | Get cluster info (GET /). |
| `cluster.nodesHotThreads` | `elasticsearch.api.cluster.nodesHotThreads` | `read` | Get the hot threads for nodes. |
| `cluster.nodesReloadSecureSettings` | `elasticsearch.api.cluster.nodesReloadSecureSettings` | `write` | Reload the keystore on nodes in the cluster. |
| `cluster.nodesUsage` | `elasticsearch.api.cluster.nodesUsage` | `read` | Get feature usage information. |
| `cluster.pendingTasks` | `elasticsearch.api.cluster.pendingTasks` | `read` | Get the pending cluster tasks. |
| `cluster.remoteInfo` | `elasticsearch.api.cluster.remoteInfo` | `read` | Get remote cluster information. |
| `cluster.reroute` | `elasticsearch.api.cluster.reroute` | `destructive` | Reroute the cluster (POST /_cluster/reroute). |
| `cluster.state` | `elasticsearch.api.cluster.state` | `read` | Get the cluster state. |
| `cluster.stats` | `elasticsearch.api.cluster.stats` | `read` | Get cluster statistics. |
| `cluster.updateSettings` | `elasticsearch.api.cluster.updateSettings` | `write` | Update the cluster settings. |
| `cluster.votingConfigExclusions.delete` | `elasticsearch.api.cluster.votingConfigExclusions.delete` | `destructive` | Clear cluster voting config exclusions. |
| `cluster.votingConfigExclusions.submit` | `elasticsearch.api.cluster.votingConfigExclusions.submit` | `write` | Update voting configuration exclusions. |
| `dataStream.indicesCreateDataStream` | `elasticsearch.api.dataStream.indicesCreateDataStream` | `write` | Create a data stream. |
| `dataStream.indicesDataStreamsStats` | `elasticsearch.api.dataStream.indicesDataStreamsStats` | `read` | Get data stream stats. |
| `dataStream.indicesDeleteDataStream` | `elasticsearch.api.dataStream.indicesDeleteDataStream` | `destructive` | Delete data streams (DELETE /_data_stream/{name}). |
| `dataStream.indicesDeleteDataStreamOptions` | `elasticsearch.api.dataStream.indicesDeleteDataStreamOptions` | `destructive` | Delete data stream options. |
| `dataStream.indicesDownsample` | `elasticsearch.api.dataStream.indicesDownsample` | `write` | Downsample an index (POST /{index}/_downsample/{target_index}). |
| `dataStream.indicesExplainDataLifecycle` | `elasticsearch.api.dataStream.indicesExplainDataLifecycle` | `read` | Get the status for a data stream lifecycle. |
| `dataStream.indicesGetDataLifecycle` | `elasticsearch.api.dataStream.indicesGetDataLifecycle` | `read` | Get data stream lifecycles. |
| `dataStream.indicesGetDataLifecycleStats` | `elasticsearch.api.dataStream.indicesGetDataLifecycleStats` | `read` | Get data stream lifecycle stats. |
| `dataStream.indicesGetDataStream` | `elasticsearch.api.dataStream.indicesGetDataStream` | `read` | Get data streams (GET /_data_stream). |
| `dataStream.indicesGetDataStreamMappings` | `elasticsearch.api.dataStream.indicesGetDataStreamMappings` | `read` | Get data stream mappings. |
| `dataStream.indicesGetDataStreamOptions` | `elasticsearch.api.dataStream.indicesGetDataStreamOptions` | `read` | Get data stream options. |
| `dataStream.indicesGetDataStreamSettings` | `elasticsearch.api.dataStream.indicesGetDataStreamSettings` | `read` | Get data stream settings. |
| `dataStream.indicesMigrateToDataStream` | `elasticsearch.api.dataStream.indicesMigrateToDataStream` | `write` | Convert an index alias to a data stream. |
| `dataStream.indicesModifyDataStream` | `elasticsearch.api.dataStream.indicesModifyDataStream` | `write` | Update data streams (POST /_data_stream/_modify). |
| `dataStream.indicesPromoteDataStream` | `elasticsearch.api.dataStream.indicesPromoteDataStream` | `write` | Promote a data stream. |
| `dataStream.indicesPutDataLifecycle` | `elasticsearch.api.dataStream.indicesPutDataLifecycle` | `write` | Update data stream lifecycles. |
| `dataStream.indicesPutDataStreamMappings` | `elasticsearch.api.dataStream.indicesPutDataStreamMappings` | `write` | Update data stream mappings. |
| `dataStream.indicesPutDataStreamOptions` | `elasticsearch.api.dataStream.indicesPutDataStreamOptions` | `write` | Update data stream options. |
| `dataStream.indicesPutDataStreamSettings` | `elasticsearch.api.dataStream.indicesPutDataStreamSettings` | `write` | Update data stream settings. |
| `documents.bulk` | `elasticsearch.api.documents.bulk` | `destructive` | Bulk index or delete documents. |
| `documents.byQueryRethrottle.delete` | `elasticsearch.api.documents.byQueryRethrottle.delete` | `write` | Throttle a delete by query operation. |
| `documents.byQueryRethrottle.update` | `elasticsearch.api.documents.byQueryRethrottle.update` | `write` | Throttle an update by query operation. |
| `documents.create` | `elasticsearch.api.documents.create` | `write` | Create or update a document in an index. |
| `documents.createWithId` | `elasticsearch.api.documents.createWithId` | `write` | Create a new document in the index. |
| `documents.delete` | `elasticsearch.api.documents.delete` | `destructive` | Delete a document (DELETE /{index}/_doc/{id}). |
| `documents.deleteByQuery` | `elasticsearch.api.documents.deleteByQuery` | `destructive` | Delete documents (POST /{index}/_delete_by_query). |
| `documents.get` | `elasticsearch.api.documents.get` | `read` | Get a document by its ID. |
| `documents.getMany` | `elasticsearch.api.documents.getMany` | `read` | Get multiple documents. |
| `documents.index` | `elasticsearch.api.documents.index` | `write` | Create or update a document in an index. |
| `documents.mtermvectors` | `elasticsearch.api.documents.mtermvectors` | `write` | Get multiple term vectors. |
| `documents.reindex` | `elasticsearch.api.documents.reindex` | `destructive` | Reindex documents (POST /_reindex). |
| `documents.reindexRethrottle` | `elasticsearch.api.documents.reindexRethrottle` | `destructive` | Throttle a reindex operation. |
| `documents.source.get` | `elasticsearch.api.documents.source.get` | `read` | Get a document's source. |
| `documents.termvectors` | `elasticsearch.api.documents.termvectors` | `write` | Get term vector information. |
| `documents.update` | `elasticsearch.api.documents.update` | `write` | Update a document (POST /{index}/_update/{id}). |
| `documents.updateByQuery` | `elasticsearch.api.documents.updateByQuery` | `destructive` | Update documents (POST /{index}/_update_by_query). |
| `enrich.policy.delete` | `elasticsearch.api.enrich.policy.delete` | `destructive` | Delete an enrich policy. |
| `enrich.policy.execute` | `elasticsearch.api.enrich.policy.execute` | `destructive` | Run an enrich policy. |
| `enrich.policy.get` | `elasticsearch.api.enrich.policy.get` | `read` | Get an enrich policy. |
| `enrich.policy.replace` | `elasticsearch.api.enrich.policy.replace` | `write` | Create an enrich policy. |
| `enrich.stats` | `elasticsearch.api.enrich.stats` | `read` | Get enrich stats (GET /_enrich/_stats). |
| `eql.delete` | `elasticsearch.api.eql.delete` | `destructive` | Delete an async EQL search. |
| `eql.get` | `elasticsearch.api.eql.get` | `read` | Get async EQL search results. |
| `eql.search` | `elasticsearch.api.eql.search` | `read` | Get EQL search results. |
| `eql.status.get` | `elasticsearch.api.eql.status.get` | `read` | Get the async EQL status. |
| `esql.asyncQuery` | `elasticsearch.api.esql.asyncQuery` | `write` | Run an async ES\|QL query. |
| `esql.asyncQueryDelete` | `elasticsearch.api.esql.asyncQueryDelete` | `destructive` | Delete an async ES\|QL query. |
| `esql.asyncQueryGet` | `elasticsearch.api.esql.asyncQueryGet` | `read` | Get async ES\|QL query results. |
| `esql.asyncQueryStop` | `elasticsearch.api.esql.asyncQueryStop` | `destructive` | Stop async ES\|QL query. |
| `esql.query` | `elasticsearch.api.esql.query` | `write` | Run an ES\|QL query (POST /_query). |
| `features.features.get` | `elasticsearch.api.features.features.get` | `read` | Get the features (GET /_features). |
| `fleet.globalCheckpoints` | `elasticsearch.api.fleet.globalCheckpoints` | `read` | Get global checkpoints. |
| `graph.explore` | `elasticsearch.api.graph.explore` | `write` | Explore graph analytics. |
| `healthReport.get` | `elasticsearch.api.healthReport.get` | `read` | Get the cluster health. |
| `ilm.explainLifecycle` | `elasticsearch.api.ilm.explainLifecycle` | `read` | Explain the lifecycle state. |
| `ilm.lifecycle.delete` | `elasticsearch.api.ilm.lifecycle.delete` | `destructive` | Delete a lifecycle policy. |
| `ilm.lifecycle.get` | `elasticsearch.api.ilm.lifecycle.get` | `read` | Get lifecycle policies. |
| `ilm.lifecycle.replace` | `elasticsearch.api.ilm.lifecycle.replace` | `write` | Create or update a lifecycle policy. |
| `ilm.migrateToDataTiers` | `elasticsearch.api.ilm.migrateToDataTiers` | `write` | Migrate to data tiers routing. |
| `ilm.moveToStep` | `elasticsearch.api.ilm.moveToStep` | `write` | Move to a lifecycle step. |
| `ilm.policy.remove` | `elasticsearch.api.ilm.policy.remove` | `write` | Remove policies from an index. |
| `ilm.retry` | `elasticsearch.api.ilm.retry` | `write` | Retry a policy (POST /{index}/_ilm/retry). |
| `ilm.start` | `elasticsearch.api.ilm.start` | `destructive` | Start the ILM plugin. |
| `ilm.status.get` | `elasticsearch.api.ilm.status.get` | `read` | Get the ILM status (GET /_ilm/status). |
| `ilm.stop` | `elasticsearch.api.ilm.stop` | `destructive` | Stop the ILM plugin (POST /_ilm/stop). |
| `indexTemplates.delete` | `elasticsearch.api.indexTemplates.delete` | `destructive` | Delete an index template. |
| `indexTemplates.get` | `elasticsearch.api.indexTemplates.get` | `read` | Get index templates (GET /_index_template/{name}). |
| `indexTemplates.list` | `elasticsearch.api.indexTemplates.list` | `read` | Get index templates (GET /_index_template). |
| `indexTemplates.replace` | `elasticsearch.api.indexTemplates.replace` | `write` | Create or update an index template. |
| `indices.analyze` | `elasticsearch.api.indices.analyze` | `read` | Get tokens from text analysis. |
| `indices.block.add` | `elasticsearch.api.indices.block.add` | `write` | Add an index block (PUT /{index}/_block/{block}). |
| `indices.block.remove` | `elasticsearch.api.indices.block.remove` | `destructive` | Remove an index block. |
| `indices.cache.clear` | `elasticsearch.api.indices.cache.clear` | `destructive` | Clear the cache (POST /_cache/clear). |
| `indices.clone` | `elasticsearch.api.indices.clone` | `write` | Clone an index (PUT /{index}/_clone/{target}). |
| `indices.close` | `elasticsearch.api.indices.close` | `destructive` | Close an index (POST /{index}/_close). |
| `indices.clusterDeleteComponentTemplate` | `elasticsearch.api.indices.clusterDeleteComponentTemplate` | `destructive` | Delete component templates. |
| `indices.clusterGetComponentTemplate` | `elasticsearch.api.indices.clusterGetComponentTemplate` | `read` | Get component templates. |
| `indices.clusterPutComponentTemplate` | `elasticsearch.api.indices.clusterPutComponentTemplate` | `write` | Create or update a component template. |
| `indices.create` | `elasticsearch.api.indices.create` | `write` | Create an index (PUT /{index}). |
| `indices.danglingIndicesDeleteDanglingIndex` | `elasticsearch.api.indices.danglingIndicesDeleteDanglingIndex` | `destructive` | Delete a dangling index. |
| `indices.danglingIndicesImportDanglingIndex` | `elasticsearch.api.indices.danglingIndicesImportDanglingIndex` | `write` | Import a dangling index. |
| `indices.danglingIndicesListDanglingIndices` | `elasticsearch.api.indices.danglingIndicesListDanglingIndices` | `read` | Get the dangling indices. |
| `indices.dataLifecycle.delete` | `elasticsearch.api.indices.dataLifecycle.delete` | `destructive` | Delete data stream lifecycles. |
| `indices.deleteMany` | `elasticsearch.api.indices.deleteMany` | `destructive` | Delete indices (DELETE /{index}). |
| `indices.fieldMapping.get` | `elasticsearch.api.indices.fieldMapping.get` | `read` | Get field mapping definitions. |
| `indices.flush` | `elasticsearch.api.indices.flush` | `write` | Flush data streams or indices. |
| `indices.forcemerge` | `elasticsearch.api.indices.forcemerge` | `write` | Force a merge (POST /_forcemerge). |
| `indices.get` | `elasticsearch.api.indices.get` | `read` | Get index information. |
| `indices.getMapping` | `elasticsearch.api.indices.getMapping` | `read` | Get mapping definitions. |
| `indices.getSettings` | `elasticsearch.api.indices.getSettings` | `read` | Get index settings (GET /{index}/_settings). |
| `indices.indexTemplate.simulate` | `elasticsearch.api.indices.indexTemplate.simulate` | `read` | Simulate an index (POST /_index_template/_simulate_index/{name}). |
| `indices.list` | `elasticsearch.api.indices.list` | `read` | Get a compact list of indices. |
| `indices.open` | `elasticsearch.api.indices.open` | `write` | Open a closed index (POST /{index}/_open). |
| `indices.query.validate` | `elasticsearch.api.indices.query.validate` | `write` | Validate a query (POST /_validate/query). |
| `indices.recovery` | `elasticsearch.api.indices.recovery` | `read` | Get index recovery information. |
| `indices.refresh` | `elasticsearch.api.indices.refresh` | `write` | Refresh an index (POST /{index}/_refresh). |
| `indices.reloadSearchAnalyzers` | `elasticsearch.api.indices.reloadSearchAnalyzers` | `write` | Reload search analyzers. |
| `indices.resolveCluster` | `elasticsearch.api.indices.resolveCluster` | `read` | Resolve the cluster (GET /_resolve/cluster). |
| `indices.resolveIndex` | `elasticsearch.api.indices.resolveIndex` | `write` | Resolve indices (POST /_resolve/index/{name}). |
| `indices.rollover` | `elasticsearch.api.indices.rollover` | `write` | Roll over to a new index. |
| `indices.segments` | `elasticsearch.api.indices.segments` | `read` | Get index segments (GET /_segments). |
| `indices.shardStores` | `elasticsearch.api.indices.shardStores` | `read` | Get index shard stores. |
| `indices.shrink` | `elasticsearch.api.indices.shrink` | `write` | Shrink an index (PUT /{index}/_shrink/{target}). |
| `indices.split` | `elasticsearch.api.indices.split` | `write` | Split an index (PUT /{index}/_split/{target}). |
| `indices.stats` | `elasticsearch.api.indices.stats` | `read` | Get index statistics. |
| `indices.template.simulate` | `elasticsearch.api.indices.template.simulate` | `read` | Simulate an index template. |
| `indices.updateMapping` | `elasticsearch.api.indices.updateMapping` | `write` | Update field mappings. |
| `indices.updateSettings` | `elasticsearch.api.indices.updateSettings` | `write` | Update index settings. |
| `inference.ai21.replace` | `elasticsearch.api.inference.ai21.replace` | `write` | Create a AI21 inference endpoint. |
| `inference.alibabacloud.replace` | `elasticsearch.api.inference.alibabacloud.replace` | `write` | Create an AlibabaCloud AI Search inference endpoint. |
| `inference.amazonbedrock.replace` | `elasticsearch.api.inference.amazonbedrock.replace` | `write` | Create an Amazon Bedrock inference endpoint. |
| `inference.amazonsagemaker.replace` | `elasticsearch.api.inference.amazonsagemaker.replace` | `write` | Create an Amazon SageMaker inference endpoint. |
| `inference.anthropic.replace` | `elasticsearch.api.inference.anthropic.replace` | `write` | Create an Anthropic inference endpoint. |
| `inference.azureaistudio.replace` | `elasticsearch.api.inference.azureaistudio.replace` | `write` | Create an Azure AI studio inference endpoint. |
| `inference.azureopenai.replace` | `elasticsearch.api.inference.azureopenai.replace` | `write` | Create an Azure OpenAI inference endpoint. |
| `inference.chatCompletionUnified` | `elasticsearch.api.inference.chatCompletionUnified` | `write` | Perform chat completion inference on the service. |
| `inference.cohere.replace` | `elasticsearch.api.inference.cohere.replace` | `write` | Create a Cohere inference endpoint. |
| `inference.completion` | `elasticsearch.api.inference.completion` | `write` | Perform completion inference on the service. |
| `inference.contextualai.replace` | `elasticsearch.api.inference.contextualai.replace` | `write` | Create an Contextual AI inference endpoint. |
| `inference.custom.replace` | `elasticsearch.api.inference.custom.replace` | `write` | Create a custom inference endpoint. |
| `inference.deepseek.replace` | `elasticsearch.api.inference.deepseek.replace` | `write` | Create a DeepSeek inference endpoint. |
| `inference.delete` | `elasticsearch.api.inference.delete` | `destructive` | Delete an inference endpoint. |
| `inference.elasticsearch.replace` | `elasticsearch.api.inference.elasticsearch.replace` | `write` | Create an Elasticsearch inference endpoint. |
| `inference.fireworksai.replace` | `elasticsearch.api.inference.fireworksai.replace` | `write` | Create a Fireworks AI inference endpoint. |
| `inference.get` | `elasticsearch.api.inference.get` | `read` | Get an inference endpoint. |
| `inference.googleaistudio.replace` | `elasticsearch.api.inference.googleaistudio.replace` | `write` | Create an Google AI Studio inference endpoint. |
| `inference.googlevertexai.replace` | `elasticsearch.api.inference.googlevertexai.replace` | `write` | Create a Google Vertex AI inference endpoint. |
| `inference.groq.replace` | `elasticsearch.api.inference.groq.replace` | `write` | Create a Groq inference endpoint. |
| `inference.huggingFace.replace` | `elasticsearch.api.inference.huggingFace.replace` | `write` | Create a Hugging Face inference endpoint. |
| `inference.inference` | `elasticsearch.api.inference.inference` | `write` | Perform inference on the service. |
| `inference.jinaai.replace` | `elasticsearch.api.inference.jinaai.replace` | `write` | Create an JinaAI inference endpoint. |
| `inference.llama.replace` | `elasticsearch.api.inference.llama.replace` | `write` | Create a Llama inference endpoint. |
| `inference.mistral.replace` | `elasticsearch.api.inference.mistral.replace` | `write` | Create a Mistral inference endpoint. |
| `inference.nvidia.replace` | `elasticsearch.api.inference.nvidia.replace` | `write` | Create an Nvidia inference endpoint. |
| `inference.openai.replace` | `elasticsearch.api.inference.openai.replace` | `write` | Create an OpenAI inference endpoint. |
| `inference.openshiftAi.replace` | `elasticsearch.api.inference.openshiftAi.replace` | `write` | Create an OpenShift AI inference endpoint. |
| `inference.put` | `elasticsearch.api.inference.put` | `write` | Create an inference endpoint. |
| `inference.regionPolicy.delete` | `elasticsearch.api.inference.regionPolicy.delete` | `destructive` | Delete the inference region policy. |
| `inference.regionPolicy.get` | `elasticsearch.api.inference.regionPolicy.get` | `read` | Get the inference region policy. |
| `inference.regionPolicy.replace` | `elasticsearch.api.inference.regionPolicy.replace` | `write` | Create or update the inference region policy. |
| `inference.rerank` | `elasticsearch.api.inference.rerank` | `write` | Perform reranking inference on the service. |
| `inference.sparseEmbedding` | `elasticsearch.api.inference.sparseEmbedding` | `write` | Perform sparse embedding inference on the service. |
| `inference.streamCompletion` | `elasticsearch.api.inference.streamCompletion` | `write` | Perform streaming completion inference on the service. |
| `inference.textEmbedding` | `elasticsearch.api.inference.textEmbedding` | `write` | Perform text embedding inference on the service. |
| `inference.update` | `elasticsearch.api.inference.update` | `write` | Update an inference endpoint. |
| `inference.voyageai.replace` | `elasticsearch.api.inference.voyageai.replace` | `write` | Create a VoyageAI inference endpoint. |
| `inference.watsonx.replace` | `elasticsearch.api.inference.watsonx.replace` | `write` | Create a Watsonx inference endpoint. |
| `ingest.geoipDatabase.delete` | `elasticsearch.api.ingest.geoipDatabase.delete` | `destructive` | Delete GeoIP database configurations. |
| `ingest.geoipDatabase.get` | `elasticsearch.api.ingest.geoipDatabase.get` | `read` | Get GeoIP database configurations. |
| `ingest.geoipDatabase.replace` | `elasticsearch.api.ingest.geoipDatabase.replace` | `write` | Create or update a GeoIP database configuration. |
| `ingest.geoIpStats` | `elasticsearch.api.ingest.geoIpStats` | `read` | Get GeoIP statistics. |
| `ingest.ipLocationDatabase.delete` | `elasticsearch.api.ingest.ipLocationDatabase.delete` | `destructive` | Delete IP geolocation database configurations. |
| `ingest.ipLocationDatabase.get` | `elasticsearch.api.ingest.ipLocationDatabase.get` | `read` | Get IP geolocation database configurations. |
| `ingest.ipLocationDatabase.replace` | `elasticsearch.api.ingest.ipLocationDatabase.replace` | `write` | Create or update an IP geolocation database configuration. |
| `ingest.processorGrok` | `elasticsearch.api.ingest.processorGrok` | `read` | Run a grok processor. |
| `license.basicStatus.get` | `elasticsearch.api.license.basicStatus.get` | `read` | Get the basic license status. |
| `license.delete` | `elasticsearch.api.license.delete` | `destructive` | Delete the license (DELETE /_license). |
| `license.get` | `elasticsearch.api.license.get` | `read` | Get license information. |
| `license.post` | `elasticsearch.api.license.post` | `write` | Update the license (PUT /_license). |
| `license.startBasic.submit` | `elasticsearch.api.license.startBasic.submit` | `destructive` | Start a basic license. |
| `license.startTrial.submit` | `elasticsearch.api.license.startTrial.submit` | `destructive` | Start a trial (POST /_license/start_trial). |
| `license.trialStatus.get` | `elasticsearch.api.license.trialStatus.get` | `read` | Get the trial status. |
| `logstash.pipeline.delete` | `elasticsearch.api.logstash.pipeline.delete` | `destructive` | Delete a Logstash pipeline. |
| `logstash.pipeline.get` | `elasticsearch.api.logstash.pipeline.get` | `read` | Get Logstash pipelines. |
| `logstash.pipeline.replace` | `elasticsearch.api.logstash.pipeline.replace` | `write` | Create or update a Logstash pipeline. |
| `migration.deprecations` | `elasticsearch.api.migration.deprecations` | `read` | Get deprecation information. |
| `migration.featureUpgrade.submit` | `elasticsearch.api.migration.featureUpgrade.submit` | `destructive` | Start the feature migration. |
| `migration.featureUpgradeStatus.get` | `elasticsearch.api.migration.featureUpgradeStatus.get` | `read` | Get feature migration information. |
| `migration.indicesCancelMigrateReindex` | `elasticsearch.api.migration.indicesCancelMigrateReindex` | `destructive` | Cancel a migration reindex operation. |
| `migration.indicesCreateFrom` | `elasticsearch.api.migration.indicesCreateFrom` | `write` | Create an index from a source index. |
| `migration.indicesGetMigrateReindexStatus` | `elasticsearch.api.migration.indicesGetMigrateReindexStatus` | `read` | Get the migration reindexing status. |
| `migration.indicesMigrateReindex` | `elasticsearch.api.migration.indicesMigrateReindex` | `destructive` | Reindex legacy backing indices. |
| `ml.info` | `elasticsearch.api.ml.info` | `read` | Get machine learning information. |
| `ml.memoryStats.get` | `elasticsearch.api.ml.memoryStats.get` | `read` | Get machine learning memory usage info. |
| `ml.upgradeMode.set` | `elasticsearch.api.ml.upgradeMode.set` | `write` | Set upgrade_mode for ML indices. |
| `mlAnomaly.mlCloseJob` | `elasticsearch.api.mlAnomaly.mlCloseJob` | `write` | Close anomaly detection jobs. |
| `mlAnomaly.mlDeleteCalendar` | `elasticsearch.api.mlAnomaly.mlDeleteCalendar` | `destructive` | Delete a calendar (DELETE /_ml/calendars/{calendar_id}). |
| `mlAnomaly.mlDeleteCalendarEvent` | `elasticsearch.api.mlAnomaly.mlDeleteCalendarEvent` | `destructive` | Delete events from a calendar. |
| `mlAnomaly.mlDeleteCalendarJob` | `elasticsearch.api.mlAnomaly.mlDeleteCalendarJob` | `destructive` | Delete anomaly jobs from a calendar. |
| `mlAnomaly.mlDeleteDatafeed` | `elasticsearch.api.mlAnomaly.mlDeleteDatafeed` | `destructive` | Delete a datafeed (DELETE /_ml/datafeeds/{datafeed_id}). |
| `mlAnomaly.mlDeleteExpiredData` | `elasticsearch.api.mlAnomaly.mlDeleteExpiredData` | `destructive` | Delete expired ML data. |
| `mlAnomaly.mlDeleteFilter` | `elasticsearch.api.mlAnomaly.mlDeleteFilter` | `destructive` | Delete a filter (DELETE /_ml/filters/{filter_id}). |
| `mlAnomaly.mlDeleteForecast` | `elasticsearch.api.mlAnomaly.mlDeleteForecast` | `destructive` | Delete forecasts from a job. |
| `mlAnomaly.mlDeleteJob` | `elasticsearch.api.mlAnomaly.mlDeleteJob` | `destructive` | Delete an anomaly detection job. |
| `mlAnomaly.mlDeleteModelSnapshot` | `elasticsearch.api.mlAnomaly.mlDeleteModelSnapshot` | `destructive` | Delete a model snapshot. |
| `mlAnomaly.mlEstimateModelMemory` | `elasticsearch.api.mlAnomaly.mlEstimateModelMemory` | `read` | Estimate job model memory usage. |
| `mlAnomaly.mlForecast` | `elasticsearch.api.mlAnomaly.mlForecast` | `write` | Predict future behavior of a time series. |
| `mlAnomaly.mlGetBuckets` | `elasticsearch.api.mlAnomaly.mlGetBuckets` | `write` | Get anomaly detection job results for buckets. |
| `mlAnomaly.mlGetCalendarEvents` | `elasticsearch.api.mlAnomaly.mlGetCalendarEvents` | `read` | Get info about events in calendars. |
| `mlAnomaly.mlGetCalendars` | `elasticsearch.api.mlAnomaly.mlGetCalendars` | `write` | Get calendar configuration info. |
| `mlAnomaly.mlGetCategories` | `elasticsearch.api.mlAnomaly.mlGetCategories` | `write` | Get anomaly detection job results for categories. |
| `mlAnomaly.mlGetDatafeeds` | `elasticsearch.api.mlAnomaly.mlGetDatafeeds` | `read` | Get datafeeds configuration info. |
| `mlAnomaly.mlGetDatafeedStats` | `elasticsearch.api.mlAnomaly.mlGetDatafeedStats` | `read` | Get datafeed stats (GET /_ml/datafeeds/{datafeed_id}/_stats). |
| `mlAnomaly.mlGetFilters` | `elasticsearch.api.mlAnomaly.mlGetFilters` | `read` | Get filters (GET /_ml/filters). |
| `mlAnomaly.mlGetInfluencers` | `elasticsearch.api.mlAnomaly.mlGetInfluencers` | `write` | Get anomaly detection job results for influencers. |
| `mlAnomaly.mlGetJobs` | `elasticsearch.api.mlAnomaly.mlGetJobs` | `read` | Get anomaly detection jobs configuration info. |
| `mlAnomaly.mlGetJobStats` | `elasticsearch.api.mlAnomaly.mlGetJobStats` | `read` | Get anomaly detection job stats. |
| `mlAnomaly.mlGetModelSnapshots` | `elasticsearch.api.mlAnomaly.mlGetModelSnapshots` | `write` | Get model snapshots info. |
| `mlAnomaly.mlGetModelSnapshotUpgradeStats` | `elasticsearch.api.mlAnomaly.mlGetModelSnapshotUpgradeStats` | `read` | Get anomaly detection job model snapshot upgrade usage info. |
| `mlAnomaly.mlGetOverallBuckets` | `elasticsearch.api.mlAnomaly.mlGetOverallBuckets` | `write` | Get overall bucket results. |
| `mlAnomaly.mlGetRecords` | `elasticsearch.api.mlAnomaly.mlGetRecords` | `write` | Get anomaly records for an anomaly detection job. |
| `mlAnomaly.mlOpenJob` | `elasticsearch.api.mlAnomaly.mlOpenJob` | `write` | Open anomaly detection jobs. |
| `mlAnomaly.mlPostCalendarEvents` | `elasticsearch.api.mlAnomaly.mlPostCalendarEvents` | `write` | Add scheduled events to the calendar. |
| `mlAnomaly.mlPreviewDatafeed` | `elasticsearch.api.mlAnomaly.mlPreviewDatafeed` | `read` | Preview a datafeed (POST /_ml/datafeeds/{datafeed_id}/_preview). |
| `mlAnomaly.mlPutCalendar` | `elasticsearch.api.mlAnomaly.mlPutCalendar` | `write` | Create a calendar (PUT /_ml/calendars/{calendar_id}). |
| `mlAnomaly.mlPutCalendarJob` | `elasticsearch.api.mlAnomaly.mlPutCalendarJob` | `write` | Add anomaly detection job to calendar. |
| `mlAnomaly.mlPutDatafeed` | `elasticsearch.api.mlAnomaly.mlPutDatafeed` | `write` | Create a datafeed (PUT /_ml/datafeeds/{datafeed_id}). |
| `mlAnomaly.mlPutFilter` | `elasticsearch.api.mlAnomaly.mlPutFilter` | `write` | Create a filter (PUT /_ml/filters/{filter_id}). |
| `mlAnomaly.mlPutJob` | `elasticsearch.api.mlAnomaly.mlPutJob` | `write` | Create an anomaly detection job. |
| `mlAnomaly.mlResetJob` | `elasticsearch.api.mlAnomaly.mlResetJob` | `destructive` | Reset an anomaly detection job. |
| `mlAnomaly.mlRevertModelSnapshot` | `elasticsearch.api.mlAnomaly.mlRevertModelSnapshot` | `write` | Revert to a snapshot. |
| `mlAnomaly.mlStartDatafeed` | `elasticsearch.api.mlAnomaly.mlStartDatafeed` | `destructive` | Start datafeeds (POST /_ml/datafeeds/{datafeed_id}/_start). |
| `mlAnomaly.mlStopDatafeed` | `elasticsearch.api.mlAnomaly.mlStopDatafeed` | `destructive` | Stop datafeeds (POST /_ml/datafeeds/{datafeed_id}/_stop). |
| `mlAnomaly.mlUpdateDatafeed` | `elasticsearch.api.mlAnomaly.mlUpdateDatafeed` | `write` | Update a datafeed (POST /_ml/datafeeds/{datafeed_id}/_update). |
| `mlAnomaly.mlUpdateFilter` | `elasticsearch.api.mlAnomaly.mlUpdateFilter` | `write` | Update a filter (POST /_ml/filters/{filter_id}/_update). |
| `mlAnomaly.mlUpdateJob` | `elasticsearch.api.mlAnomaly.mlUpdateJob` | `write` | Update an anomaly detection job. |
| `mlAnomaly.mlUpdateModelSnapshot` | `elasticsearch.api.mlAnomaly.mlUpdateModelSnapshot` | `write` | Update a snapshot (POST /_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_update). |
| `mlAnomaly.mlUpgradeJobSnapshot` | `elasticsearch.api.mlAnomaly.mlUpgradeJobSnapshot` | `write` | Upgrade a snapshot (POST /_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_upgrade). |
| `mlDataFrame.mlDeleteDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlDeleteDataFrameAnalytics` | `destructive` | Delete a data frame analytics job. |
| `mlDataFrame.mlEvaluateDataFrame` | `elasticsearch.api.mlDataFrame.mlEvaluateDataFrame` | `write` | Evaluate data frame analytics. |
| `mlDataFrame.mlExplainDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlExplainDataFrameAnalytics` | `read` | Explain data frame analytics config. |
| `mlDataFrame.mlGetDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlGetDataFrameAnalytics` | `read` | Get data frame analytics job configuration info. |
| `mlDataFrame.mlGetDataFrameAnalyticsStats` | `elasticsearch.api.mlDataFrame.mlGetDataFrameAnalyticsStats` | `read` | Get data frame analytics job stats. |
| `mlDataFrame.mlPreviewDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlPreviewDataFrameAnalytics` | `read` | Preview features used by data frame analytics. |
| `mlDataFrame.mlPutDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlPutDataFrameAnalytics` | `write` | Create a data frame analytics job. |
| `mlDataFrame.mlStartDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlStartDataFrameAnalytics` | `destructive` | Start a data frame analytics job. |
| `mlDataFrame.mlStopDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlStopDataFrameAnalytics` | `destructive` | Stop data frame analytics jobs. |
| `mlDataFrame.mlUpdateDataFrameAnalytics` | `elasticsearch.api.mlDataFrame.mlUpdateDataFrameAnalytics` | `write` | Update a data frame analytics job. |
| `mlTrainedModel.mlClearTrainedModelDeploymentCache` | `elasticsearch.api.mlTrainedModel.mlClearTrainedModelDeploymentCache` | `destructive` | Clear trained model deployment cache. |
| `mlTrainedModel.mlDeleteTrainedModel` | `elasticsearch.api.mlTrainedModel.mlDeleteTrainedModel` | `destructive` | Delete an unreferenced trained model. |
| `mlTrainedModel.mlDeleteTrainedModelAlias` | `elasticsearch.api.mlTrainedModel.mlDeleteTrainedModelAlias` | `destructive` | Delete a trained model alias. |
| `mlTrainedModel.mlGetTrainedModels` | `elasticsearch.api.mlTrainedModel.mlGetTrainedModels` | `read` | Get trained model configuration info. |
| `mlTrainedModel.mlGetTrainedModelsStats` | `elasticsearch.api.mlTrainedModel.mlGetTrainedModelsStats` | `read` | Get trained models usage info. |
| `mlTrainedModel.mlInferTrainedModel` | `elasticsearch.api.mlTrainedModel.mlInferTrainedModel` | `destructive` | Evaluate a trained model. |
| `mlTrainedModel.mlPutTrainedModel` | `elasticsearch.api.mlTrainedModel.mlPutTrainedModel` | `write` | Create a trained model. |
| `mlTrainedModel.mlPutTrainedModelAlias` | `elasticsearch.api.mlTrainedModel.mlPutTrainedModelAlias` | `write` | Create or update a trained model alias. |
| `mlTrainedModel.mlPutTrainedModelDefinitionPart` | `elasticsearch.api.mlTrainedModel.mlPutTrainedModelDefinitionPart` | `write` | Create part of a trained model definition. |
| `mlTrainedModel.mlPutTrainedModelVocabulary` | `elasticsearch.api.mlTrainedModel.mlPutTrainedModelVocabulary` | `write` | Create a trained model vocabulary. |
| `mlTrainedModel.mlStartTrainedModelDeployment` | `elasticsearch.api.mlTrainedModel.mlStartTrainedModelDeployment` | `destructive` | Start a trained model deployment. |
| `mlTrainedModel.mlStopTrainedModelDeployment` | `elasticsearch.api.mlTrainedModel.mlStopTrainedModelDeployment` | `destructive` | Stop a trained model deployment. |
| `mlTrainedModel.mlUpdateTrainedModelDeployment` | `elasticsearch.api.mlTrainedModel.mlUpdateTrainedModelDeployment` | `write` | Update a trained model deployment. |
| `nodes.get` | `elasticsearch.api.nodes.get` | `read` | Get node information. |
| `nodes.list` | `elasticsearch.api.nodes.list` | `read` | Get node information. |
| `nodes.stats` | `elasticsearch.api.nodes.stats` | `read` | Get node statistics (GET /_nodes/stats). |
| `pipelines.delete` | `elasticsearch.api.pipelines.delete` | `destructive` | Delete pipelines (DELETE /_ingest/pipeline/{id}). |
| `pipelines.get` | `elasticsearch.api.pipelines.get` | `read` | Get pipelines (GET /_ingest/pipeline/{id}). |
| `pipelines.list` | `elasticsearch.api.pipelines.list` | `read` | Get pipelines (GET /_ingest/pipeline). |
| `pipelines.replace` | `elasticsearch.api.pipelines.replace` | `write` | Create or update a pipeline. |
| `pipelines.simulate` | `elasticsearch.api.pipelines.simulate` | `read` | Simulate a pipeline (POST /_ingest/pipeline/{id}/_simulate). |
| `queryRules.rule.delete` | `elasticsearch.api.queryRules.rule.delete` | `destructive` | Delete a query rule (DELETE /_query_rules/{ruleset_id}/_rule/{rule_id}). |
| `queryRules.rule.get` | `elasticsearch.api.queryRules.rule.get` | `read` | Get a query rule (GET /_query_rules/{ruleset_id}/_rule/{rule_id}). |
| `queryRules.rule.replace` | `elasticsearch.api.queryRules.rule.replace` | `write` | Create or update a query rule. |
| `queryRules.ruleset.delete` | `elasticsearch.api.queryRules.ruleset.delete` | `destructive` | Delete a query ruleset. |
| `queryRules.ruleset.get` | `elasticsearch.api.queryRules.ruleset.get` | `read` | Get a query ruleset (GET /_query_rules/{ruleset_id}). |
| `queryRules.ruleset.replace` | `elasticsearch.api.queryRules.ruleset.replace` | `write` | Create or update a query ruleset. |
| `queryRules.rulesets.list` | `elasticsearch.api.queryRules.rulesets.list` | `read` | Get all query rulesets. |
| `queryRules.test` | `elasticsearch.api.queryRules.test` | `write` | Test a query ruleset. |
| `reindex.reindex.cancel` | `elasticsearch.api.reindex.reindex.cancel` | `destructive` | Cancel an ongoing reindex task. |
| `reindex.reindex.get` | `elasticsearch.api.reindex.reindex.get` | `read` | Get the status and progress of a specific reindex task. |
| `reindex.reindex.list` | `elasticsearch.api.reindex.reindex.list` | `read` | Get information about all currently running reindex tasks. |
| `script.script.delete` | `elasticsearch.api.script.script.delete` | `destructive` | Delete a script or search template. |
| `script.script.get` | `elasticsearch.api.script.script.get` | `read` | Get a script or search template. |
| `script.script.replace` | `elasticsearch.api.script.script.replace` | `write` | Create or update a script or search template. |
| `script.scriptContext.get` | `elasticsearch.api.script.scriptContext.get` | `read` | Get script contexts (GET /_script_context). |
| `script.scriptLanguages.get` | `elasticsearch.api.script.scriptLanguages.get` | `read` | Get script languages. |
| `search.asyncSearchDelete` | `elasticsearch.api.search.asyncSearchDelete` | `destructive` | Delete an async search. |
| `search.asyncSearchGet` | `elasticsearch.api.search.asyncSearchGet` | `read` | Get async search results. |
| `search.asyncSearchStatus` | `elasticsearch.api.search.asyncSearchStatus` | `read` | Get the async search status. |
| `search.asyncSearchSubmit` | `elasticsearch.api.search.asyncSearchSubmit` | `read` | Run an async search (POST /_async_search). |
| `search.clearScroll` | `elasticsearch.api.search.clearScroll` | `destructive` | Clear a scrolling search. |
| `search.closePointInTime` | `elasticsearch.api.search.closePointInTime` | `destructive` | Close a point in time. |
| `search.count` | `elasticsearch.api.search.count` | `read` | Count search results. |
| `search.explain` | `elasticsearch.api.search.explain` | `read` | Explain a document match result. |
| `search.fieldCaps` | `elasticsearch.api.search.fieldCaps` | `write` | Get the field capabilities. |
| `search.getScrollPage` | `elasticsearch.api.search.getScrollPage` | `read` | Run a scrolling search. |
| `search.msearch` | `elasticsearch.api.search.msearch` | `write` | Run multiple searches. |
| `search.msearchTemplate` | `elasticsearch.api.search.msearchTemplate` | `write` | Run multiple templated searches. |
| `search.mvt` | `elasticsearch.api.search.mvt` | `read` | Search a vector tile. |
| `search.openPointInTime` | `elasticsearch.api.search.openPointInTime` | `read` | Open a point in time. |
| `search.query` | `elasticsearch.api.search.query` | `read` | Run a search (POST /_search). |
| `search.queryIndex` | `elasticsearch.api.search.queryIndex` | `read` | Run a search (POST /{index}/_search). |
| `search.rankEval` | `elasticsearch.api.search.rankEval` | `write` | Evaluate ranked search results. |
| `search.renderSearchTemplate` | `elasticsearch.api.search.renderSearchTemplate` | `read` | Render a search template. |
| `search.shards` | `elasticsearch.api.search.shards` | `read` | Get the search shards. |
| `search.template` | `elasticsearch.api.search.template` | `read` | Run a search with a search template. |
| `search.termsEnum` | `elasticsearch.api.search.termsEnum` | `write` | Get terms in an index. |
| `searchableSnapshots.mount` | `elasticsearch.api.searchableSnapshots.mount` | `write` | Mount a snapshot (POST /_snapshot/{repository}/{snapshot}/_mount). |
| `searchableSnapshots.stats` | `elasticsearch.api.searchableSnapshots.stats` | `read` | Get searchable snapshot statistics. |
| `security.apiKey.create` | `elasticsearch.api.security.apiKey.create` | `write` | Create an API key (PUT /_security/api_key). |
| `security.apiKey.get` | `elasticsearch.api.security.apiKey.get` | `read` | Get API key information. |
| `security.apiKey.update` | `elasticsearch.api.security.apiKey.update` | `write` | Update an API key (PUT /_security/api_key/{id}). |
| `security.apiKeyCache.clear` | `elasticsearch.api.security.apiKeyCache.clear` | `destructive` | Clear the API key cache. |
| `security.apiKeys.query` | `elasticsearch.api.security.apiKeys.query` | `write` | Find API keys with a query. |
| `security.authenticate` | `elasticsearch.api.security.authenticate` | `read` | Authenticate a user (GET /_security/_authenticate). |
| `security.builtinPrivileges.get` | `elasticsearch.api.security.builtinPrivileges.get` | `read` | Get builtin privileges. |
| `security.bulkDeleteRole` | `elasticsearch.api.security.bulkDeleteRole` | `destructive` | Bulk delete roles (DELETE /_security/role). |
| `security.bulkPutRole` | `elasticsearch.api.security.bulkPutRole` | `write` | Bulk create or update roles. |
| `security.bulkUpdateApiKeys` | `elasticsearch.api.security.bulkUpdateApiKeys` | `write` | Bulk update API keys. |
| `security.cachedPrivileges.clear` | `elasticsearch.api.security.cachedPrivileges.clear` | `destructive` | Clear the privileges cache. |
| `security.cachedRealms.clear` | `elasticsearch.api.security.cachedRealms.clear` | `destructive` | Clear the user cache. |
| `security.cachedRoles.clear` | `elasticsearch.api.security.cachedRoles.clear` | `destructive` | Clear the roles cache. |
| `security.cachedServiceTokens.clear` | `elasticsearch.api.security.cachedServiceTokens.clear` | `destructive` | Clear service account token caches. |
| `security.changePassword` | `elasticsearch.api.security.changePassword` | `destructive` | Change passwords (PUT /_security/user/{username}/_password). |
| `security.crossClusterApiKey.create` | `elasticsearch.api.security.crossClusterApiKey.create` | `write` | Create a cross-cluster API key. |
| `security.crossClusterApiKey.update` | `elasticsearch.api.security.crossClusterApiKey.update` | `write` | Update a cross-cluster API key. |
| `security.delegatePki` | `elasticsearch.api.security.delegatePki` | `write` | Delegate PKI authentication. |
| `security.enrollKibana` | `elasticsearch.api.security.enrollKibana` | `read` | Enroll Kibana (GET /_security/enroll/kibana). |
| `security.enrollNode` | `elasticsearch.api.security.enrollNode` | `read` | Enroll a node (GET /_security/enroll/node). |
| `security.grantApiKey` | `elasticsearch.api.security.grantApiKey` | `write` | Grant an API key (POST /_security/api_key/grant). |
| `security.hasPrivileges` | `elasticsearch.api.security.hasPrivileges` | `write` | Check user privileges. |
| `security.hasPrivilegesUserProfile` | `elasticsearch.api.security.hasPrivilegesUserProfile` | `read` | Check user profile privileges. |
| `security.invalidateApiKey` | `elasticsearch.api.security.invalidateApiKey` | `destructive` | Invalidate API keys (DELETE /_security/api_key). |
| `security.invalidateToken` | `elasticsearch.api.security.invalidateToken` | `destructive` | Invalidate a token (DELETE /_security/oauth2/token). |
| `security.oidcAuthenticate` | `elasticsearch.api.security.oidcAuthenticate` | `write` | Authenticate OpenID Connect. |
| `security.oidcLogout` | `elasticsearch.api.security.oidcLogout` | `write` | Logout of OpenID Connect. |
| `security.oidcPrepareAuthentication` | `elasticsearch.api.security.oidcPrepareAuthentication` | `write` | Prepare OpenID connect authentication. |
| `security.privileges.delete` | `elasticsearch.api.security.privileges.delete` | `destructive` | Delete application privileges. |
| `security.privileges.get` | `elasticsearch.api.security.privileges.get` | `read` | Get application privileges. |
| `security.privileges.replace` | `elasticsearch.api.security.privileges.replace` | `write` | Create or update application privileges. |
| `security.role.delete` | `elasticsearch.api.security.role.delete` | `destructive` | Delete roles (DELETE /_security/role/{name}). |
| `security.role.get` | `elasticsearch.api.security.role.get` | `read` | Get roles (GET /_security/role/{name}). |
| `security.role.query` | `elasticsearch.api.security.role.query` | `write` | Find roles with a query. |
| `security.role.replace` | `elasticsearch.api.security.role.replace` | `write` | Create or update roles. |
| `security.roleMapping.delete` | `elasticsearch.api.security.roleMapping.delete` | `destructive` | Delete role mappings. |
| `security.roleMapping.get` | `elasticsearch.api.security.roleMapping.get` | `read` | Get role mappings (GET /_security/role_mapping/{name}). |
| `security.roleMapping.replace` | `elasticsearch.api.security.roleMapping.replace` | `write` | Create or update role mappings. |
| `security.samlAuthenticate` | `elasticsearch.api.security.samlAuthenticate` | `write` | Authenticate SAML (POST /_security/saml/authenticate). |
| `security.samlCompleteLogout` | `elasticsearch.api.security.samlCompleteLogout` | `write` | Logout of SAML completely. |
| `security.samlInvalidate` | `elasticsearch.api.security.samlInvalidate` | `destructive` | Invalidate SAML (POST /_security/saml/invalidate). |
| `security.samlLogout` | `elasticsearch.api.security.samlLogout` | `write` | Logout of SAML (POST /_security/saml/logout). |
| `security.samlPrepareAuthentication` | `elasticsearch.api.security.samlPrepareAuthentication` | `write` | Prepare SAML authentication. |
| `security.samlServiceProviderMetadata` | `elasticsearch.api.security.samlServiceProviderMetadata` | `read` | Create SAML service provider metadata. |
| `security.serviceAccounts.get` | `elasticsearch.api.security.serviceAccounts.get` | `read` | Get service accounts. |
| `security.serviceCredentials.get` | `elasticsearch.api.security.serviceCredentials.get` | `read` | Get service account credentials. |
| `security.serviceToken.create` | `elasticsearch.api.security.serviceToken.create` | `write` | Create a service account token. |
| `security.serviceToken.delete` | `elasticsearch.api.security.serviceToken.delete` | `destructive` | Delete service account tokens. |
| `security.settings.get` | `elasticsearch.api.security.settings.get` | `read` | Get security index settings. |
| `security.settings.update` | `elasticsearch.api.security.settings.update` | `write` | Update security index settings. |
| `security.sslCertificates` | `elasticsearch.api.security.sslCertificates` | `read` | Get SSL certificates. |
| `security.stats.get` | `elasticsearch.api.security.stats.get` | `read` | Get security stats (GET /_security/stats). |
| `security.suggestUserProfiles` | `elasticsearch.api.security.suggestUserProfiles` | `write` | Suggest a user profile. |
| `security.token.get` | `elasticsearch.api.security.token.get` | `write` | Get a token (POST /_security/oauth2/token). |
| `security.user.delete` | `elasticsearch.api.security.user.delete` | `destructive` | Delete users (DELETE /_security/user/{username}). |
| `security.user.disable` | `elasticsearch.api.security.user.disable` | `destructive` | Disable users (PUT /_security/user/{username}/_disable). |
| `security.user.enable` | `elasticsearch.api.security.user.enable` | `write` | Enable users (PUT /_security/user/{username}/_enable). |
| `security.user.get` | `elasticsearch.api.security.user.get` | `read` | Get users (GET /_security/user/{username}). |
| `security.user.query` | `elasticsearch.api.security.user.query` | `write` | Find users with a query. |
| `security.user.replace` | `elasticsearch.api.security.user.replace` | `write` | Create or update users. |
| `security.userPrivileges.get` | `elasticsearch.api.security.userPrivileges.get` | `read` | Get user privileges (GET /_security/user/_privileges). |
| `security.userProfile.activate` | `elasticsearch.api.security.userProfile.activate` | `read` | Activate a user profile. |
| `security.userProfile.disable` | `elasticsearch.api.security.userProfile.disable` | `destructive` | Disable a user profile. |
| `security.userProfile.enable` | `elasticsearch.api.security.userProfile.enable` | `write` | Enable a user profile. |
| `security.userProfile.get` | `elasticsearch.api.security.userProfile.get` | `read` | Get a user profile (GET /_security/profile/{uid}). |
| `security.userProfileData.update` | `elasticsearch.api.security.userProfileData.update` | `write` | Update user profile data. |
| `slm.lifecycle.delete` | `elasticsearch.api.slm.lifecycle.delete` | `destructive` | Delete a policy (DELETE /_slm/policy/{policy_id}). |
| `slm.lifecycle.execute` | `elasticsearch.api.slm.lifecycle.execute` | `destructive` | Run a policy (PUT /_slm/policy/{policy_id}/_execute). |
| `slm.lifecycle.get` | `elasticsearch.api.slm.lifecycle.get` | `read` | Get policy information. |
| `slm.lifecycle.replace` | `elasticsearch.api.slm.lifecycle.replace` | `write` | Create or update a policy. |
| `slm.retention.execute` | `elasticsearch.api.slm.retention.execute` | `destructive` | Run a retention policy. |
| `slm.start` | `elasticsearch.api.slm.start` | `destructive` | Start snapshot lifecycle management. |
| `slm.stats.get` | `elasticsearch.api.slm.stats.get` | `read` | Get snapshot lifecycle management statistics. |
| `slm.status.get` | `elasticsearch.api.slm.status.get` | `read` | Get the snapshot lifecycle management status. |
| `slm.stop` | `elasticsearch.api.slm.stop` | `destructive` | Stop snapshot lifecycle management. |
| `snapshot.cleanupRepository` | `elasticsearch.api.snapshot.cleanupRepository` | `write` | Clean up the snapshot repository. |
| `snapshot.clone` | `elasticsearch.api.snapshot.clone` | `write` | Clone a snapshot (PUT /_snapshot/{repository}/{snapshot}/_clone/{target_snapshot}). |
| `snapshot.create` | `elasticsearch.api.snapshot.create` | `write` | Create a snapshot (PUT /_snapshot/{repository}/{snapshot}). |
| `snapshot.delete` | `elasticsearch.api.snapshot.delete` | `destructive` | Delete snapshots (DELETE /_snapshot/{repository}/{snapshot}). |
| `snapshot.get` | `elasticsearch.api.snapshot.get` | `read` | Get snapshot information. |
| `snapshot.repository.create` | `elasticsearch.api.snapshot.repository.create` | `write` | Create or update a snapshot repository. |
| `snapshot.repository.delete` | `elasticsearch.api.snapshot.repository.delete` | `destructive` | Delete snapshot repositories. |
| `snapshot.repository.get` | `elasticsearch.api.snapshot.repository.get` | `read` | Get snapshot repository information. |
| `snapshot.repositoryAnalyze` | `elasticsearch.api.snapshot.repositoryAnalyze` | `read` | Analyze a snapshot repository. |
| `snapshot.restore` | `elasticsearch.api.snapshot.restore` | `destructive` | Restore a snapshot (POST /_snapshot/{repository}/{snapshot}/_restore). |
| `snapshot.status` | `elasticsearch.api.snapshot.status` | `read` | Get the snapshot status. |
| `snapshot.verifyRepository` | `elasticsearch.api.snapshot.verifyRepository` | `write` | Verify a snapshot repository. |
| `sql.async.delete` | `elasticsearch.api.sql.async.delete` | `destructive` | Delete an async SQL search. |
| `sql.async.get` | `elasticsearch.api.sql.async.get` | `read` | Get async SQL search results. |
| `sql.asyncStatus.get` | `elasticsearch.api.sql.asyncStatus.get` | `read` | Get the async SQL search status. |
| `sql.cursor.clear` | `elasticsearch.api.sql.cursor.clear` | `write` | Clear an SQL search cursor. |
| `sql.query` | `elasticsearch.api.sql.query` | `write` | Get SQL search results. |
| `sql.translate` | `elasticsearch.api.sql.translate` | `write` | Translate SQL into Elasticsearch queries. |
| `synonyms.synonym.delete` | `elasticsearch.api.synonyms.synonym.delete` | `destructive` | Delete a synonym set. |
| `synonyms.synonym.get` | `elasticsearch.api.synonyms.synonym.get` | `read` | Get a synonym set (GET /_synonyms/{id}). |
| `synonyms.synonym.replace` | `elasticsearch.api.synonyms.synonym.replace` | `write` | Create or update a synonym set. |
| `synonyms.synonymRule.delete` | `elasticsearch.api.synonyms.synonymRule.delete` | `destructive` | Delete a synonym rule. |
| `synonyms.synonymRule.get` | `elasticsearch.api.synonyms.synonymRule.get` | `read` | Get a synonym rule (GET /_synonyms/{set_id}/{rule_id}). |
| `synonyms.synonymRule.replace` | `elasticsearch.api.synonyms.synonymRule.replace` | `write` | Create or update a synonym rule. |
| `synonyms.synonymsSets.get` | `elasticsearch.api.synonyms.synonymsSets.get` | `read` | Get all synonym sets. |
| `textStructure.findFieldStructure` | `elasticsearch.api.textStructure.findFieldStructure` | `read` | Find the structure of a text field. |
| `textStructure.findMessageStructure` | `elasticsearch.api.textStructure.findMessageStructure` | `write` | Find the structure of text messages. |
| `textStructure.findStructure` | `elasticsearch.api.textStructure.findStructure` | `write` | Find the structure of a text file. |
| `textStructure.testGrokPattern` | `elasticsearch.api.textStructure.testGrokPattern` | `write` | Test a Grok pattern (POST /_text_structure/test_grok_pattern). |
| `transform.nodeStats.get` | `elasticsearch.api.transform.nodeStats.get` | `read` | Get node stats (GET /_transform/_node_stats). |
| `transform.previewTransform` | `elasticsearch.api.transform.previewTransform` | `read` | Preview a transform (POST /_transform/{transform_id}/_preview). |
| `transform.scheduleNowTransform` | `elasticsearch.api.transform.scheduleNowTransform` | `write` | Schedule a transform to start now. |
| `transform.transform.delete` | `elasticsearch.api.transform.transform.delete` | `destructive` | Delete a transform (DELETE /_transform/{transform_id}). |
| `transform.transform.get` | `elasticsearch.api.transform.transform.get` | `read` | Get transforms (GET /_transform/{transform_id}). |
| `transform.transform.replace` | `elasticsearch.api.transform.transform.replace` | `write` | Create a transform (PUT /_transform/{transform_id}). |
| `transform.transform.reset` | `elasticsearch.api.transform.transform.reset` | `destructive` | Reset a transform (POST /_transform/{transform_id}/_reset). |
| `transform.transform.start` | `elasticsearch.api.transform.transform.start` | `destructive` | Start a transform (POST /_transform/{transform_id}/_start). |
| `transform.transform.stop` | `elasticsearch.api.transform.transform.stop` | `destructive` | Stop transforms (POST /_transform/{transform_id}/_stop). |
| `transform.transform.update` | `elasticsearch.api.transform.transform.update` | `write` | Update a transform (POST /_transform/{transform_id}/_update). |
| `transform.transformStats.get` | `elasticsearch.api.transform.transformStats.get` | `read` | Get transform stats (GET /_transform/{transform_id}/_stats). |
| `transform.upgradeMode.set` | `elasticsearch.api.transform.upgradeMode.set` | `write` | Set upgrade_mode for transform indices. |
| `transform.upgradeTransforms` | `elasticsearch.api.transform.upgradeTransforms` | `write` | Upgrade all transforms. |
| `watcher.ackWatch` | `elasticsearch.api.watcher.ackWatch` | `write` | Acknowledge a watch (PUT /_watcher/watch/{watch_id}/_ack). |
| `watcher.settings.get` | `elasticsearch.api.watcher.settings.get` | `read` | Get Watcher index settings. |
| `watcher.settings.update` | `elasticsearch.api.watcher.settings.update` | `write` | Update Watcher index settings. |
| `watcher.start` | `elasticsearch.api.watcher.start` | `destructive` | Start the watch service. |
| `watcher.stats` | `elasticsearch.api.watcher.stats` | `read` | Get Watcher statistics. |
| `watcher.stop` | `elasticsearch.api.watcher.stop` | `destructive` | Stop the watch service. |
| `watcher.watch.activate` | `elasticsearch.api.watcher.watch.activate` | `write` | Activate a watch (PUT /_watcher/watch/{watch_id}/_activate). |
| `watcher.watch.deactivate` | `elasticsearch.api.watcher.watch.deactivate` | `write` | Deactivate a watch (PUT /_watcher/watch/{watch_id}/_deactivate). |
| `watcher.watch.execute` | `elasticsearch.api.watcher.watch.execute` | `destructive` | Run a watch (PUT /_watcher/watch/{id}/_execute). |
| `watcher.watches.query` | `elasticsearch.api.watcher.watches.query` | `write` | Query watches (POST /_watcher/_query/watches). |
| `watches.delete` | `elasticsearch.api.watches.delete` | `destructive` | Delete a watch (DELETE /_watcher/watch/{id}). |
| `watches.get` | `elasticsearch.api.watches.get` | `read` | Get a watch (GET /_watcher/watch/{id}). |
| `watches.replace` | `elasticsearch.api.watches.replace` | `destructive` | Create or update a watch. |
| `xpack.info` | `elasticsearch.api.xpack.info` | `read` | Get information (GET /_xpack). |
| `xpack.usage` | `elasticsearch.api.xpack.usage` | `read` | Get usage information. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/elasticsearch

## License

Apache-2.0
