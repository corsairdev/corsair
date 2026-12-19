# @corsair-dev/harness

Read project, service, environment and pipeline metadata, browse input sets and execution history, and inspect CI test results.

## Install

```bash
pnpm add @corsair-dev/harness
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environments.get` | `harness.api.environments.get` | `read` | Read an environment without its configuration |
| `environments.list` | `harness.api.environments.list` | `read` | Find environment names and classifications |
| `executions.get` | `harness.api.executions.get` | `read` | Get timing, stage counts and status of a pipeline execution |
| `executions.list` | `harness.api.executions.list` | `read` | Search execution history by status, time and input set |
| `executions.listIds` | `harness.api.executions.listIds` | `read` | Find build numbers, execution IDs and statuses |
| `executions.outline` | `harness.api.executions.outline` | `read` | Read execution outlines with cursor pagination |
| `executions.retryHistory` | `harness.api.executions.retryHistory` | `read` | Read past attempts and build numbers |
| `executions.retryInfo` | `harness.api.executions.retryInfo` | `read` | Check retry eligibility without retrying |
| `filters.get` | `harness.api.filters.get` | `read` | Inspect selected statuses and identifiers in a saved filter |
| `filters.list` | `harness.api.filters.list` | `read` | List saved pipeline or execution selectors |
| `inputSets.get` | `harness.api.inputSets.get` | `read` | Read input set metadata without runtime values |
| `inputSets.getOverlay` | `harness.api.inputSets.getOverlay` | `read` | List input set references for an overlay |
| `inputSets.list` | `harness.api.inputSets.list` | `read` | Page through input sets for a pipeline |
| `inputSets.listByPipelines` | `harness.api.inputSets.listByPipelines` | `read` | Find regular input sets for multiple pipelines |
| `pipelines.getDefinition` | `harness.api.pipelines.getDefinition` | `read` | Read definition modules, storage and execution mode |
| `pipelines.getSummary` | `harness.api.pipelines.getSummary` | `read` | Read a pipeline summary and stage names |
| `pipelines.list` | `harness.api.pipelines.list` | `read` | Find pipeline summaries in a project |
| `projects.byOrganization` | `harness.api.projects.byOrganization` | `read` | List projects across selected organizations |
| `projects.get` | `harness.api.projects.get` | `read` | Read project metadata |
| `projects.list` | `harness.api.projects.list` | `read` | List accessible projects by organization or search term |
| `services.get` | `harness.api.services.get` | `read` | Read service identity and modification dates |
| `services.list` | `harness.api.services.list` | `read` | List services at account, organization or project scope |
| `tests.listCases` | `harness.api.tests.listCases` | `read` | Read test status, duration, flakiness and quarantine flags |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/harness

## License

Apache-2.0
