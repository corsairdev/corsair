# @corsair-dev/climatiq

Find emission factors, check available units and data releases, and calculate single activity emissions with Climatiq.

## Install

```bash
pnpm add @corsair-dev/climatiq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `emissions.estimate` | `climatiq.api.emissions.estimate` | `read` | Calculate one estimate for weight, distance, freight, money, count, volume, area or energy. |
| `factors.search` | `climatiq.api.factors.search` | `read` | Search a data release for emission factors. Advance page through last_page. |
| `units.list` | `climatiq.api.units.list` | `read` | List the parameter names and units accepted by each unit type. |
| `versions.get` | `climatiq.api.versions.get` | `read` | Read the latest data release identifier. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/climatiq

## License

Apache-2.0
