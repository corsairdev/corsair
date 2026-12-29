# @corsair-dev/metaview

Query recruiting conversations and reports through the Metaview MCP API.

## Install

```bash
pnpm add @corsair-dev/metaview
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applicationReviews.list` | `metaview.api.applicationReviews.list` | `read` | List Metaview application reviews matching a role. |
| `conversations.chart` | `metaview.api.conversations.chart` | `read` | Retrieve time-series interview metrics from Metaview. |
| `conversations.group` | `metaview.api.conversations.group` | `read` | Group interview conversations and return aggregate metrics. |
| `conversations.search` | `metaview.api.conversations.search` | `destructive` | Find interview conversations and request selected summaries, transcripts or fields. Custom fields can trigger batch evaluation. |
| `fields.list` | `metaview.api.fields.list` | `read` | Find interview fields and aggregation metrics available in Metaview. |
| `fields.listValues` | `metaview.api.fields.listValues` | `read` | Find values available for a Metaview interview field. |
| `noteTemplates.listGroups` | `metaview.api.noteTemplates.listGroups` | `read` | List Metaview note template groups. |
| `reports.create` | `metaview.api.reports.create` | `write` | Create a shared Metaview report with selected interview fields. |
| `sourcing.getMessages` | `metaview.api.sourcing.getMessages` | `read` | Get the messages and results for a sourcing or research thread. |
| `sourcing.getSearch` | `metaview.api.sourcing.getSearch` | `read` | Get the current details and progress of a sourcing search. |
| `sourcing.listSearches` | `metaview.api.sourcing.listSearches` | `read` | List sourcing and market research threads. |
| `workspace.getContext` | `metaview.api.workspace.getContext` | `read` | Get the connected user’s Metaview workspace and data access. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/metaview

## License

Apache-2.0
