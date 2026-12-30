# @corsair-dev/dattormm

Inspect Datto RMM account, site, device, audit, patch and alert inventory. Record a device warranty date.

## Install

```bash
pnpm add @corsair-dev/dattormm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `dattormm.api.account.get` | `read` | Read account details and totals for managed, online, and offline devices. |
| `alerts.get` | `dattormm.api.alerts.get` | `read` | Read a single alert classification and source metadata. |
| `alerts.listOpenForAccount` | `dattormm.api.alerts.listOpenForAccount` | `read` | List open alerts for the account, with source identifiers and timestamps. |
| `alerts.listOpenForDevice` | `dattormm.api.alerts.listOpenForDevice` | `read` | List open alerts for the device, with source identifiers and timestamps. |
| `alerts.listOpenForSite` | `dattormm.api.alerts.listOpenForSite` | `read` | List open alerts for the site, with source identifiers and timestamps. |
| `alerts.listResolvedForAccount` | `dattormm.api.alerts.listResolvedForAccount` | `read` | List resolved alerts for the account, with source identifiers and timestamps. |
| `alerts.listResolvedForDevice` | `dattormm.api.alerts.listResolvedForDevice` | `read` | List resolved alerts for the device, with source identifiers and timestamps. |
| `alerts.listResolvedForSite` | `dattormm.api.alerts.listResolvedForSite` | `read` | List resolved alerts for the site, with source identifiers and timestamps. |
| `audits.getHardware` | `dattormm.api.audits.getHardware` | `read` | Read hardware, storage and operating system audit summaries for a device. |
| `audits.getPrinter` | `dattormm.api.audits.getPrinter` | `read` | Read printer hardware, counters and supply levels from its audit. |
| `audits.listSoftware` | `dattormm.api.audits.listSoftware` | `read` | List software titles and versions from a device audit. |
| `devices.get` | `dattormm.api.devices.get` | `read` | Read a device record with OS, connection and patch health. |
| `devices.list` | `dattormm.api.devices.list` | `read` | List managed devices across the account, with numbered pagination. |
| `devices.listForSite` | `dattormm.api.devices.listForSite` | `read` | List managed device metadata for a site with numbered pagination. |
| `devices.setWarranty` | `dattormm.api.devices.setWarranty` | `destructive` | Set a device warranty date in yyyy-mm-dd format or clear the date with null. Clearing removes the previous value. |
| `patches.listForDevice` | `dattormm.api.patches.listForDevice` | `read` | List patch IDs and installation states for one device. |
| `patches.listForSite` | `dattormm.api.patches.listForSite` | `read` | List patch statuses and affected device counts for a site. |
| `sites.get` | `dattormm.api.sites.get` | `read` | Read site metadata and aggregate device counts by site UUID. |
| `sites.list` | `dattormm.api.sites.list` | `read` | List site metadata and device totals using page and max. |
| `system.getPagination` | `dattormm.api.system.getPagination` | `read` | Read the platform maximum page size for paginated APIs. |
| `system.getRequestRate` | `dattormm.api.system.getRequestRate` | `read` | Read current request usage, limits and window information. |
| `system.getStatus` | `dattormm.api.system.getStatus` | `read` | Read the Datto platform version and status. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dattormm

## License

Apache-2.0
