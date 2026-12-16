# @corsair-dev/miru

Manage Miru Robotics devices, configuration schemas, releases and deployments.

## Install

```bash
pnpm add @corsair-dev/miru
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calibrations.get` | `miru.api.calibrations.get` | `read` | Get calibration. |
| `calibrations.list` | `miru.api.calibrations.list` | `read` | List calibrations. |
| `configInstances.create` | `miru.api.configInstances.create` | `write` | Create config instance. |
| `configInstances.get` | `miru.api.configInstances.get` | `read` | Get config instance. |
| `configInstances.list` | `miru.api.configInstances.list` | `read` | List config instances. |
| `configSchemas.create` | `miru.api.configSchemas.create` | `write` | Create config schema. |
| `configSchemas.get` | `miru.api.configSchemas.get` | `read` | Get config schema. |
| `configSchemas.list` | `miru.api.configSchemas.list` | `read` | List config schemas. |
| `configTypes.create` | `miru.api.configTypes.create` | `write` | Create config type. |
| `configTypes.get` | `miru.api.configTypes.get` | `read` | Get config type. |
| `configTypes.list` | `miru.api.configTypes.list` | `read` | List config types. |
| `configTypes.update` | `miru.api.configTypes.update` | `write` | Update config type. |
| `deployments.archive` | `miru.api.deployments.archive` | `destructive` | Archive deployment. |
| `deployments.create` | `miru.api.deployments.create` | `destructive` | Stage or deploy a configuration. Pass parent_id to enforce the expected target. |
| `deployments.deploy` | `miru.api.deployments.deploy` | `destructive` | Queue a staged deployment for delivery to the device. |
| `deployments.get` | `miru.api.deployments.get` | `read` | Get deployment. |
| `deployments.list` | `miru.api.deployments.list` | `read` | List deployments. |
| `deployments.listDrifts` | `miru.api.deployments.listDrifts` | `read` | List deployment drifts. Miru returns list metadata but this route does not accept offset or limit. |
| `devices.archive` | `miru.api.devices.archive` | `destructive` | Archive device. |
| `devices.create` | `miru.api.devices.create` | `write` | Create device. |
| `devices.delete` | `miru.api.devices.delete` | `destructive` | Delete device. |
| `devices.get` | `miru.api.devices.get` | `read` | Get device. |
| `devices.list` | `miru.api.devices.list` | `read` | List devices. |
| `devices.ping` | `miru.api.devices.ping` | `write` | Ask a device to respond within a timeout of up to ten seconds. |
| `devices.update` | `miru.api.devices.update` | `write` | Update device. |
| `fileRules.get` | `miru.api.fileRules.get` | `read` | Get file rule. |
| `fileRules.list` | `miru.api.fileRules.list` | `read` | List file rules. |
| `gitCommits.create` | `miru.api.gitCommits.create` | `write` | Create git commit. |
| `gitCommits.get` | `miru.api.gitCommits.get` | `read` | Get git commit. |
| `gitCommits.list` | `miru.api.gitCommits.list` | `read` | List git commits. |
| `groups.create` | `miru.api.groups.create` | `write` | Create group. |
| `groups.get` | `miru.api.groups.get` | `read` | Get group. |
| `groups.list` | `miru.api.groups.list` | `read` | List groups. |
| `groups.move` | `miru.api.groups.move` | `write` | Move group. |
| `groups.update` | `miru.api.groups.update` | `write` | Update group. |
| `principal.getSelf` | `miru.api.principal.getSelf` | `read` | Read the authenticated principal. |
| `releases.archive` | `miru.api.releases.archive` | `destructive` | Archive release. |
| `releases.create` | `miru.api.releases.create` | `write` | Create release. |
| `releases.delete` | `miru.api.releases.delete` | `destructive` | Delete release. |
| `releases.get` | `miru.api.releases.get` | `read` | Get release. |
| `releases.list` | `miru.api.releases.list` | `read` | List releases. |
| `releases.unarchive` | `miru.api.releases.unarchive` | `write` | Unarchive release. |
| `uploadCollections.get` | `miru.api.uploadCollections.get` | `read` | Get upload collection. |
| `uploadCollections.list` | `miru.api.uploadCollections.list` | `read` | List upload collections. |
| `uploads.get` | `miru.api.uploads.get` | `read` | Get upload. |
| `uploads.list` | `miru.api.uploads.list` | `read` | List uploads. |
| `users.get` | `miru.api.users.get` | `read` | Get user. |
| `users.list` | `miru.api.users.list` | `read` | List users. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/miru

## License

Apache-2.0
