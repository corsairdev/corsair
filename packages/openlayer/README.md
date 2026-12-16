# @corsair-dev/openlayer

Review Openlayer project versions, production pipelines and failing tests.

## Install

```bash
pnpm add @corsair-dev/openlayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `pipelines.get` | `openlayer.api.pipelines.get` | `read` | Check one pipeline and its test counts. |
| `pipelines.list` | `openlayer.api.pipelines.list` | `read` | List monitoring pipelines by page. |
| `pipelines.results` | `openlayer.api.pipelines.results` | `read` | Inspect production test results by page. |
| `projects.list` | `openlayer.api.projects.list` | `read` | Browse projects by name or task by page. |
| `tests.list` | `openlayer.api.tests.list` | `read` | Filter tests for a project by page. |
| `tests.results` | `openlayer.api.tests.results` | `read` | Review the history of a test by page. |
| `versions.get` | `openlayer.api.versions.get` | `read` | Check one version and its test counts. |
| `versions.list` | `openlayer.api.versions.list` | `read` | List project commits by page. |
| `versions.results` | `openlayer.api.versions.results` | `read` | Inspect commit test results by page. |
| `workspaces.get` | `openlayer.api.workspaces.get` | `read` | Read workspace status and project count. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openlayer

## License

Apache-2.0
