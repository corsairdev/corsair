# @corsair-dev/nocodb

NocoDB Cloud and self-hosted plugin for the v3 Data and Meta REST APIs: records, links, workspaces, bases, tables, fields, views, collaboration, dashboards, workflows, scripts, tokens, comments and attachments (106 operations).

## Install

```bash
pnpm add @corsair-dev/nocodb
```

## Authentication and base URL

Create a NocoDB API token and store it as the plugin’s `api_key`. NocoDB accepts either the `xc-token` header (default) or `Authorization: Bearer`; set `authHeader: 'bearer'` to use Bearer auth. Cloud uses `https://app.nocodb.com` by default. For self-hosted instances set `baseUrl` to the server origin, such as `http://localhost:8080`.

All operations require an API token. The token owner’s NocoDB role and token scope must allow the requested operation. The plugin does not log request bodies, response bodies, record values or credentials.

## Endpoint coverage

Every listed route is implemented with a route-specific strict Zod request schema and a response schema derived from the published OpenAPI document. Request values include `path`, and where applicable `query` and `body`.

| Operation | Method | Path | Risk | Official reference |
| --- | --- | --- | --- | --- |
| `workspacesList` | `GET` | `/api/v3/meta/workspaces` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceCreate` | `POST` | `/api/v3/meta/workspaces` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceRead` | `GET` | `/api/v3/meta/workspaces/{workspaceId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceUpdate` | `PATCH` | `/api/v3/meta/workspaces/{workspaceId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceDelete` | `DELETE` | `/api/v3/meta/workspaces/{workspaceId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `basesList` | `GET` | `/api/v3/meta/workspaces/{workspaceId}/bases` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseCreate` | `POST` | `/api/v3/meta/workspaces/{workspaceId}/bases` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceMembersRead` | `GET` | `/api/v3/meta/workspaces/{workspaceId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceMembersInvite` | `POST` | `/api/v3/meta/workspaces/{workspaceId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceMembersUpdate` | `PATCH` | `/api/v3/meta/workspaces/{workspaceId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workspaceMembersDelete` | `DELETE` | `/api/v3/meta/workspaces/{workspaceId}/members` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseRead` | `GET` | `/api/v3/meta/bases/{baseId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tablesList` | `GET` | `/api/v3/meta/bases/{baseId}/tables` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tableCreate` | `POST` | `/api/v3/meta/bases/{baseId}/tables` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tableRead` | `GET` | `/api/v3/meta/bases/{baseId}/tables/{tableId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tableUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/tables/{tableId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tableDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/tables/{tableId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewsList` | `GET` | `/api/v3/meta/bases/{baseId}/tables/{tableId}/views` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewCreate` | `POST` | `/api/v3/meta/bases/{baseId}/tables/{tableId}/views` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldCreate` | `POST` | `/api/v3/meta/bases/{baseId}/tables/{tableId}/fields` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldRead` | `GET` | `/api/v3/meta/bases/{baseId}/fields/{fieldId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/fields/{fieldId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/fields/{fieldId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldOptionsCreate` | `POST` | `/api/v3/meta/bases/{baseId}/fields/{fieldId}/options` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `fieldOptionsDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/fields/{fieldId}/options` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewRead` | `GET` | `/api/v3/meta/bases/{baseId}/views/{viewId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/views/{viewId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/views/{viewId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewFiltersList` | `GET` | `/api/v3/meta/bases/{baseId}/views/{viewId}/filters` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewFilterCreate` | `POST` | `/api/v3/meta/bases/{baseId}/views/{viewId}/filters` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewFilterReplace` | `PUT` | `/api/v3/meta/bases/{baseId}/views/{viewId}/filters` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewFilterUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/views/{viewId}/filters` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewFilterDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/views/{viewId}/filters` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewSortsList` | `GET` | `/api/v3/meta/bases/{baseId}/views/{viewId}/sorts` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewSortCreate` | `POST` | `/api/v3/meta/bases/{baseId}/views/{viewId}/sorts` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewSortUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/views/{viewId}/sorts` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `viewSortDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/views/{viewId}/sorts` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseMembersList` | `GET` | `/api/v3/meta/bases/{baseId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseMembersInvite` | `POST` | `/api/v3/meta/bases/{baseId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseMembersUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `baseMembersDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/members` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `permissionsList` | `GET` | `/api/v3/meta/bases/{baseId}/permissions` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `permissionSet` | `PUT` | `/api/v3/meta/bases/{baseId}/permissions` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `permissionDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/permissions/{permissionId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `scriptsList` | `GET` | `/api/v3/meta/bases/{baseId}/scripts` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `scriptCreate` | `POST` | `/api/v3/meta/bases/{baseId}/scripts` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `scriptRead` | `GET` | `/api/v3/meta/bases/{baseId}/scripts/{scriptId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `scriptUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/scripts/{scriptId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `scriptDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/scripts/{scriptId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardsList` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardCreate` | `POST` | `/api/v3/meta/bases/{baseId}/dashboards` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardRead` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dashboardDataRead` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/data` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetsList` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetCreate` | `POST` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetRead` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `widgetDataRead` | `GET` | `/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}/data` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workflowsList` | `GET` | `/api/v3/meta/bases/{baseId}/workflows` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workflowRead` | `GET` | `/api/v3/meta/bases/{baseId}/workflows/{workflowId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workflowExecute` | `POST` | `/api/v3/meta/bases/{baseId}/workflows/{workflowId}/execute` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workflowExecutionsList` | `GET` | `/api/v3/meta/bases/{baseId}/workflows/{workflowId}/executions` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `workflowExecutionRead` | `GET` | `/api/v3/meta/bases/{baseId}/workflows/{workflowId}/executions/{executionId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `dbDataTableRowList` | `GET` | `/api/v3/data/{baseId}/{tableId}/records` | `read` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowCreate` | `POST` | `/api/v3/data/{baseId}/{tableId}/records` | `write` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowUpdate` | `PATCH` | `/api/v3/data/{baseId}/{tableId}/records` | `write` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowDelete` | `DELETE` | `/api/v3/data/{baseId}/{tableId}/records` | `destructive` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowUpsert` | `POST` | `/api/v3/data/{baseId}/{tableId}/records/upsert` | `write` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowRead` | `GET` | `/api/v3/data/{baseId}/{tableId}/records/{recordId}` | `read` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowAttachmentUpload` | `POST` | `/api/v3/data/{baseId}/{tableId}/records/{recordId}/fields/{fieldId}/upload` | `write` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowCount` | `GET` | `/api/v3/data/{baseId}/{tableId}/count` | `read` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowNestedList` | `GET` | `/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}` | `read` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowNestedLink` | `POST` | `/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}` | `write` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `dbDataTableRowNestedUnlink` | `DELETE` | `/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}` | `destructive` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `triggerAction` | `POST` | `/api/v3/data/{baseId}/{tableId}/actions/{columnId}` | `destructive` | [NocoDB v3 Data API](https://nocodb.com/apis/v3/data) |
| `teamsList` | `GET` | `/api/v3/meta/workspaces/{workspaceId}/teams` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsCreate` | `POST` | `/api/v3/meta/workspaces/{workspaceId}/teams` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsRead` | `GET` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsUpdate` | `PATCH` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsDelete` | `DELETE` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsMembersAdd` | `POST` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsMembersRemove` | `DELETE` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `teamsMembersUpdate` | `PATCH` | `/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `environmentsList` | `GET` | `/api/v3/meta/workspaces/{workspaceId}/environments` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `environmentsCreate` | `POST` | `/api/v3/meta/workspaces/{workspaceId}/environments` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `environmentsUpdate` | `PATCH` | `/api/v3/meta/workspaces/{workspaceId}/environments/{environmentId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `environmentsDelete` | `DELETE` | `/api/v3/meta/workspaces/{workspaceId}/environments/{environmentId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `orgEnvironmentsList` | `GET` | `/api/v3/meta/orgs/{orgId}/environments` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `orgEnvironmentsCreate` | `POST` | `/api/v3/meta/orgs/{orgId}/environments` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `orgEnvironmentsUpdate` | `PATCH` | `/api/v3/meta/orgs/{orgId}/environments/{environmentId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `orgEnvironmentsDelete` | `DELETE` | `/api/v3/meta/orgs/{orgId}/environments/{environmentId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `feedbackSubmit` | `POST` | `/api/v3/meta/feedback` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tokensList` | `GET` | `/api/v3/meta/tokens` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tokensCreate` | `POST` | `/api/v3/meta/tokens` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tokensUpdate` | `PATCH` | `/api/v3/meta/tokens/{tokenId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `tokensDelete` | `DELETE` | `/api/v3/meta/tokens/{tokenId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `commentsList` | `GET` | `/api/v3/meta/bases/{baseId}/tables/{tableId}/records/{recordId}/comments` | `read` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `commentsCreate` | `POST` | `/api/v3/meta/bases/{baseId}/tables/{tableId}/records/{recordId}/comments` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `commentsUpdate` | `PATCH` | `/api/v3/meta/bases/{baseId}/comments/{commentId}` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `commentsDelete` | `DELETE` | `/api/v3/meta/bases/{baseId}/comments/{commentId}` | `destructive` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |
| `commentsResolve` | `POST` | `/api/v3/meta/bases/{baseId}/comments/{commentId}/resolve` | `write` | [NocoDB v3 Meta API](https://nocodb.com/apis/v3/meta) |

## Pagination, rate limits and errors

Record and link list responses include pagination URLs (`next`/`prev`); pass the documented page query parameters to continue. The workspace bases list uses `limit`/`offset` and `pageInfo`. NocoDB documents a default rate limit of 5 requests/second per user; HTTP 429 responses include `Retry-After`, which the plugin rate-limit handler honors. Provider error bodies use `error`, `message`, optional `details`, and sometimes `requestId`; propagated `ApiError` values preserve status, `Retry-After`, a validated error code and request ID, while stripping provider messages, details and request payloads. HTTP 401/403 indicate missing or insufficient authorization, and 400/422 indicate invalid input.

## Plan-gated routes

NocoDB’s route reference identifies the following plan restrictions:

- Workspace listing/creation is available on all Cloud plans and self-hosted deployments; reading, updating or deleting a specific workspace requires Cloud Business+ or licensed self-hosted Business+.
- Workspace/base collaboration, comments and workflow APIs require Cloud Business+ or licensed self-hosted Business+.
- View, Script and Dashboard APIs require Cloud Enterprise or licensed self-hosted Business+.
- Table/field permission listing is available on every plan; changing permissions requires the paid feature.
- Team operations require a plan with team management. The route reference does not identify the exact tier.
- Environment APIs are available on Cloud plans and self-hosted Enterprise; creating custom environments also requires the custom-environments feature and an eligible role.
- API-token management is available on all Cloud plans and licensed self-hosted Business+.

## Attachment upload

`data` `Upload Attachment to Cell` sends JSON with `contentType`, base64-encoded `file`, and `filename`. NocoDB documents a 20 MB default per-upload limit; attachment count per cell is plan-limited.

## Exclusions

The five Meta `/hooks` webhook-configuration operations are excluded per scope. The six `/api/v3/docs/{baseId}` document operations are outside the requested Data and Meta REST APIs. No inbound webhook endpoint is registered.

## References

- [NocoDB REST API overview](https://nocodb.com/docs/apis-and-mcp/rest-apis)
- [Authentication](https://nocodb.com/docs/apis/authentication)
- [Data API v3](https://nocodb.com/apis/v3/data)
- [Meta API v3](https://nocodb.com/apis/v3/meta)
- [Upload files](https://nocodb.com/docs/apis/upload-files)
- [Errors and rate limits](https://nocodb.com/docs/apis/errors)
