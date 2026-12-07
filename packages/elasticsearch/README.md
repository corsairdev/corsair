# @corsair-dev/elasticsearch

Search and manage Elasticsearch indices, documents, aliases, cluster health, ingest pipelines, and point-in-time searches.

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
| `cluster.getSettings` | `elasticsearch.api.cluster.getSettings` | `read` | Get cluster-wide settings. |
| `cluster.health` | `elasticsearch.api.cluster.health` | `read` | Get the cluster health status. |
| `cluster.indexHealth` | `elasticsearch.api.cluster.indexHealth` | `read` | Get the cluster health status. |
| `cluster.info` | `elasticsearch.api.cluster.info` | `read` | Get cluster info (GET /). |
| `cluster.stats` | `elasticsearch.api.cluster.stats` | `read` | Get cluster statistics. |
| `cluster.updateSettings` | `elasticsearch.api.cluster.updateSettings` | `write` | Update the cluster settings. |
| `documents.bulk` | `elasticsearch.api.documents.bulk` | `destructive` | Bulk index or delete documents. |
| `documents.create` | `elasticsearch.api.documents.create` | `write` | Create or update a document in an index. |
| `documents.createWithId` | `elasticsearch.api.documents.createWithId` | `write` | Create a new document in the index. |
| `documents.delete` | `elasticsearch.api.documents.delete` | `destructive` | Delete a document (DELETE /{index}/_doc/{id}). |
| `documents.deleteByQuery` | `elasticsearch.api.documents.deleteByQuery` | `destructive` | Delete documents (POST /{index}/_delete_by_query). |
| `documents.get` | `elasticsearch.api.documents.get` | `read` | Get a document by its ID. |
| `documents.getMany` | `elasticsearch.api.documents.getMany` | `read` | Get multiple documents. |
| `documents.index` | `elasticsearch.api.documents.index` | `write` | Create or update a document in an index. |
| `documents.reindex` | `elasticsearch.api.documents.reindex` | `destructive` | Reindex documents (POST /_reindex). |
| `documents.update` | `elasticsearch.api.documents.update` | `write` | Update a document (POST /{index}/_update/{id}). |
| `documents.updateByQuery` | `elasticsearch.api.documents.updateByQuery` | `destructive` | Update documents (POST /{index}/_update_by_query). |
| `indexTemplates.delete` | `elasticsearch.api.indexTemplates.delete` | `destructive` | Delete an index template. |
| `indexTemplates.get` | `elasticsearch.api.indexTemplates.get` | `read` | Get index templates (GET /_index_template/{name}). |
| `indexTemplates.list` | `elasticsearch.api.indexTemplates.list` | `read` | Get index templates (GET /_index_template). |
| `indexTemplates.replace` | `elasticsearch.api.indexTemplates.replace` | `write` | Create or update an index template. |
| `indices.close` | `elasticsearch.api.indices.close` | `destructive` | Close an index (POST /{index}/_close). |
| `indices.create` | `elasticsearch.api.indices.create` | `write` | Create an index (PUT /{index}). |
| `indices.deleteMany` | `elasticsearch.api.indices.deleteMany` | `destructive` | Delete indices (DELETE /{index}). |
| `indices.flush` | `elasticsearch.api.indices.flush` | `write` | Flush data streams or indices. |
| `indices.get` | `elasticsearch.api.indices.get` | `read` | Get index information. |
| `indices.getMapping` | `elasticsearch.api.indices.getMapping` | `read` | Get mapping definitions. |
| `indices.getSettings` | `elasticsearch.api.indices.getSettings` | `read` | Get index settings (GET /{index}/_settings). |
| `indices.list` | `elasticsearch.api.indices.list` | `read` | Get a compact list of indices. |
| `indices.open` | `elasticsearch.api.indices.open` | `write` | Open a closed index (POST /{index}/_open). |
| `indices.refresh` | `elasticsearch.api.indices.refresh` | `write` | Refresh an index (POST /{index}/_refresh). |
| `indices.stats` | `elasticsearch.api.indices.stats` | `read` | Get index statistics. |
| `indices.updateMapping` | `elasticsearch.api.indices.updateMapping` | `write` | Update field mappings. |
| `indices.updateSettings` | `elasticsearch.api.indices.updateSettings` | `write` | Update index settings. |
| `nodes.get` | `elasticsearch.api.nodes.get` | `read` | Get node information. |
| `nodes.list` | `elasticsearch.api.nodes.list` | `read` | Get node information. |
| `nodes.stats` | `elasticsearch.api.nodes.stats` | `read` | Get node statistics (GET /_nodes/stats). |
| `pipelines.delete` | `elasticsearch.api.pipelines.delete` | `destructive` | Delete pipelines (DELETE /_ingest/pipeline/{id}). |
| `pipelines.get` | `elasticsearch.api.pipelines.get` | `read` | Get pipelines (GET /_ingest/pipeline/{id}). |
| `pipelines.list` | `elasticsearch.api.pipelines.list` | `read` | Get pipelines (GET /_ingest/pipeline). |
| `pipelines.replace` | `elasticsearch.api.pipelines.replace` | `write` | Create or update a pipeline. |
| `pipelines.simulate` | `elasticsearch.api.pipelines.simulate` | `read` | Simulate a pipeline (POST /_ingest/pipeline/{id}/_simulate). |
| `search.clearScroll` | `elasticsearch.api.search.clearScroll` | `destructive` | Clear a scrolling search. |
| `search.closePointInTime` | `elasticsearch.api.search.closePointInTime` | `destructive` | Close a point in time. |
| `search.count` | `elasticsearch.api.search.count` | `read` | Count search results. |
| `search.getScrollPage` | `elasticsearch.api.search.getScrollPage` | `read` | Run a scrolling search. |
| `search.openPointInTime` | `elasticsearch.api.search.openPointInTime` | `read` | Open a point in time. |
| `search.query` | `elasticsearch.api.search.query` | `read` | Run a search (POST /_search). |
| `search.queryIndex` | `elasticsearch.api.search.queryIndex` | `read` | Run a search (POST /{index}/_search). |
| `watches.delete` | `elasticsearch.api.watches.delete` | `destructive` | Delete a watch (DELETE /_watcher/watch/{id}). |
| `watches.get` | `elasticsearch.api.watches.get` | `read` | Get a watch (GET /_watcher/watch/{id}). |
| `watches.replace` | `elasticsearch.api.watches.replace` | `write` | Create or update a watch. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/elasticsearch

## License

Apache-2.0
