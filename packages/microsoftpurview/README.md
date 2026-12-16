# @corsair-dev/microsoftpurview

Run Microsoft Purview Audit Search and manage Microsoft 365 retention labels through Microsoft Graph.

## Install

```bash
pnpm add @corsair-dev/microsoftpurview
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditQueries.create` | `microsoftpurview.api.auditQueries.create` | `destructive` | Submit an asynchronous Audit Search query for specified dates and optional workload filters. The submission consumes tenant audit-query quota. |
| `auditQueries.get` | `microsoftpurview.api.auditQueries.get` | `read` | Read a submitted Audit Search query by its ID, including its status before retrieving records. |
| `auditQueries.list` | `microsoftpurview.api.auditQueries.list` | `read` | List recorded Microsoft Purview Audit Search queries and their status. Continue with nextLink from the previous result. |
| `auditRecords.list` | `microsoftpurview.api.auditRecords.list` | `read` | Read the records of one audit query. After the query succeeds, continue through its result pages with nextLink. |
| `retentionLabels.create` | `microsoftpurview.api.retentionLabels.create` | `destructive` | Create a label that controls how Microsoft 365 content is retained and what happens when retention ends. |
| `retentionLabels.delete` | `microsoftpurview.api.retentionLabels.delete` | `destructive` | Remove the specified records-management retention label from the organization. |
| `retentionLabels.get` | `microsoftpurview.api.retentionLabels.get` | `read` | Read a retention label and optionally expand its defined file plan descriptors or event type. |
| `retentionLabels.list` | `microsoftpurview.api.retentionLabels.list` | `read` | Read records-management retention labels for the Microsoft 365 organization. Continue through nextLink if present. |
| `retentionLabels.update` | `microsoftpurview.api.retentionLabels.update` | `destructive` | Change a Microsoft 365 retention label. Reduced retention duration or deletion actions can affect existing labeled items. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftpurview

## License

Apache-2.0
