# @corsair-dev/googleappsscript

Manage Apps Script projects, deployment versions, and executions through the Apps Script API.

## Install

```bash
pnpm add @corsair-dev/googleappsscript
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.create` | `googleappsscript.api.deployments.create` | `destructive` | Creates a deployment of an Apps Script project. |
| `deployments.delete` | `googleappsscript.api.deployments.delete` | `destructive` | Deletes a deployment of an Apps Script project. |
| `deployments.get` | `googleappsscript.api.deployments.get` | `read` | Gets a deployment of an Apps Script project. |
| `deployments.list` | `googleappsscript.api.deployments.list` | `read` | Lists the deployments of an Apps Script project. |
| `deployments.update` | `googleappsscript.api.deployments.update` | `destructive` | Updates a deployment of an Apps Script project. |
| `processes.list` | `googleappsscript.api.processes.list` | `read` | List information about processes made by or on behalf of a user, such as process type and current status. |
| `processes.listScriptProcesses` | `googleappsscript.api.processes.listScriptProcesses` | `read` | List information about a script's executed processes, such as process type and current status. |
| `projects.create` | `googleappsscript.api.projects.create` | `write` | Creates a new, empty script project with no script files and a base manifest file. |
| `projects.get` | `googleappsscript.api.projects.get` | `read` | Gets a script project's metadata. |
| `projects.getContent` | `googleappsscript.api.projects.getContent` | `read` | Gets the content of the script project, including the code source and metadata for each script file. |
| `projects.getMetrics` | `googleappsscript.api.projects.getMetrics` | `read` | Get metrics data for scripts, such as number of executions and active users. |
| `projects.updateContent` | `googleappsscript.api.projects.updateContent` | `destructive` | Updates the content of the specified script project. This content is stored as the HEAD version, and is used when the script is executed as a trigger, in the script editor, in add-on preview mode, or as a web app or Apps Script API in development mode. This clears all the existing files in the project. |
| `scripts.run` | `googleappsscript.api.scripts.run` | `destructive` | — |
| `versions.create` | `googleappsscript.api.versions.create` | `write` | Creates a new immutable version using the current code, with a unique version number. |
| `versions.get` | `googleappsscript.api.versions.get` | `read` | Gets a version of a script project. |
| `versions.list` | `googleappsscript.api.versions.list` | `read` | List the versions of a script project. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googleappsscript

## License

Apache-2.0
