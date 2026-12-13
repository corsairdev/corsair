# @corsair-dev/unkey

List Unkey projects, apps, environments, deployments and domains, and create or rename projects.

## Install

```bash
pnpm add @corsair-dev/unkey
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.get` | `unkey.api.apps.get` | `read` | Get one app |
| `apps.list` | `unkey.api.apps.list` | `read` | List apps |
| `deployments.get` | `unkey.api.deployments.get` | `read` | Get one deployment |
| `deployments.list` | `unkey.api.deployments.list` | `read` | List deployments |
| `domains.get` | `unkey.api.domains.get` | `read` | Get one domain |
| `domains.list` | `unkey.api.domains.list` | `read` | List domains |
| `environments.get` | `unkey.api.environments.get` | `read` | Get one environment |
| `environments.list` | `unkey.api.environments.list` | `read` | List environments |
| `projects.create` | `unkey.api.projects.create` | `write` | Create a project |
| `projects.get` | `unkey.api.projects.get` | `read` | Get one project |
| `projects.list` | `unkey.api.projects.list` | `read` | List projects |
| `projects.update` | `unkey.api.projects.update` | `write` | Rename a project |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Sign up at [Unkey](https://www.unkey.com/) and create a root key with only the Compute permissions you need. There are no inbound events to configure. The [current API](https://api.unkey.com/openapi.json) and [documentation index](https://www.unkey.com/docs/llms.txt) specify no authenticated outbound callback for projects, apps, environments, deployments or domains. Use the Compute read endpoints to check for changes.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/unkey

## License

Apache-2.0
