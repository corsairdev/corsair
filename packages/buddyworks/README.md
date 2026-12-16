# @corsair-dev/buddyworks

Inspect Buddy workspaces, Git repositories, pipelines and runs, and manage projects and pipelines.

## Install

```bash
pnpm add @corsair-dev/buddyworks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actionRuns.get` | `buddyworks.api.actionRuns.get` | `read` | Read the state of a single action executed during a pipeline run. |
| `actions.get` | `buddyworks.api.actions.get` | `read` | Read a single configured action by numeric ID in a pipeline. |
| `actions.list` | `buddyworks.api.actions.list` | `read` | List the actions configured on a pipeline, optionally filtered by trigger time. |
| `branches.get` | `buddyworks.api.branches.get` | `read` | Read one Git branch of the project repository by name. |
| `branches.list` | `buddyworks.api.branches.list` | `read` | List the Git branches of the project repository. |
| `commits.compare` | `buddyworks.api.commits.compare` | `read` | Compare two repository revisions and return the commits between the base and head. |
| `commits.get` | `buddyworks.api.commits.get` | `read` | Read a single repository revision and its commit metadata. |
| `commits.list` | `buddyworks.api.commits.list` | `read` | List revisions in a project repository with their commit metadata. |
| `pipelines.create` | `buddyworks.api.pipelines.create` | `destructive` | Create a pipeline with its event triggers and configured Git refs. Triggers can start runs automatically. |
| `pipelines.delete` | `buddyworks.api.pipelines.delete` | `destructive` | Delete one pipeline from its project by numeric ID. |
| `pipelines.get` | `buddyworks.api.pipelines.get` | `read` | Read a single pipeline by numeric ID in a project. |
| `pipelines.list` | `buddyworks.api.pipelines.list` | `read` | List the pipelines in a project, with their configured Git references and trigger settings. |
| `pipelines.update` | `buddyworks.api.pipelines.update` | `destructive` | Update a pipeline’s trigger, execution or runtime settings. Configured events can start runs automatically. |
| `projects.create` | `buddyworks.api.projects.create` | `destructive` | Create a project in a workspace and configure its repository and connection settings. |
| `projects.delete` | `buddyworks.api.projects.delete` | `destructive` | Permanently remove a project and its configuration from the workspace. |
| `projects.get` | `buddyworks.api.projects.get` | `read` | Read one project by its workspace and human-readable project name. |
| `projects.list` | `buddyworks.api.projects.list` | `read` | List projects in a workspace. Use page and per_page to request subsequent pages. |
| `projects.update` | `buddyworks.api.projects.update` | `destructive` | Change a project’s configuration. This can change project visibility or the repository used by its pipelines. |
| `pullRequests.get` | `buddyworks.api.pullRequests.get` | `read` | Read a pull request by its number in the project repository. |
| `pullRequests.list` | `buddyworks.api.pullRequests.list` | `read` | List pull requests in the project repository. |
| `pullRequests.listCommits` | `buddyworks.api.pullRequests.listCommits` | `read` | List commits included in one repository pull request. |
| `pullRequests.listFiles` | `buddyworks.api.pullRequests.listFiles` | `read` | List file changes included in one repository pull request. |
| `runs.get` | `buddyworks.api.runs.get` | `read` | Read the status and revision metadata for one run of a pipeline. |
| `runs.list` | `buddyworks.api.runs.list` | `read` | List runs of one pipeline. Pass the next page number and per_page to continue. |
| `runs.start` | `buddyworks.api.runs.start` | `destructive` | Start a run of an existing pipeline. Its configured actions can deploy or consume build minutes. |
| `runs.update` | `buddyworks.api.runs.update` | `destructive` | Cancel or retry an existing pipeline run. Retrying can deploy or consume build minutes. |
| `tags.get` | `buddyworks.api.tags.get` | `read` | Read a single tag by name in the project repository. |
| `tags.list` | `buddyworks.api.tags.list` | `read` | List the Git tags in the project repository. |
| `webhooks.delete` | `buddyworks.api.webhooks.delete` | `destructive` | Delete a workspace webhook and stop subsequent deliveries for that subscription. |
| `webhooks.get` | `buddyworks.api.webhooks.get` | `read` | Read a single webhook subscription. Callback URLs, signing secrets and delivery logs are withheld. |
| `webhooks.list` | `buddyworks.api.webhooks.list` | `read` | Read the workspace’s webhook subscriptions. Callback URLs and signing secrets are withheld. |
| `workspaces.get` | `buddyworks.api.workspaces.get` | `read` | Read one Buddy workspace by its human-readable domain. |
| `workspaces.list` | `buddyworks.api.workspaces.list` | `read` | List the workspaces available to the bearer token. Workspace restrictions on the token limit the response. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/buddyworks

## License

Apache-2.0
