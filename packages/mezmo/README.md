# @corsair-dev/mezmo

Mezmo platform REST API integration for Corsair. The package wraps 76 documented operations across identity, enterprise, Log Management configuration, exports, suspensions, and usage.

## Install

```bash
pnpm add @corsair-dev/mezmo corsair zod@^4.1.13
```

## Authentication

The platform API is served from `https://api.mezmo.com`. Configure a personal access key, service-account access key, or enterprise service-account access key as the Corsair API key. Every operation sends `Authorization: Token <ACCESS TOKEN>`; the token's permissions are checked by Mezmo. Personal access keys inherit the user's permissions or their explicit scopes; service-account keys use the service account's assigned roles/permissions.

The platform contract is OpenAPI 3.1, info version 3.0.0. This plugin uses documented `/v3` access/enterprise APIs plus complete `/v1` Log Management and `/v2` usage/export contracts on the same host. The `/v1/enterprise/*` family is explicitly deprecated and omitted.

For enterprise-token delegation, set the plugin option `delegateAccountId`; it sends `x-delegate-account-id`. Mezmo documents this header for enterprise tokens only. The option is static for this plugin instance. For each delegated account, create a separate `createCorsair` client with exactly one `mezmo()` registration; do not register multiple Mezmo instances in the same client.

The plugin has no public/keyless operations. It never logs inputs or outputs. Errors redact request bodies, paths, query values, and echoed response strings while preserving HTTP status and rate-limit metadata.

## Operations

Every operation validates strict inputs and provider responses with Zod schemas.

| Operation | Method and path | Permission | Official reference |
| --- | --- | --- | --- |
| `accessToken.list` | `GET /v3/auth/token` | access_token:read | [Retrieve all access tokens for a user](https://docs.mezmo.com/api-reference/access-token/retrieve-all-access-tokens-for-a-user.md) |
| `accessToken.create` | `POST /v3/auth/token` | access_token:write | [Create access token](https://docs.mezmo.com/api-reference/access-token/create-access-token.md) |
| `accessToken.update` | `PATCH /v3/auth/token/{token_id}` | access_token:write | [Update an access token](https://docs.mezmo.com/api-reference/access-token/update-an-access-token.md) |
| `accessToken.delete` | `DELETE /v3/auth/token/{token_id}` | access_token:write | [Remove an access token](https://docs.mezmo.com/api-reference/access-token/remove-an-access-token.md) |
| `account.list` | `GET /v3/auth/account` | account:read | [Retrieve all available platform accounts](https://docs.mezmo.com/api-reference/account/retrieve-all-available-platform-accounts.md) |
| `account.get` | `GET /v3/auth/account/{account_id}` | account:read | [Retrieve a specific platform account](https://docs.mezmo.com/api-reference/account/retrieve-a-specific-platform-account.md) |
| `archiving.get` | `GET /v1/config/archiving` | archiving:read | [Get Archive Configuration](https://docs.mezmo.com/api-reference/archiving/get-archive-configuration.md) |
| `archiving.create` | `POST /v1/config/archiving` | archiving:write | [Create Archive Configuration](https://docs.mezmo.com/api-reference/archiving/create-archive-configuration.md) |
| `archiving.update` | `PUT /v1/config/archiving` | archiving:write | [Update Archive Configuration](https://docs.mezmo.com/api-reference/archiving/update-archive-configuration.md) |
| `archiving.delete` | `DELETE /v1/config/archiving` | archiving:manage | [Delete Archive Configuration](https://docs.mezmo.com/api-reference/archiving/delete-archive-configuration.md) |
| `board.list` | `GET /v1/config/board` | board:read | [List Boards](https://docs.mezmo.com/api-reference/board/list-boards.md) |
| `enterprise.get` | `GET /v3/enterprise` | Not listed in the route page | [Get an Enterprise and its child Accounts](https://docs.mezmo.com/api-reference/enterprise/get-an-enterprise-and-its-child-accounts.md) |
| `enterprise.accounts.create` | `POST /v3/enterprise/account` | Not listed in the route page | [Create a new Enterprise Child Organization (Account)](https://docs.mezmo.com/api-reference/enterprise/create-a-new-enterprise-child-organization-account.md) |
| `enterprise.accounts.get` | `GET /v3/enterprise/account/{account_id}` | Not listed in the route page | [Retrieve a specific child account under an enterprise organization](https://docs.mezmo.com/api-reference/enterprise/retrieve-a-specific-child-account-under-an-enterprise-organization.md) |
| `enterprise.accounts.attach` | `PATCH /v3/enterprise/account/{account_id}/attach` | Not listed in the route page | [Link Child Account](https://docs.mezmo.com/api-reference/enterprise/link-child-account.md) |
| `enterprise.accounts.detach` | `PATCH /v3/enterprise/account/{account_id}/detach` | Not listed in the route page | [Unlink Child Account](https://docs.mezmo.com/api-reference/enterprise/unlink-child-account.md) |
| `enterprise.pipelines.list` | `GET /v3/enterprise/pipeline` | Not listed in the route page | [Get pipelines for all child organizations of an enterprise](https://docs.mezmo.com/api-reference/enterprise/get-pipelines-for-all-child-organizations-of-an-enterprise.md) |
| `enterprise.pipelines.usageMetrics` | `GET /v3/enterprise/pipeline/metric/usage` | Not listed in the route page | [Get pipeline usage metrics for all child organizations of an enterprise](https://docs.mezmo.com/api-reference/enterprise/get-pipeline-usage-metrics-for-all-child-organizations-of-an-enterprise.md) |
| `enterprise.pipelines.listNodes` | `GET /v3/enterprise/pipeline/node` | Not listed in the route page | [Get pipeline node types and schemas](https://docs.mezmo.com/api-reference/enterprise/get-pipeline-node-types-and-schemas.md) |
| `exclusions.list` | `GET /v1/config/ingestion/exclusions` | exclusion:read | [List Exclusion Rules](https://docs.mezmo.com/api-reference/exclusions/list-exclusion-rules.md) |
| `exclusions.create` | `POST /v1/config/ingestion/exclusions` | exclusion:write | [Create Exclusion Rule](https://docs.mezmo.com/api-reference/exclusions/create-exclusion-rule.md) |
| `exclusions.get` | `GET /v1/config/ingestion/exclusions/{id}` | exclusion:read | [Get Exclusion Rule](https://docs.mezmo.com/api-reference/exclusions/get-exclusion-rule.md) |
| `exclusions.update` | `PATCH /v1/config/ingestion/exclusions/{id}` | exclusion:write | [Update Exclusion Rule](https://docs.mezmo.com/api-reference/exclusions/update-exclusion-rule.md) |
| `exclusions.delete` | `DELETE /v1/config/ingestion/exclusions/{id}` | exclusion:manage | [Delete Exclusion Rule](https://docs.mezmo.com/api-reference/exclusions/delete-exclusion-rule.md) |
| `export.v2` | `GET /v2/export` | log:read | [Export log lines](https://docs.mezmo.com/api-reference/export/export-log-lines-1.md) |
| `indexRateAlert.get` | `GET /v1/config/index-rate` | index_rate_alert:read | [Get Index Rate Alert](https://docs.mezmo.com/api-reference/index-rate-alert/get-index-rate-alert.md) |
| `indexRateAlert.update` | `PUT /v1/config/index-rate` | index_rate_alert:write | [Update Index Rate Alert](https://docs.mezmo.com/api-reference/index-rate-alert/update-index-rate-alert.md) |
| `investigations.list` | `GET /v3/ai-history/investigation` | Not listed in the route page | [Retrieve a list of AI investigations for the account](https://docs.mezmo.com/api-reference/investigation/retrieve-a-list-of-ai-investigations-for-the-account.md) |
| `investigations.get` | `GET /v3/ai-history/investigation/{investigation_id}` | Not listed in the route page | [Retrieve a specific AI investigation.](https://docs.mezmo.com/api-reference/investigation/retrieve-a-specific-ai-investigation.md) |
| `keys.list` | `GET /v1/config/keys` | ingest_key:manage | [Retrieve a list of all the keys](https://docs.mezmo.com/api-reference/keys/retrieve-a-list-of-all-the-keys.md) |
| `keys.create` | `POST /v1/config/keys` | ingest_key:manage | [Create a new key](https://docs.mezmo.com/api-reference/keys/create-a-new-key.md) |
| `keys.get` | `GET /v1/config/keys/{id}` | ingest_key:manage | [Retrieve a specific key](https://docs.mezmo.com/api-reference/keys/retrieve-a-specific-key.md) |
| `keys.update` | `PUT /v1/config/keys/{id}` | ingest_key:manage | [Update one or more fields of a key resource](https://docs.mezmo.com/api-reference/keys/update-one-or-more-fields-of-a-key-resource.md) |
| `keys.delete` | `DELETE /v1/config/keys/{id}` | ingest_key:manage | [Delete a specific key](https://docs.mezmo.com/api-reference/keys/delete-a-specific-key.md) |
| `members.list` | `GET /v1/config/members` | user:read | [Lists all members](https://docs.mezmo.com/api-reference/members/lists-all-members.md) |
| `members.create` | `POST /v1/config/members` | account:manage | [Creates a new member](https://docs.mezmo.com/api-reference/members/creates-a-new-member.md) |
| `members.get` | `GET /v1/config/members/{email}` | user:read | [Retrieve a member](https://docs.mezmo.com/api-reference/members/retrieve-a-member.md) |
| `members.update` | `PUT /v1/config/members/{email}` | account:manage | [Update a member](https://docs.mezmo.com/api-reference/members/update-a-member.md) |
| `members.delete` | `DELETE /v1/config/members/{email}` | account:manage | [Delete a member](https://docs.mezmo.com/api-reference/members/delete-a-member.md) |
| `parsingTemplates.list` | `GET /v1/config/parsing-template` | custom_parsing:read | [List Parsing Templates](https://docs.mezmo.com/api-reference/parsing-template/list-parsing-templates.md) |
| `parsingTemplates.get` | `GET /v1/config/parsing-template/{templateId}` | custom_parsing:read | [Get Parsing Template](https://docs.mezmo.com/api-reference/parsing-template/get-parsing-template.md) |
| `roles.permissions` | `GET /v3/auth/permission` | Not listed in the route page | [Retrieve the set of defined permissions](https://docs.mezmo.com/api-reference/role/retrieve-the-set-of-defined-permissions.md) |
| `roles.list` | `GET /v3/auth/role` | role:read | [Retrieve a list of roles](https://docs.mezmo.com/api-reference/role/retrieve-a-list-of-roles.md) |
| `roles.create` | `POST /v3/auth/role` | role:write | [Create a new role](https://docs.mezmo.com/api-reference/role/create-a-new-role.md) |
| `roles.get` | `GET /v3/auth/role/{role_id}` | role:read | [Get a specific role by its identifier](https://docs.mezmo.com/api-reference/role/get-a-specific-role-by-its-identifier.md) |
| `roles.update` | `PUT /v3/auth/role/{role_id}` | role:write | [Update a single role](https://docs.mezmo.com/api-reference/role/update-a-single-role.md) |
| `roles.delete` | `DELETE /v3/auth/role/{role_id}` | role:manage | [Delete a role](https://docs.mezmo.com/api-reference/role/delete-a-role.md) |
| `roles.users` | `GET /v3/auth/role/{role_id}/user` | user:read | [Retrieve the users assigned to a role](https://docs.mezmo.com/api-reference/role/retrieve-the-users-assigned-to-a-role.md) |
| `screens.list` | `GET /v1/config/screen` | screen:read | [List all screens](https://docs.mezmo.com/api-reference/screens/list-all-screens.md) |
| `screens.create` | `POST /v1/config/screen` | screen:write | [Creates a new screen](https://docs.mezmo.com/api-reference/screens/creates-a-new-screen.md) |
| `screens.get` | `GET /v1/config/screen/{id}` | screen:read | [Retrieve a screen](https://docs.mezmo.com/api-reference/screens/retrieve-a-screen.md) |
| `screens.delete` | `DELETE /v1/config/screen/{id}` | screen:manage | [Delete a screen](https://docs.mezmo.com/api-reference/screens/delete-a-screen.md) |
| `serviceAccounts.list` | `GET /v3/auth/service-account` | service_account:read | [Retrieve all service accounts](https://docs.mezmo.com/api-reference/service-account/retrieve-all-service-accounts.md) |
| `serviceAccounts.create` | `POST /v3/auth/service-account` | service_account:write | [Create a new service account](https://docs.mezmo.com/api-reference/service-account/create-a-new-service-account.md) |
| `serviceAccounts.get` | `GET /v3/auth/service-account/{service_account_id}` | service_account:read | [Retrieve information about a specific service account](https://docs.mezmo.com/api-reference/service-account/retrieve-information-about-a-specific-service-account.md) |
| `serviceAccounts.update` | `PUT /v3/auth/service-account/{service_account_id}` | service_account:write | [Update a service account with new roles and permissions](https://docs.mezmo.com/api-reference/service-account/update-a-service-account-with-new-roles-and-permissions.md) |
| `serviceAccounts.delete` | `DELETE /v3/auth/service-account/{service_account_id}` | service_account:manage | [Delete a service account](https://docs.mezmo.com/api-reference/service-account/delete-a-service-account.md) |
| `serviceAccounts.roles` | `GET /v3/auth/service-account/{service_account_id}/role` | role:read | [Retrieve the roles assigned to a service account](https://docs.mezmo.com/api-reference/service-account/retrieve-the-roles-assigned-to-a-service-account.md) |
| `serviceAccounts.rotateKey` | `PATCH /v3/auth/service-account/{service_account_id}/rotate` | service_account:write | [Rotate the access key of a service account](https://docs.mezmo.com/api-reference/service-account/rotate-the-access-key-of-a-service-account.md) |
| `suspensions.getStatus` | `GET /v1/config/ingestion/status` | log:read | [Get Ingestion Status](https://docs.mezmo.com/api-reference/suspensions/get-ingestion-status.md) |
| `suspensions.begin` | `POST /v1/config/ingestion/suspend` | log:manage | [Initiate Ingestion Suspension](https://docs.mezmo.com/api-reference/suspensions/initiate-ingestion-suspension.md) |
| `suspensions.confirm` | `POST /v1/config/ingestion/suspend/confirm` | log:manage | [Confirm Ingestion Suspension](https://docs.mezmo.com/api-reference/suspensions/confirm-ingestion-suspension.md) |
| `suspensions.resume` | `POST /v1/config/ingestion/resume` | log:manage | [Resume Ingestion](https://docs.mezmo.com/api-reference/suspensions/resume-ingestion.md) |
| `usage.totals` | `GET /v2/usage` | log:read | [Retrieve account usage totals](https://docs.mezmo.com/api-reference/usage-v2/retrieve-account-usage-totals.md) |
| `usage.apps.list` | `GET /v2/usage/apps` | log:read | [List Usage By App](https://docs.mezmo.com/api-reference/usage-v2/list-usage-by-app.md) |
| `usage.apps.get` | `GET /v2/usage/apps/{name}` | log:read | [Get Usage By App](https://docs.mezmo.com/api-reference/usage-v2/get-usage-by-app.md) |
| `usage.hosts.list` | `GET /v2/usage/hosts` | log:read | [List Usage by Host](https://docs.mezmo.com/api-reference/usage-v2/list-usage-by-host.md) |
| `usage.hosts.get` | `GET /v2/usage/hosts/{name}` | log:read | [Get Usage by Host](https://docs.mezmo.com/api-reference/usage-v2/get-usage-by-host.md) |
| `usage.tags.list` | `GET /v2/usage/tags` | log:read | [List Usage by Tag](https://docs.mezmo.com/api-reference/usage-v2/list-usage-by-tag.md) |
| `usage.tags.get` | `GET /v2/usage/tags/{name}` | log:read | [Get Usage by Tag](https://docs.mezmo.com/api-reference/usage-v2/get-usage-by-tag.md) |
| `users.list` | `GET /v3/auth/user` | user:read | [Retrieve a list of users](https://docs.mezmo.com/api-reference/user/retrieve-a-list-of-users.md) |
| `users.create` | `POST /v3/auth/user` | user:manage | [Create or join a user](https://docs.mezmo.com/api-reference/user/create-or-join-a-user.md) |
| `users.get` | `GET /v3/auth/user/{user_id}` | user:read | [Retrieve a user](https://docs.mezmo.com/api-reference/user/retrieve-a-user.md) |
| `users.update` | `PATCH /v3/auth/user/{user_id}` | user:manage | [Modify a user](https://docs.mezmo.com/api-reference/user/modify-a-user.md) |
| `users.delete` | `DELETE /v3/auth/user/{user_id}` | user:manage | [Remove a user from the account](https://docs.mezmo.com/api-reference/user/remove-a-user-from-the-account.md) |
| `users.replaceRoles` | `PUT /v3/auth/user/{user_id}/role` | user:manage | [Replace the roles assigned to a user](https://docs.mezmo.com/api-reference/user/replace-the-roles-assigned-to-a-user.md) |

The official operation pages do not publish a fine-grained permission cell for the eight Enterprise routes or the two AI investigation routes, nor for `roles.permissions`. The plugin does not invent a scope for those operations; access is still enforced by Mezmo for the configured token type and account context.

## Pagination and limits

- `export.v2` returns a JSON envelope with `lines` and `pagination_id`; each page is limited to 10,000 lines. Reuse all filters unchanged between pages.
- Log line entries and documented `additionalProperties` maps are intentionally extensible JSON values; they are represented as JSON-compatible records rather than guessed closed field sets.
- Screen widget position arrays have `{}` item schemas in OpenAPI. The plugin preserves JSON values there instead of assuming coordinate scalar types; the documented read-only `id` and `account` fields are rejected on create.
- Usage v2 routes are daily-granularity reports: from/to are ISO-8601 date-times, but only their day portions are used.
- The current official API reference/OpenAPI publishes 429 responses for relevant operations but does not state numeric account-wide API rate limits, a Retry-After guarantee, or provider retry rules. Corsair's shared HTTP transport owns its standard 429 retry/Retry-After handling; this plugin adds no 5xx or write replay retries.
- The platform API docs do not specify an overall timeout, so the shared request transport's 20-second timeout remains in effect.

## Credential and destructive-operation notes

- Personal access token creation, service-account creation/rotation, and key creation can return key material; those values are returned to the caller but are not logged. Store them securely.
- Omitting both roles and permissions when creating a service account defaults it to admin according to the API reference.
- Ingestion suspension is a two-step flow. `suspensions.begin` returns a token; `suspensions.confirm` stops ingestion, and Mezmo warns data sent during suspension is lost.
- Archive configuration requests may contain object-storage credentials. Propagated API errors scrub bodies, URLs, and echoed strings.
- Service-account key rotation returns the replacement key once. The previous key remains valid until its existing expiration, or for 24 hours after rotation when it had no expiration.

## Explicit exclusions from the combined OpenAPI

The matrix below lists every operation in the current 229-operation combined specification that is not implemented. Those routes are excluded because they are deprecated, use a different credential/host model, or lack a complete documented success contract.

| Product area | Excluded method and paths | Reason |
| --- | --- | --- |
| Alerting | `PUT /v3/pipeline/{pipeline_id}/{component_kind}/{component_id}/alert/{alert_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/{component_kind}/{component_id}/alert/{alert_id}`<br>`GET /v3/pipeline/{pipeline_id}/alert/{alert_id}`<br>`GET /v3/pipeline/{pipeline_id}/alert`<br>`POST /v3/pipeline/{pipeline_id}/{component_kind}/{component_id}/alert`<br>`GET /v3/pipeline/{pipeline_id}/usage-threshold-alert/{usage_threshold_alert_id}`<br>`PUT /v3/pipeline/{pipeline_id}/usage-threshold-alert/{usage_threshold_alert_id}`<br>`PATCH /v3/pipeline/{pipeline_id}/usage-threshold-alert/{usage_threshold_alert_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/usage-threshold-alert/{usage_threshold_alert_id}`<br>`GET /v3/pipeline/{pipeline_id}/usage-threshold-alert`<br>`POST /v3/pipeline/{pipeline_id}/usage-threshold-alert` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Board | `POST /v1/config/board`<br>`GET /v1/config/board/{boardId}`<br>`DELETE /v1/config/board/{boardId}` | Only list boards has a complete response schema; create, detail (graph objects), and delete responses are incomplete. |
| Configuration | `GET /v1/config/view`<br>`POST /v1/config/view`<br>`GET /v1/config/view/{viewId}`<br>`PUT /v1/config/view/{viewId}`<br>`DELETE /v1/config/view/{viewId}`<br>`GET /v1/config/presetalert`<br>`POST /v1/config/presetalert`<br>`GET /v1/config/presetalert/{presetId}`<br>`PUT /v1/config/presetalert/{presetId}`<br>`DELETE /v1/config/presetalert/{presetId}`<br>`GET /v1/config/categories/{type}`<br>`POST /v1/config/categories/{type}`<br>`GET /v1/config/categories/{type}/{id}`<br>`PUT /v1/config/categories/{type}/{id}`<br>`DELETE /v1/config/categories/{type}/{id}` | The request schemas are published, but successful response bodies are open-ended objects without documented resource fields. |
| Data Classification & Profiling | `GET /v3/pipeline/classifier/analysis`<br>`PATCH /v3/pipeline/classifier/analysis/{analysis_id}`<br>`GET /v3/pipeline/classifier/{analysis_id}/fields`<br>`GET /v3/pipeline/classifier/{analysis_id}/fields/{field_name}`<br>`GET /v3/pipeline/metric/usage/profile`<br>`GET /v3/pipeline/{pipeline_id}/transform/{pipeline_transform_id}/classifier/analysis`<br>`GET /v3/pipeline/transform/classifier/analysis` | The API reference documents request parameters but omits complete successful response schemas. |
| Edge - Local Deploy | `GET /v3/pipeline/account/local-deploy/config`<br>`POST /v3/pipeline/account/local-deploy/config`<br>`POST /v3/pipeline/account/local-deploy/log`<br>`GET /v3/pipeline/account/local-deploy/tasks`<br>`DELETE /v3/pipeline/account/local-deploy/heartbeat/{edge_id}`<br>`GET /v3/pipeline/account/local-deploy/heartbeat`<br>`POST /v3/pipeline/account/local-deploy/metric/usage`<br>`POST /v3/pipeline/account/local-deploy/tasks/{task_id}/results` | Edge control-plane responses are not specified with complete success schemas; these are agent check-in/task protocol routes rather than documented general account operations. |
| Enterprise | `PATCH /v3/enterprise/account`<br>`GET /v3/enterprise/pipeline/metric/health` | The bulk PATCH result and enterprise pipeline health response have undocumented data fields; the other complete v3 enterprise operations are implemented. |
| Enterprise v1 | `GET /v1/enterprise/account`<br>`POST /v1/enterprise/account`<br>`GET /v1/enterprise/account/{accountId}`<br>`PUT /v1/enterprise/account/{accountId}`<br>`DELETE /v1/enterprise/account/{accountId}`<br>`GET /v1/enterprise/keys`<br>`POST /v1/enterprise/keys`<br>`GET /v1/enterprise/keys/{id}`<br>`DELETE /v1/enterprise/keys/{id}` | Deprecated in the official index; the v3 Enterprise API supersedes these routes. |
| Export | `GET /v1/export` | The v1 route has raw JSONL streaming and email-delivery response modes that are not described by one complete structured response contract. |
| Groups | `GET /v1/config/groups`<br>`POST /v1/config/groups`<br>`GET /v1/config/groups/{groupId}`<br>`PATCH /v1/config/groups/{groupId}`<br>`DELETE /v1/config/groups/{groupId}` | The request schemas are published, but successful response bodies are open-ended objects without documented resource fields. |
| Incident Mode | `GET /v3/pipeline/state-variable/{state_variable_id}`<br>`PUT /v3/pipeline/state-variable/{state_variable_id}`<br>`GET /v3/pipeline/state-variable`<br>`POST /v3/pipeline/state-variable`<br>`PATCH /v3/pipeline/state-variable` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Ingestion | `POST /logs/ingest` | Separate logs.mezmo.com host with deprecated apikey/basic credentials instead of platform access-token auth, plus an opaque success response. |
| Log Volume Reduction | `POST /v3/pipeline/{pipeline_id}/log-volume-reduction` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Metrics | `GET /v3/pipeline/{pipeline_id}/event_metrics`<br>`GET /v3/pipeline/metric/health`<br>`GET /v3/pipeline/metric/usage`<br>`GET /v3/pipeline/metric/usage/profile/log-clustering`<br>`GET /v3/pipeline/metric/usage/profile/log-clustering/samples` | The API reference documents request parameters but omits complete successful response schemas. |
| Parsing Template | `DELETE /v1/config/parsing-template/{templateId}` | Delete returns an undocumented success object; list and detail are implemented with the documented recursive operators schema. |
| Pipeline | `GET /v3/pipeline/account`<br>`PATCH /v3/pipeline/account`<br>`PUT /v3/pipeline/{pipeline_id}/processing-status` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Pipeline Export | `POST /v3/pipeline/{pipeline_id}/export`<br>`GET /v3/pipeline/to-manifest/{pipeline_id}` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Pipeline Management | `GET /v3/pipeline/{pipeline_id}`<br>`PUT /v3/pipeline/{pipeline_id}`<br>`DELETE /v3/pipeline/{pipeline_id}`<br>`GET /v3/pipeline`<br>`POST /v3/pipeline`<br>`GET /v3/pipeline/audit-event`<br>`POST /v3/pipeline/from-manifest/prepare`<br>`POST /v3/pipeline/from-manifest`<br>`GET /v3/pipeline/health`<br>`GET /v3/pipeline/node`<br>`POST /v3/pipeline/pre-built`<br>`GET /v3/pipeline/{pipeline_id}/revision/{pipeline_revision_lookup}`<br>`GET /v3/pipeline/{pipeline_id}/revision`<br>`POST /v3/pipeline/{pipeline_id}/publish`<br>`POST /v3/pipeline/{pipeline_id}/revert`<br>`POST /v3/pipeline/with-components`<br>`POST /v3/pipeline/with-linked-components` | Successful response bodies are absent or unspecified in the published contract; strict output schemas would require guessing. |
| Pipeline Nodes | `GET /v3/pipeline/{pipeline_id}/sink/{pipeline_sink_id}`<br>`PUT /v3/pipeline/{pipeline_id}/sink/{pipeline_sink_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/sink/{pipeline_sink_id}`<br>`POST /v3/pipeline/{pipeline_id}/sink`<br>`GET /v3/pipeline/{pipeline_id}/source/{pipeline_source_id}`<br>`PUT /v3/pipeline/{pipeline_id}/source/{pipeline_source_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/source/{pipeline_source_id}`<br>`POST /v3/pipeline/{pipeline_id}/source`<br>`GET /v3/pipeline/{pipeline_id}/transform/{pipeline_transform_id}`<br>`PUT /v3/pipeline/{pipeline_id}/transform/{pipeline_transform_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/transform/{pipeline_transform_id}`<br>`POST /v3/pipeline/{pipeline_id}/transform`<br>`GET /v3/pipeline/{pipeline_id}/transform-group/{pipeline_transform_group_id}`<br>`PUT /v3/pipeline/{pipeline_id}/transform-group/{pipeline_transform_group_id}`<br>`DELETE /v3/pipeline/{pipeline_id}/transform-group/{pipeline_transform_group_id}`<br>`POST /v3/pipeline/{pipeline_id}/transform-group` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Processor Groups | `GET /v3/transform-group/{transform_group_id}`<br>`PUT /v3/transform-group/{transform_group_id}`<br>`DELETE /v3/transform-group/{transform_group_id}`<br>`GET /v3/transform-group`<br>`POST /v3/transform-group`<br>`POST /v3/transform-group/{transform_group_id}/publish`<br>`POST /v3/transform-group/from-pipeline`<br>`GET /v3/transform-group/{transform_group_id}/revision/{transform_group_revision_lookup}`<br>`GET /v3/transform-group/{transform_group_id}/revision`<br>`GET /v3/transform-group/{transform_group_id}/transform/{transform_group_transform_id}`<br>`PUT /v3/transform-group/{transform_group_id}/transform/{transform_group_transform_id}`<br>`DELETE /v3/transform-group/{transform_group_id}/transform/{transform_group_transform_id}`<br>`POST /v3/transform-group/{transform_group_id}/transform` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Sampling and Simulation | `GET /v3/pipeline/grok-pattern`<br>`POST /v3/pipeline/grok-pattern/simulate`<br>`POST /v3/pipeline/regex-pattern/simulate`<br>`POST /v3/pipeline/{pipeline_id}/simulate/{pipeline_source_id}`<br>`POST /v3/pipeline/{pipeline_id}/tap/{component_id}`<br>`POST /v3/pipeline/timestamp-format/simulate`<br>`GET /v3/pipeline/{container_id}/source/{source_id}/sample/{sample_id}`<br>`PUT /v3/pipeline/{container_id}/source/{source_id}/sample/{sample_id}`<br>`DELETE /v3/pipeline/{container_id}/source/{source_id}/sample/{sample_id}`<br>`GET /v3/pipeline/{container_id}/source/{source_id}/sample`<br>`POST /v3/pipeline/{container_id}/source/{source_id}/sample`<br>`POST /v3/transform-group/{transform_group_id}/simulate` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Shared Sources | `GET /v3/pipeline/gateway-route/{gateway_route_id}`<br>`PUT /v3/pipeline/gateway-route/{gateway_route_id}`<br>`PATCH /v3/pipeline/gateway-route/{gateway_route_id}`<br>`DELETE /v3/pipeline/gateway-route/{gateway_route_id}`<br>`GET /v3/pipeline/gateway-route`<br>`POST /v3/pipeline/gateway-route`<br>`DELETE /v3/pipeline/gateway-route/{gateway_route_id}/access-key/{id}`<br>`POST /v3/pipeline/gateway-route/{gateway_route_id}/access-key`<br>`DELETE /v3/pipeline/gateway-route/{gateway_route_id}/signing-key/{id}`<br>`PUT /v3/pipeline/gateway-route/{gateway_route_id}/signing-key` | The published successful response contract is absent or does not define response fields, so no complete Zod output contract can be stated. |
| Usage v1 | `GET /v1/usage/apps`<br>`GET /v1/usage/apps/{name}`<br>`GET /v1/usage/tags`<br>`GET /v1/usage/tags/{name}`<br>`GET /v1/usage/hosts`<br>`GET /v1/usage/hosts/{name}` | The legacy usage routes have generic success objects without documented fields; the complete Usage v2 contract is implemented. |

The API reference/OpenAPI contains no inbound webhook receiver operation, so `webhooks` is empty. The separate AURA self-hosted web server APIs are also outside this platform-key plugin: they run at a customer-configured host and have no Mezmo platform access-token contract. The excluded AURA routes are `GET /health`, `GET /v1/models`, `POST /v1/chat/completions`, `GET /aura/info` (also `?detail=tools`), `POST /v1/approvals/{decision_id}`, `GET /.well-known/agent-card.json`, `POST /a2a/v1/message:send`, `POST /a2a/v1/message:stream`, `GET /a2a/v1/tasks`, `GET /a2a/v1/tasks/{id}`, `POST /a2a/v1/tasks/{id}:cancel`, `GET /a2a/v1/tasks/{id}:subscribe`, `GET` and `POST /a2a/v1/tasks/{id}/subscribe` (legacy), `POST /a2a/v1/tasks/{id}/cancel` (legacy), `POST /a2a/v1/rpc`, and `POST /` for the A2A v0.3 binding. Chat and message streaming can be long-running SSE (the AURA server documents up to 900 seconds); A2A has no built-in authentication. See the [AURA Web Server Reference](https://docs.mezmo.com/aura/web-server-reference.md), [A2A Integration](https://docs.mezmo.com/aura/a2a-implementation.md), [HITL](https://docs.mezmo.com/aura/hitl.md), and [Streaming API Guide](https://docs.mezmo.com/aura/streaming-api-guide.md). The Slack ingress is Socket Mode, not an inbound REST webhook receiver.

## References

- [Mezmo API overview and authentication](https://docs.mezmo.com/docs/api.md)
- [API references index](https://docs.mezmo.com/_llms/api-references.txt)
- [Combined OpenAPI specification](https://docs.mezmo.com/apis/combined-mezmo-api.yaml)
- [Documentation index](https://docs.mezmo.com/llms.txt)

## License

Apache-2.0
