# @corsair-dev/rapid7

Review InsightIDR investigations and alerts, update case triage, and read InsightVM assets, vulnerabilities, sites, scans and engine status.

## Install

```bash
pnpm add @corsair-dev/rapid7
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.get` | `rapid7.api.assets.get` | `read` | Read InsightVM asset status |
| `assets.list` | `rapid7.api.assets.list` | `read` | List InsightVM assets |
| `engines.get` | `rapid7.api.engines.get` | `read` | Read InsightVM engine status |
| `engines.list` | `rapid7.api.engines.list` | `read` | List InsightVM engines |
| `investigations.alerts` | `rapid7.api.investigations.alerts` | `read` | Read alerts linked to an investigation |
| `investigations.get` | `rapid7.api.investigations.get` | `read` | Get an investigation |
| `investigations.list` | `rapid7.api.investigations.list` | `read` | List investigations by status, priority or date |
| `investigations.productAlerts` | `rapid7.api.investigations.productAlerts` | `read` | Read associated Rapid7 product alert types |
| `investigations.setDisposition` | `rapid7.api.investigations.setDisposition` | `write` | Change investigation disposition |
| `investigations.setPriority` | `rapid7.api.investigations.setPriority` | `write` | Change investigation priority |
| `investigations.setStatus` | `rapid7.api.investigations.setStatus` | `destructive` | Change investigation status |
| `scans.get` | `rapid7.api.scans.get` | `read` | Read InsightVM scan status |
| `scans.list` | `rapid7.api.scans.list` | `read` | List InsightVM scans |
| `sites.list` | `rapid7.api.sites.list` | `read` | List InsightVM sites |
| `vulnerabilities.list` | `rapid7.api.vulnerabilities.list` | `read` | List InsightVM vulnerabilities |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rapid7

## License

Apache-2.0
