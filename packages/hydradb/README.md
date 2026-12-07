# @corsair-dev/hydradb

HydraDB context layer for AI agents: manage databases, ingest context, run unified graph queries, and manage indexing webhook registrations.

## Install

```bash
pnpm add @corsair-dev/hydradb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `byog.createDatabase` | `hydradb.api.byog.createDatabase` | `write` | Provision a dedicated BYOG graph database, ready or still provisioning in the response |
| `byog.deleteCollection` | `hydradb.api.byog.deleteCollection` | `destructive` | Delete a graph collection and its graph data |
| `byog.deleteDatabase` | `hydradb.api.byog.deleteDatabase` | `destructive` | Delete a BYOG graph database, its collections and their graph data |
| `byog.listCollections` | `hydradb.api.byog.listCollections` | `read` | List the graph collections created by writes in a database, empty when none exist |
| `byog.query` | `hydradb.api.byog.query` | `read` | Run a read-only Cypher query over a graph database you bring and manage, with named parameters |
| `byog.queryManaged` | `hydradb.api.byog.queryManaged` | `read` | Run a read-only Cypher query over a managed graph collection, with named parameters |
| `connectors.configure` | `hydradb.api.connectors.configure` | `write` | Set the resources a connector syncs, with per-resource ACLs, targets and sync modes |
| `connectors.create` | `hydradb.api.connectors.create` | `write` | Create a connector for a provider such as Slack, Gmail or GitHub, with credentials and a sync target |
| `connectors.createResource` | `hydradb.api.connectors.createResource` | `write` | Add a resource to a connector, with its ACL, filters, metadata and target overrides |
| `connectors.delete` | `hydradb.api.connectors.delete` | `destructive` | Delete a connector and stop its syncs |
| `connectors.deleteResource` | `hydradb.api.connectors.deleteResource` | `destructive` | Delete a connector resource and its indexed data |
| `connectors.discover` | `hydradb.api.connectors.discover` | `write` | List the resources a connector credentials can see, grouped by provider type and paged by cursor |
| `connectors.get` | `hydradb.api.connectors.get` | `read` | Return one connector with its sync state and settings |
| `connectors.list` | `hydradb.api.connectors.list` | `read` | List your connectors with their sync state, optionally with per-connector health rollups |
| `connectors.listResources` | `hydradb.api.connectors.listResources` | `read` | List the resources configured on a connector with their ACLs, overrides and sync blockers |
| `connectors.pause` | `hydradb.api.connectors.pause` | `write` | Pause a connector automatic syncs |
| `connectors.providers` | `hydradb.api.connectors.providers` | `read` | List the supported connector providers, or describe one in detail with its credential schema and fields |
| `connectors.resume` | `hydradb.api.connectors.resume` | `write` | Resume the automatic syncs of a paused connector |
| `connectors.status` | `hydradb.api.connectors.status` | `read` | Health of one connector: lifecycle, last syncs, failing or retrying resources, and the current error |
| `connectors.sync` | `hydradb.api.connectors.sync` | `write` | Trigger a sync now; the response carries the run and workflow IDs |
| `connectors.update` | `hydradb.api.connectors.update` | `write` | Update a connector credentials, indexing instructions, ACL enforcement or sync interval |
| `connectors.updateResource` | `hydradb.api.connectors.updateResource` | `write` | Update a resource's ACL rule or its custom indexing instructions |
| `context.delete` | `hydradb.api.context.delete` | `destructive` | Delete contexts by ID. The default legacy mode answers 200 even when nothing was deleted, so check deleted_count; deleteStatus strict returns an error instead |
| `context.get` | `hydradb.api.context.get` | `read` | Return the stored content of one context, its enrichment, and a time-limited download URL |
| `context.getSubgraph` | `hydradb.api.context.getSubgraph` | `read` | Connected subgraph of one context, addressed by path segment; use context.subgraph for IDs containing a slash |
| `context.ingest` | `hydradb.api.context.ingest` | `write` | Ingest up to 100 text or conversation contexts, or document files, into a database; processing is asynchronous, so follow the returned IDs with context.status |
| `context.list` | `hydradb.api.context.list` | `read` | List the contexts in a database or collection with their metadata, one page at a time; fetch content with context.get |
| `context.relations` | `hydradb.api.context.relations` | `read` | Entity relations extracted from one context or a whole collection, with the structural graph around them, paged by cursor |
| `context.status` | `hydradb.api.context.status` | `read` | Processing status of one or more contexts by ID: queued, processing, graph_creation, completed or errored |
| `context.subgraph` | `hydradb.api.context.subgraph` | `read` | Contexts reachable from one context through context-level relations, up to depth hops; takes any context ID, including ones with a slash |
| `context.updateMetadata` | `hydradb.api.context.updateMetadata` | `write` | Update one context without re-ingesting it: merge its metadata and additional metadata, or replace its access-control list |
| `databases.create` | `hydradb.api.databases.create` | `write` | Create a database with an optional metadata schema and layout; provisioning is asynchronous, so poll databases.status until it is ready |
| `databases.delete` | `hydradb.api.databases.delete` | `destructive` | Delete a database and all of its data |
| `databases.deleteCollection` | `hydradb.api.databases.deleteCollection` | `destructive` | Permanently delete one collection and all of its data; the database itself is left intact |
| `databases.getMetadataSchema` | `hydradb.api.databases.getMetadataSchema` | `read` | Read the metadata schema declared on a database |
| `databases.list` | `hydradb.api.databases.list` | `read` | List your HydraDB databases, with storage layout and failed provisioning entries |
| `databases.listCollections` | `hydradb.api.databases.listCollections` | `read` | List the collections in a database |
| `databases.stats` | `hydradb.api.databases.stats` | `read` | Chunk counts for a database knowledge and memory stores |
| `databases.status` | `hydradb.api.databases.status` | `read` | Infrastructure provisioning status for a database; `infra.ready_for_ingestion` is true once it can accept ingestion and queries |
| `databases.updateMetadataSchema` | `hydradb.api.databases.updateMetadataSchema` | `write` | Add fields to a database metadata schema; additive only, existing fields cannot be deleted, renamed or retyped |
| `feedback.create` | `hydradb.api.feedback.create` | `write` | Record a rating, comment or ground-truth answer for a query, linked by its request_id |
| `query.search` | `hydradb.api.query.search` | `read` | Search a database for ranked chunks, graph paths and table answers; the read-only retrieval call |
| `webhooks.delete` | `hydradb.api.webhooks.delete` | `destructive` | Delete the registered webhook and stop its event deliveries |
| `webhooks.disableSigningSecret` | `hydradb.api.webhooks.disableSigningSecret` | `write` | Remove the signing secret and disable webhook payload signing |
| `webhooks.get` | `hydradb.api.webhooks.get` | `read` | Return the registered webhook, its event types and whether a signing secret is configured |
| `webhooks.getDelivery` | `hydradb.api.webhooks.getDelivery` | `read` | Return one webhook delivery attempt with its status, attempt count and error details |
| `webhooks.listDeliveries` | `hydradb.api.webhooks.listDeliveries` | `read` | List recent webhook delivery attempts with their status and error details, paged by cursor and filterable by delivery status |
| `webhooks.register` | `hydradb.api.webhooks.register` | `write` | Register the organization webhook URL, its event types and an optional signing secret; one webhook per organization, and a generated secret is returned once |
| `webhooks.retryDelivery` | `hydradb.api.webhooks.retryDelivery` | `destructive` | Re-queue a failed or permanently failed webhook delivery |
| `webhooks.setSigningSecret` | `hydradb.api.webhooks.setSigningSecret` | `write` | Set the webhook signing secret, or omit the secret to have one generated; the secret comes back once and is never logged |
| `webhooks.test` | `hydradb.api.webhooks.test` | `destructive` | Send a test webhook delivery to the registered URL and report whether it was accepted |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hydradb

## License

Apache-2.0
