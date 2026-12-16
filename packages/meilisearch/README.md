# @corsair-dev/meilisearch

Audit Meilisearch Cloud projects, inspect resource plans and compare daily usage with itemized costs.

## Install

```bash
pnpm add @corsair-dev/meilisearch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addons.get` | `meilisearch.api.addons.get` | `read` | Check whether a project add-on is enabled. |
| `addons.list` | `meilisearch.api.addons.list` | `read` | List addons by offset and limit. |
| `organizations.get` | `meilisearch.api.organizations.get` | `read` | Get one organization by numeric ID. |
| `organizations.list` | `meilisearch.api.organizations.list` | `read` | List organizations by offset and limit. |
| `projects.cost` | `meilisearch.api.projects.cost` | `read` | Review project cost over a date range. |
| `projects.get` | `meilisearch.api.projects.get` | `read` | Get one project by numeric ID. |
| `projects.list` | `meilisearch.api.projects.list` | `read` | List projects by offset and limit. |
| `projects.ruleQuota` | `meilisearch.api.projects.ruleQuota` | `read` | Check active rules against the project limit. |
| `projects.usage` | `meilisearch.api.projects.usage` | `read` | Review project usage over a date range. |
| `regions.list` | `meilisearch.api.regions.list` | `read` | List regions by offset and limit. |
| `resources.list` | `meilisearch.api.resources.list` | `read` | List resources by offset and limit. |
| `teams.get` | `meilisearch.api.teams.get` | `read` | Get one team by numeric ID. |
| `teams.list` | `meilisearch.api.teams.list` | `read` | List teams by offset and limit. |
| `versions.list` | `meilisearch.api.versions.list` | `read` | List versions by offset and limit. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/meilisearch

## License

Apache-2.0
