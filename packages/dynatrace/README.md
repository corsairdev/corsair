# @corsair-dev/dynatrace

Investigate Dynatrace problems and query logs, metrics, events, and monitored entities. Manage settings, tags, and network zones.

## Install

```bash
pnpm add @corsair-dev/dynatrace
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `entities.createCustom` | `dynatrace.api.entities.createCustom` | `write` | A custom device (POST /api/v2/entities/custom). |
| `entities.get` | `dynatrace.api.entities.get` | `read` | An entity (GET /api/v2/entities/{entityId}). |
| `entities.list` | `dynatrace.api.entities.list` | `read` | Entities list (GET /api/v2/entities). |
| `entityTypes.get` | `dynatrace.api.entityTypes.get` | `read` | Entity type (GET /api/v2/entityTypes/{type}). |
| `entityTypes.list` | `dynatrace.api.entityTypes.list` | `read` | All entity types (GET /api/v2/entityTypes). |
| `eventProperties.get` | `dynatrace.api.eventProperties.get` | `read` | A event property (GET /api/v2/eventProperties/{propertyKey}). |
| `eventProperties.list` | `dynatrace.api.eventProperties.list` | `read` | All event properties. |
| `events.get` | `dynatrace.api.events.get` | `read` | An event (GET /api/v2/events/{eventId}). |
| `events.ingest` | `dynatrace.api.events.ingest` | `destructive` | An event (POST /api/v2/events/ingest). |
| `events.list` | `dynatrace.api.events.list` | `read` | List events (GET /api/v2/events). |
| `eventTypes.get` | `dynatrace.api.eventTypes.get` | `read` | An event type (GET /api/v2/eventTypes/{eventType}). |
| `eventTypes.list` | `dynatrace.api.eventTypes.list` | `read` | All event types (GET /api/v2/eventTypes). |
| `logs.aggregate` | `dynatrace.api.logs.aggregate` | `read` | Aggregate logs (GET /api/v2/logs/aggregate). |
| `logs.export` | `dynatrace.api.logs.export` | `read` | Export logs (GET /api/v2/logs/export). |
| `logs.ingest` | `dynatrace.api.logs.ingest` | `destructive` | Ingest logs (POST /api/v2/logs/ingest). |
| `logs.search` | `dynatrace.api.logs.search` | `read` | Search logs (GET /api/v2/logs/search). |
| `metrics.delete` | `dynatrace.api.metrics.delete` | `destructive` | An ingested metric (DELETE /api/v2/metrics/{metricKey}). |
| `metrics.deleteMany` | `dynatrace.api.metrics.deleteMany` | `destructive` | Ingested metrics (DELETE /api/v2/metrics). |
| `metrics.get` | `dynatrace.api.metrics.get` | `read` | Metric descriptor (GET /api/v2/metrics/{metricKey}). |
| `metrics.ingest` | `dynatrace.api.metrics.ingest` | `destructive` | Ingest data points (POST /api/v2/metrics/ingest). |
| `metrics.list` | `dynatrace.api.metrics.list` | `read` | Metrics (GET /api/v2/metrics). |
| `metrics.query` | `dynatrace.api.metrics.query` | `read` | Metric data points (GET /api/v2/metrics/query). |
| `networkZones.delete` | `dynatrace.api.networkZones.delete` | `destructive` | A network zone (DELETE /api/v2/networkZones/{id}). |
| `networkZones.get` | `dynatrace.api.networkZones.get` | `read` | A network zone (GET /api/v2/networkZones/{id}). |
| `networkZones.getSettings` | `dynatrace.api.networkZones.getSettings` | `read` | Global configuration. |
| `networkZones.list` | `dynatrace.api.networkZones.list` | `read` | All network zones (GET /api/v2/networkZones). |
| `networkZones.replace` | `dynatrace.api.networkZones.replace` | `write` | A network zone (PUT /api/v2/networkZones/{id}). |
| `networkZones.updateSettings` | `dynatrace.api.networkZones.updateSettings` | `write` | Global configuration. |
| `problems.close` | `dynatrace.api.problems.close` | `destructive` | Close a problem (POST /api/v2/problems/{problemId}/close). |
| `problems.comments.create` | `dynatrace.api.problems.comments.create` | `destructive` | A comment (POST /api/v2/problems/{problemId}/comments). |
| `problems.comments.delete` | `dynatrace.api.problems.comments.delete` | `destructive` | A comment (DELETE /api/v2/problems/{problemId}/comments/{commentId}). |
| `problems.comments.get` | `dynatrace.api.problems.comments.get` | `read` | A comment (GET /api/v2/problems/{problemId}/comments/{commentId}). |
| `problems.comments.list` | `dynatrace.api.problems.comments.list` | `read` | All comments (GET /api/v2/problems/{problemId}/comments). |
| `problems.comments.replace` | `dynatrace.api.problems.comments.replace` | `write` | A comment (PUT /api/v2/problems/{problemId}/comments/{commentId}). |
| `problems.get` | `dynatrace.api.problems.get` | `read` | Problems details (GET /api/v2/problems/{problemId}). |
| `problems.list` | `dynatrace.api.problems.list` | `read` | Problems list (GET /api/v2/problems). |
| `settings.listEffectiveValues` | `dynatrace.api.settings.listEffectiveValues` | `read` | Effective values (GET /api/v2/settings/effectiveValues). |
| `settings.objects.create` | `dynatrace.api.settings.objects.create` | `write` | An object (POST /api/v2/settings/objects). |
| `settings.objects.delete` | `dynatrace.api.settings.objects.delete` | `destructive` | An object (DELETE /api/v2/settings/objects/{objectId}). |
| `settings.objects.get` | `dynatrace.api.settings.objects.get` | `read` | An object (GET /api/v2/settings/objects/{objectId}). |
| `settings.objects.list` | `dynatrace.api.settings.objects.list` | `read` | Objects (GET /api/v2/settings/objects). |
| `settings.objects.replace` | `dynatrace.api.settings.objects.replace` | `write` | An object (PUT /api/v2/settings/objects/{objectId}). |
| `settings.schemas.get` | `dynatrace.api.settings.schemas.get` | `read` | A schema (GET /api/v2/settings/schemas/{schemaId}). |
| `settings.schemas.list` | `dynatrace.api.settings.schemas.list` | `read` | All schemas (GET /api/v2/settings/schemas). |
| `tags.create` | `dynatrace.api.tags.create` | `write` | Tags (POST /api/v2/tags). |
| `tags.deleteMany` | `dynatrace.api.tags.deleteMany` | `destructive` | Tags (DELETE /api/v2/tags). |
| `tags.list` | `dynatrace.api.tags.list` | `read` | Tags (GET /api/v2/tags). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dynatrace

## License

Apache-2.0
