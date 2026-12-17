# @corsair-dev/sentinelone

Review managed agents, threats, cloud alerts, assets, mobile incidents, installed software, CVEs and reports. Disconnect or reconnect selected agents.

## Install

```bash
pnpm add @corsair-dev/sentinelone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.list` | `sentinelone.api.accounts.list` | `read` | Get Accounts |
| `activities.list` | `sentinelone.api.activities.list` | `read` | Get Activities |
| `agents.connect` | `sentinelone.api.agents.connect` | `destructive` | Reconnect selected agents to the network |
| `agents.count` | `sentinelone.api.agents.count` | `read` | Count matching agents |
| `agents.disconnect` | `sentinelone.api.agents.disconnect` | `destructive` | Disconnect selected agents from the network |
| `agents.list` | `sentinelone.api.agents.list` | `read` | Get Agents |
| `alerts.list` | `sentinelone.api.alerts.list` | `read` | Get alerts |
| `applications.cves` | `sentinelone.api.applications.cves` | `read` | [DEPRECATED] Get CVEs |
| `applications.inventory` | `sentinelone.api.applications.inventory` | `read` | Get Application Inventory |
| `applications.list` | `sentinelone.api.applications.list` | `read` | [DEPRECATED] Get Applications |
| `applications.risks` | `sentinelone.api.applications.risks` | `read` | Get CVE data |
| `assets.list` | `sentinelone.api.assets.list` | `read` | Assets |
| `devices.events` | `sentinelone.api.devices.events` | `read` | Get Device Control Events |
| `groups.list` | `sentinelone.api.groups.list` | `read` | Get Groups |
| `indicators.list` | `sentinelone.api.indicators.list` | `read` | Get IOCs |
| `mobile.devices` | `sentinelone.api.mobile.devices` | `read` | Devices - Get list of devices for specific scope |
| `mobile.incidents` | `sentinelone.api.mobile.incidents` | `read` | Incidents - Get list of incidents |
| `reports.list` | `sentinelone.api.reports.list` | `read` | Get Default Reports |
| `sites.list` | `sentinelone.api.sites.list` | `read` | Get Sites |
| `threats.list` | `sentinelone.api.threats.list` | `read` | Get Threats |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sentinelone

## License

Apache-2.0
