# @corsair-dev/censusbureau

Discover and query US Census Bureau datasets, variables, groups, and geographies.

## Install

```bash
pnpm add @corsair-dev/censusbureau
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `datasets.get` | `censusbureau.api.datasets.get` | `read` | Get catalog metadata for a Census dataset. |
| `datasets.list` | `censusbureau.api.datasets.list` | `read` | Discover datasets available from the Census Data API. |
| `datasets.query` | `censusbureau.api.datasets.query` | `read` | Query aggregate, time series, or microdata variables. |
| `examples.list` | `censusbureau.api.examples.list` | `read` | List the published query examples for a dataset. |
| `geographies.list` | `censusbureau.api.geographies.list` | `read` | List geography levels and their parent levels. |
| `groups.get` | `censusbureau.api.groups.get` | `read` | Get variables in a Census group. |
| `groups.list` | `censusbureau.api.groups.list` | `read` | List Census dataset variable groups. |
| `tags.list` | `censusbureau.api.tags.list` | `read` | List tags applied to a Census dataset. |
| `variables.get` | `censusbureau.api.variables.get` | `read` | Get metadata for one Census variable. |
| `variables.list` | `censusbureau.api.variables.list` | `read` | List variables defined by a Census dataset. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/censusbureau

## License

Apache-2.0
