# @corsair-dev/seqera

Manage Seqera Platform Cloud workspaces and labels and inspect pipelines, workflow runs, and dataset metadata.

## Install

```bash
pnpm add @corsair-dev/seqera
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.get` | `seqera.api.datasets.get` | `read` | Read metadata for an existing dataset by ID. |
| `datasets.list` | `seqera.api.datasets.list` | `read` | List dataset metadata scoped to the selected workspace using offset pagination. |
| `datasets.listLatestVersions` | `seqera.api.datasets.listLatestVersions` | `read` | List the newest version of each visible dataset using offset pagination. |
| `datasets.listVersions` | `seqera.api.datasets.listVersions` | `read` | List the version history for a single dataset, optionally filtered by media type. |
| `labels.create` | `seqera.api.labels.create` | `destructive` | Create a label. Resource labels can tag cloud resources and affect cost allocation. |
| `labels.delete` | `seqera.api.labels.delete` | `destructive` | Remove a workspace label by numeric ID. |
| `labels.list` | `seqera.api.labels.list` | `read` | List workspace labels by type, search term, and default status. |
| `labels.update` | `seqera.api.labels.update` | `destructive` | Update a label’s name, value, or default status. This can affect resource classification. |
| `organizations.get` | `seqera.api.organizations.get` | `read` | Read organization metadata by numeric ID. |
| `organizations.getQuotas` | `seqera.api.organizations.getQuotas` | `read` | Read configured quota limits and their current utilization. |
| `organizations.list` | `seqera.api.organizations.list` | `read` | List organizations visible to the token holder, optionally filtered by the holder’s role. |
| `pipelines.get` | `seqera.api.pipelines.get` | `read` | Read pipeline metadata by numeric ID and optional workspace. Launch settings that can carry credentials are excluded. |
| `pipelines.list` | `seqera.api.pipelines.list` | `read` | List registered pipelines with filters and offset pagination. Pass workspaceId to inspect an organization workspace. |
| `pipelines.listVersions` | `seqera.api.pipelines.listVersions` | `read` | Read published and unpublished version metadata subject to the caller’s permissions. |
| `runs.cancel` | `seqera.api.runs.cancel` | `destructive` | Request cancellation of an active workflow run. With force enabled, Seqera can mark the run cancelled even if its compute provider could not stop it. |
| `runs.delete` | `seqera.api.runs.delete` | `destructive` | Remove a workflow run record. Force can bypass the normal status checks. |
| `runs.get` | `seqera.api.runs.get` | `read` | Read a workflow run’s status, timing, and execution metadata. Command lines, configuration text, parameters and error payloads are excluded. |
| `runs.getMetrics` | `seqera.api.runs.getMetrics` | `read` | Read compute resource and execution metrics for a workflow run. |
| `runs.getProgress` | `seqera.api.runs.getProgress` | `read` | Read task-state counts and progress from a workflow run. |
| `runs.getStar` | `seqera.api.runs.getStar` | `read` | Check whether the token holder starred the specified workflow run. |
| `runs.list` | `seqera.api.runs.list` | `read` | List workflow runs with offset pagination. Pass workspaceId for an organization workspace. The default scope is the token holder’s personal workspace. |
| `runs.listTasks` | `seqera.api.runs.listTasks` | `read` | List a run’s tasks by process and search filter. Task scripts, configuration, and execution messages are excluded. |
| `runs.star` | `seqera.api.runs.star` | `destructive` | Add the specified workflow run to the token holder’s starred runs. |
| `runs.summarizeTasks` | `seqera.api.runs.summarizeTasks` | `read` | Read task counts grouped by process name for the run, filtered by the supplied search. |
| `runs.unstar` | `seqera.api.runs.unstar` | `destructive` | Remove the specified workflow run from the token holder’s starred runs. |
| `service.getInfo` | `seqera.api.service.getInfo` | `read` | Get the API version and the features offered by Seqera Platform Cloud. |
| `teams.get` | `seqera.api.teams.get` | `read` | Read team metadata by organization and team numeric IDs. |
| `teams.list` | `seqera.api.teams.list` | `read` | List teams in the organization using offset pagination and an optional search. |
| `workspaces.create` | `seqera.api.workspaces.create` | `destructive` | Create a workspace with a slug, display name, and visibility. Shared workspaces can be visible to other members of the organization. |
| `workspaces.delete` | `seqera.api.workspaces.delete` | `destructive` | Delete a workspace from its organization. This can remove workspace resources and access. |
| `workspaces.get` | `seqera.api.workspaces.get` | `read` | Read a workspace by organization and workspace numeric IDs. |
| `workspaces.list` | `seqera.api.workspaces.list` | `read` | List workspaces the token holder can access in an organization. |
| `workspaces.update` | `seqera.api.workspaces.update` | `destructive` | Update workspace metadata or visibility. Changing visibility can affect who can access it. |
| `workspaces.validateName` | `seqera.api.workspaces.validateName` | `read` | Check whether a workspace slug is available in the organization. A successful response has no body. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/seqera

## License

Apache-2.0
