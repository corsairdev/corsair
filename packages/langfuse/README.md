# @corsair-dev/langfuse

Manage Langfuse prompts, traces, scores, datasets, annotation queues, and projects.

## Install

```bash
pnpm add @corsair-dev/langfuse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotationQueues.assignments.create` | `langfuse.api.annotationQueues.assignments.create` | `write` | Create an assignment for a user to an annotation queue. |
| `annotationQueues.assignments.deleteMany` | `langfuse.api.annotationQueues.assignments.deleteMany` | `destructive` | Delete an assignment for a user to an annotation queue. |
| `annotationQueues.create` | `langfuse.api.annotationQueues.create` | `write` | Create an annotation queue. |
| `annotationQueues.get` | `langfuse.api.annotationQueues.get` | `read` | Get an annotation queue by ID. |
| `annotationQueues.items.create` | `langfuse.api.annotationQueues.items.create` | `write` | Add an item to an annotation queue. |
| `annotationQueues.items.delete` | `langfuse.api.annotationQueues.items.delete` | `destructive` | Remove an item from an annotation queue. |
| `annotationQueues.items.get` | `langfuse.api.annotationQueues.items.get` | `read` | Get a specific item from an annotation queue. |
| `annotationQueues.items.list` | `langfuse.api.annotationQueues.items.list` | `read` | Get items for a specific annotation queue. |
| `annotationQueues.items.update` | `langfuse.api.annotationQueues.items.update` | `write` | Update an annotation queue item. |
| `annotationQueues.list` | `langfuse.api.annotationQueues.list` | `read` | Get all annotation queues. |
| `comments.create` | `langfuse.api.comments.create` | `write` | Create a comment (POST /api/public/comments). |
| `comments.get` | `langfuse.api.comments.get` | `read` | Get a comment by id (GET /api/public/comments/{commentId}). |
| `comments.list` | `langfuse.api.comments.list` | `read` | Get all comments (GET /api/public/comments). |
| `datasetItems.create` | `langfuse.api.datasetItems.create` | `write` | Create a dataset item. |
| `datasetItems.delete` | `langfuse.api.datasetItems.delete` | `destructive` | Delete a dataset item and all its run items. |
| `datasetItems.get` | `langfuse.api.datasetItems.get` | `read` | Get a dataset item (GET /api/public/dataset-items/{id}). |
| `datasetItems.list` | `langfuse.api.datasetItems.list` | `read` | Get dataset items (GET /api/public/dataset-items). |
| `datasets.create` | `langfuse.api.datasets.create` | `write` | Create a dataset (POST /api/public/v2/datasets). |
| `datasets.get` | `langfuse.api.datasets.get` | `read` | Get a dataset (GET /api/public/v2/datasets/{datasetName}). |
| `datasets.list` | `langfuse.api.datasets.list` | `read` | Get all datasets (GET /api/public/v2/datasets). |
| `evaluationRules.create` | `langfuse.api.evaluationRules.create` | `write` | Create an evaluation rule using stable evaluator identifiers. |
| `evaluationRules.delete` | `langfuse.api.evaluationRules.delete` | `destructive` | Delete an evaluation rule. |
| `evaluationRules.get` | `langfuse.api.evaluationRules.get` | `read` | Get one evaluation rule, including a legacy trace or dataset rule, by its stable identifier. |
| `evaluationRules.list` | `langfuse.api.evaluationRules.list` | `read` | List evaluation rules in newest-first creation order. |
| `evaluationRules.update` | `langfuse.api.evaluationRules.update` | `write` | Update an evaluation rule by its stable identifier. |
| `evaluators.create` | `langfuse.api.evaluators.create` | `write` | Create an evaluator in the authenticated project. |
| `evaluators.delete` | `langfuse.api.evaluators.delete` | `destructive` | Delete an evaluator and all of its stored versions. |
| `evaluators.get` | `langfuse.api.evaluators.get` | `read` | Get one evaluator by its stable identifier. |
| `evaluators.list` | `langfuse.api.evaluators.list` | `read` | List evaluators in newest-first creation order. |
| `evaluators.update` | `langfuse.api.evaluators.update` | `write` | Update an evaluator by its stable identifier. |
| `evaluators.versions.list` | `langfuse.api.evaluators.versions.list` | `read` | List an evaluator's version history in newest-first order. |
| `experimentItems.list` | `langfuse.api.experimentItems.list` | `read` | List experiment items with cursor-based pagination. |
| `experiments.list` | `langfuse.api.experiments.list` | `read` | List experiments with cursor-based pagination. |
| `feedback.create` | `langfuse.api.feedback.create` | `destructive` | Submit explicit user-approved feedback about Langfuse skills, MCP tools, CLI, docs, or public API. |
| `health.list` | `langfuse.api.health.list` | `read` | Check health of API and database. |
| `integrations.blobStorage.delete` | `langfuse.api.integrations.blobStorage.delete` | `destructive` | Delete a blob storage integration by ID (requires organization-scoped API key). |
| `integrations.blobStorage.get` | `langfuse.api.integrations.blobStorage.get` | `read` | Get the sync status of a blob storage integration by integration ID (requires organization-scoped API key). |
| `integrations.blobStorage.list` | `langfuse.api.integrations.blobStorage.list` | `read` | Get all blob storage integrations for the organization (requires organization-scoped API key). |
| `integrations.blobStorage.replace` | `langfuse.api.integrations.blobStorage.replace` | `destructive` | Create or update a blob storage integration for a specific project (requires organization-scoped API key). |
| `llmConnections.delete` | `langfuse.api.llmConnections.delete` | `destructive` | Delete an LLM connection by id. |
| `llmConnections.list` | `langfuse.api.llmConnections.list` | `read` | Get all LLM connections in a project. |
| `llmConnections.replace` | `langfuse.api.llmConnections.replace` | `write` | Create or update an LLM connection. |
| `media.create` | `langfuse.api.media.create` | `write` | Get a presigned upload URL for a media record. |
| `media.get` | `langfuse.api.media.get` | `read` | Get a media record (GET /api/public/media/{mediaId}). |
| `media.update` | `langfuse.api.media.update` | `write` | Patch a media record. |
| `metrics.list` | `langfuse.api.metrics.list` | `read` | Get metrics from the Langfuse project using a query object. |
| `models.create` | `langfuse.api.models.create` | `write` | Create a model (POST /api/public/models). |
| `models.delete` | `langfuse.api.models.delete` | `destructive` | Delete a project-owned model. |
| `models.get` | `langfuse.api.models.get` | `read` | Get a model (GET /api/public/models/{id}). |
| `models.list` | `langfuse.api.models.list` | `read` | Get all models (GET /api/public/models). |
| `models.replace` | `langfuse.api.models.replace` | `write` | Create or replace a project-owned model using its id. |
| `observations.list` | `langfuse.api.observations.list` | `read` | Get a list of observations with cursor-based pagination and flexible field selection. |
| `organizations.apiKeys.list` | `langfuse.api.organizations.apiKeys.list` | `read` | Get all API keys for the organization associated with the API key (requires organization-scoped API key). |
| `organizations.llmConnections.delete` | `langfuse.api.organizations.llmConnections.delete` | `destructive` | Delete an organization-level LLM connection by id. |
| `organizations.llmConnections.list` | `langfuse.api.organizations.llmConnections.list` | `read` | Get all organization-level LLM connections. |
| `organizations.llmConnections.replace` | `langfuse.api.organizations.llmConnections.replace` | `write` | Create or update an organization-level LLM connection. |
| `organizations.memberships.deleteMany` | `langfuse.api.organizations.memberships.deleteMany` | `destructive` | Delete a membership from the organization associated with the API key (requires organization-scoped API key). |
| `organizations.memberships.list` | `langfuse.api.organizations.memberships.list` | `read` | Get all memberships for the organization associated with the API key (requires organization-scoped API key). |
| `organizations.memberships.replace` | `langfuse.api.organizations.memberships.replace` | `write` | Create or update a membership for the organization associated with the API key (requires organization-scoped API key). |
| `organizations.models.delete` | `langfuse.api.organizations.models.delete` | `destructive` | Delete a model definition of the organization. |
| `organizations.models.get` | `langfuse.api.organizations.models.get` | `read` | Get one model definition of the organization, or one maintained by Langfuse. |
| `organizations.models.list` | `langfuse.api.organizations.models.list` | `read` | List the model definitions of the organization. |
| `organizations.models.replace` | `langfuse.api.organizations.models.replace` | `write` | Create the organization's model with this `modelName`, or fully replace it. |
| `organizations.projects.list` | `langfuse.api.organizations.projects.list` | `read` | Get all projects for the organization associated with the API key (requires organization-scoped API key). |
| `otel.traces.create` | `langfuse.api.otel.traces.create` | `destructive` | **OpenTelemetry Traces Ingestion Endpoint**. |
| `projects.apiKeys.create` | `langfuse.api.projects.apiKeys.create` | `write` | Create a new API key for a project (requires organization-scoped API key). |
| `projects.apiKeys.delete` | `langfuse.api.projects.apiKeys.delete` | `destructive` | Delete an API key for a project (requires organization-scoped API key). |
| `projects.apiKeys.list` | `langfuse.api.projects.apiKeys.list` | `read` | Get all API keys for a project (requires organization-scoped API key). |
| `projects.create` | `langfuse.api.projects.create` | `write` | Create a new project (requires organization-scoped API key). |
| `projects.delete` | `langfuse.api.projects.delete` | `destructive` | Delete a project by ID (requires organization-scoped API key). |
| `projects.list` | `langfuse.api.projects.list` | `read` | Get Project associated with API key (requires project-scoped API key). |
| `projects.memberships.deleteMany` | `langfuse.api.projects.memberships.deleteMany` | `destructive` | Delete a membership from a specific project (requires organization-scoped API key). |
| `projects.memberships.list` | `langfuse.api.projects.memberships.list` | `read` | Get all memberships for a specific project (requires organization-scoped API key). |
| `projects.memberships.replace` | `langfuse.api.projects.memberships.replace` | `write` | Create or update a membership for a specific project (requires organization-scoped API key). |
| `projects.replace` | `langfuse.api.projects.replace` | `write` | Update a project by ID (requires organization-scoped API key). |
| `prompts.create` | `langfuse.api.prompts.create` | `destructive` | Create a new version for the prompt with the given `name`. |
| `prompts.delete` | `langfuse.api.prompts.delete` | `destructive` | Delete prompt versions. |
| `prompts.get` | `langfuse.api.prompts.get` | `read` | Get a prompt (GET /api/public/v2/prompts/{promptName}). |
| `prompts.list` | `langfuse.api.prompts.list` | `read` | Get a list of prompts with their latest version, production version and shared tags. |
| `prompts.versions.update` | `langfuse.api.prompts.versions.update` | `write` | Update labels for a specific prompt version. |
| `scim.groups.create` | `langfuse.api.scim.groups.create` | `write` | Create a group in the organization (requires organization-scoped API key). |
| `scim.groups.delete` | `langfuse.api.scim.groups.delete` | `destructive` | Delete a group from the organization (requires organization-scoped API key). |
| `scim.groups.get` | `langfuse.api.scim.groups.get` | `read` | Get a specific group by ID (requires organization-scoped API key). |
| `scim.groups.list` | `langfuse.api.scim.groups.list` | `read` | List groups in the organization (requires organization-scoped API key). |
| `scim.groups.replace` | `langfuse.api.scim.groups.replace` | `write` | Replace a group's display name, external ID and members (requires organization-scoped API key). |
| `scim.groups.update` | `langfuse.api.scim.groups.update` | `write` | Update a group with a SCIM PatchOp (requires organization-scoped API key). |
| `scim.resourceTypes.get` | `langfuse.api.scim.resourceTypes.get` | `read` | Get SCIM Resource Types (requires organization-scoped API key). |
| `scim.schemas.get` | `langfuse.api.scim.schemas.get` | `read` | Get SCIM Schemas (requires organization-scoped API key). |
| `scim.serviceProviderConfig.get` | `langfuse.api.scim.serviceProviderConfig.get` | `read` | Get SCIM Service Provider Configuration (requires organization-scoped API key). |
| `scim.users.create` | `langfuse.api.scim.users.create` | `write` | Create a new user in the organization (requires organization-scoped API key). |
| `scim.users.delete` | `langfuse.api.scim.users.delete` | `destructive` | Remove a user from the organization (requires organization-scoped API key). |
| `scim.users.get` | `langfuse.api.scim.users.get` | `read` | Get a specific user by ID (requires organization-scoped API key). |
| `scim.users.list` | `langfuse.api.scim.users.list` | `read` | List users in the organization (requires organization-scoped API key). |
| `scim.users.replace` | `langfuse.api.scim.users.replace` | `write` | Replace a user's organization membership (requires organization-scoped API key). |
| `scim.users.update` | `langfuse.api.scim.users.update` | `write` | Update a user's organization membership with a SCIM PatchOp (requires organization-scoped API key). |
| `scoreConfigs.create` | `langfuse.api.scoreConfigs.create` | `write` | Create a score configuration (config). |
| `scoreConfigs.get` | `langfuse.api.scoreConfigs.get` | `read` | Get a score config (GET /api/public/score-configs/{configId}). |
| `scoreConfigs.list` | `langfuse.api.scoreConfigs.list` | `read` | Get all score configs. |
| `scoreConfigs.update` | `langfuse.api.scoreConfigs.update` | `write` | Update a score config. |
| `scores.create` | `langfuse.api.scores.create` | `write` | Create scores asynchronously from a list of scores. |
| `scores.delete` | `langfuse.api.scores.delete` | `destructive` | Delete a score (supports both trace and session scores). |
| `scores.list` | `langfuse.api.scores.list` | `read` | Get a list of scores with a polymorphic `value` field (v3). |
| `skills.create` | `langfuse.api.skills.create` | `write` | Create skill version. |
| `skills.filesContent.get` | `langfuse.api.skills.filesContent.get` | `read` | Read a batch of text contents by canonical base64-encoded SHA-256 hashes. |
| `skills.get` | `langfuse.api.skills.get` | `read` | Resolve a skill's metadata and file manifest by version or label. |
| `skills.list` | `langfuse.api.skills.list` | `read` | List skills with metadata and timestamps from their latest version, shared tags, and the version assigned to production when present. |
| `skills.update` | `langfuse.api.skills.update` | `write` | Replace the shared tags across all versions of a skill. |
| `skills.versions.delete` | `langfuse.api.skills.versions.delete` | `destructive` | Delete one immutable skill version. |
| `skills.versions.update` | `langfuse.api.skills.versions.update` | `write` | Replace the labels on a skill version and atomically move them from other versions. |
| `traces.delete` | `langfuse.api.traces.delete` | `destructive` | Delete a specific trace. |
| `traces.deleteMany` | `langfuse.api.traces.deleteMany` | `destructive` | Delete multiple traces. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/langfuse

## License

Apache-2.0
