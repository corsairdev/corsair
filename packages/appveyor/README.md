# @corsair-dev/appveyor

Inspect AppVeyor CI projects, builds and deployments, and manage build lifecycle.

## Install

```bash
pnpm add @corsair-dev/appveyor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `builds.cancel` | `appveyor.api.builds.cancel` | `destructive` | Cancel a queued or running build by project and build version. |
| `builds.delete` | `appveyor.api.builds.delete` | `destructive` | Delete one build by numeric ID and remove its record from build history. |
| `builds.getByVersion` | `appveyor.api.builds.getByVersion` | `read` | Read one build and its project by the build version. |
| `builds.latestForBranch` | `appveyor.api.builds.latestForBranch` | `read` | Read the most recent build for one project branch. |
| `builds.list` | `appveyor.api.builds.list` | `read` | List recent project builds. Provide startBuildId to continue before the last build in the previous page. |
| `builds.rerun` | `appveyor.api.builds.rerun` | `destructive` | Re-run an existing build. Set reRunIncomplete to true to retry only failed and cancelled jobs. |
| `builds.start` | `appveyor.api.builds.start` | `destructive` | Queue a build of the latest commit of an existing project branch. The project uses its configured build and deployment steps. |
| `deployments.cancel` | `appveyor.api.deployments.cancel` | `destructive` | Cancel an in-progress deployment by its deployment ID. |
| `deployments.get` | `appveyor.api.deployments.get` | `read` | Read one deployment and its project by deployment ID. |
| `deployments.listForEnvironment` | `appveyor.api.deployments.listForEnvironment` | `read` | Read deployments for one environment together with metadata for their projects. |
| `deployments.listForProject` | `appveyor.api.deployments.listForProject` | `read` | List recent deployments for a project. Pass the last deployment ID to read earlier entries. |
| `environments.list` | `appveyor.api.environments.list` | `read` | List deployment environments with their names, providers and timestamps. |
| `projects.clearBuildCache` | `appveyor.api.projects.clearBuildCache` | `destructive` | Delete cached build dependencies for one project. Future jobs must fetch or rebuild them. |
| `projects.get` | `appveyor.api.projects.get` | `read` | Read one CI project and its most recent build. |
| `projects.list` | `appveyor.api.projects.list` | `read` | List CI projects in the account with their repository and build metadata. |
| `projects.setNextBuildNumber` | `appveyor.api.projects.setNextBuildNumber` | `destructive` | Set the number AppVeyor will assign to the next build of an existing project. |
| `roles.list` | `appveyor.api.roles.list` | `read` | Read account role names and their system-role flags. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/appveyor

## License

Apache-2.0
