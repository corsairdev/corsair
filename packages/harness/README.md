# @corsair-dev/harness

Manage organizations, projects, services, environments, environment groups and saved filters. Browse pipeline metadata, input sets, execution history and CI test results.

## Install

```bash
pnpm add @corsair-dev/harness
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `environmentGroups.create` | `harness.api.environmentGroups.create` | `write` | Create an inline project environment group from environment identifiers |
| `environmentGroups.delete` | `harness.api.environmentGroups.delete` | `destructive` | Delete a project environment group without force |
| `environmentGroups.get` | `harness.api.environmentGroups.get` | `read` | Read environment group membership |
| `environmentGroups.list` | `harness.api.environmentGroups.list` | `read` | List environment groups and their environment identifiers |
| `environmentGroups.update` | `harness.api.environmentGroups.update` | `write` | Replace an inline project environment group and its full membership |
| `environments.create` | `harness.api.environments.create` | `write` | Create a project environment with inline metadata |
| `environments.delete` | `harness.api.environments.delete` | `destructive` | Delete a project environment without force |
| `environments.get` | `harness.api.environments.get` | `read` | Read an environment without its configuration |
| `environments.list` | `harness.api.environments.list` | `read` | Find environment names and classifications |
| `environments.update` | `harness.api.environments.update` | `write` | Replace inline project environment metadata |
| `environments.upsert` | `harness.api.environments.upsert` | `write` | Create or replace inline project environment metadata |
| `executions.get` | `harness.api.executions.get` | `read` | Get timing, stage counts and status of a pipeline execution |
| `executions.list` | `harness.api.executions.list` | `read` | Search execution history by status, time and input set |
| `executions.listIds` | `harness.api.executions.listIds` | `read` | Find build numbers, execution IDs and statuses |
| `executions.outline` | `harness.api.executions.outline` | `read` | Read execution outlines with cursor pagination |
| `executions.retryHistory` | `harness.api.executions.retryHistory` | `read` | Read past attempts and build numbers |
| `executions.retryInfo` | `harness.api.executions.retryInfo` | `read` | Check retry eligibility without retrying |
| `filters.create` | `harness.api.filters.create` | `write` | Save a pipeline or execution filter with explicit visibility |
| `filters.delete` | `harness.api.filters.delete` | `destructive` | Delete a saved pipeline or execution filter |
| `filters.get` | `harness.api.filters.get` | `read` | Inspect selected statuses and identifiers in a saved filter |
| `filters.list` | `harness.api.filters.list` | `read` | List saved pipeline or execution selectors |
| `filters.update` | `harness.api.filters.update` | `write` | Replace the selectors and visibility of a saved filter |
| `inputSets.get` | `harness.api.inputSets.get` | `read` | Read input set metadata without runtime values |
| `inputSets.getOverlay` | `harness.api.inputSets.getOverlay` | `read` | List input set references for an overlay |
| `inputSets.list` | `harness.api.inputSets.list` | `read` | Page through input sets for a pipeline |
| `inputSets.listByPipelines` | `harness.api.inputSets.listByPipelines` | `read` | Find regular input sets for multiple pipelines |
| `organizations.create` | `harness.api.organizations.create` | `write` | Create an organization in the connected account |
| `organizations.delete` | `harness.api.organizations.delete` | `destructive` | Delete an organization from the connected account |
| `organizations.get` | `harness.api.organizations.get` | `read` | Read an organization and its Harness management status |
| `organizations.list` | `harness.api.organizations.list` | `read` | List organizations by identifier or search term |
| `organizations.update` | `harness.api.organizations.update` | `write` | Replace organization metadata |
| `pipelines.getDefinition` | `harness.api.pipelines.getDefinition` | `read` | Read definition modules, storage and execution mode |
| `pipelines.getSummary` | `harness.api.pipelines.getSummary` | `read` | Read a pipeline summary and stage names |
| `pipelines.list` | `harness.api.pipelines.list` | `read` | Find pipeline summaries in a project |
| `projects.byOrganization` | `harness.api.projects.byOrganization` | `read` | List projects across selected organizations |
| `projects.create` | `harness.api.projects.create` | `write` | Create a project in an organization |
| `projects.delete` | `harness.api.projects.delete` | `destructive` | Delete a project from an organization |
| `projects.get` | `harness.api.projects.get` | `read` | Read project metadata |
| `projects.list` | `harness.api.projects.list` | `read` | List accessible projects by organization or search term |
| `projects.update` | `harness.api.projects.update` | `write` | Replace project metadata and module selection |
| `services.create` | `harness.api.services.create` | `write` | Create a project service with inline metadata |
| `services.delete` | `harness.api.services.delete` | `destructive` | Delete a project service without force |
| `services.get` | `harness.api.services.get` | `read` | Read service identity and modification dates |
| `services.list` | `harness.api.services.list` | `read` | List services at account, organization or project scope |
| `services.update` | `harness.api.services.update` | `write` | Replace inline project service metadata |
| `services.upsert` | `harness.api.services.upsert` | `write` | Create or replace inline project service metadata |
| `tests.listCases` | `harness.api.tests.listCases` | `read` | Read test status, duration, flakiness and quarantine flags |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/harness

## License

Apache-2.0
