# @corsair-dev/crowdstrike

Review Falcon hosts, host groups, alerts and Spotlight vulnerabilities. Contain hosts or lift containment.

## Install

```bash
pnpm add @corsair-dev/crowdstrike
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.get` | `crowdstrike.api.alerts.get` | `read` | Read alerts by ID |
| `alerts.list` | `crowdstrike.api.alerts.list` | `read` | List alerts by ID |
| `groups.get` | `crowdstrike.api.groups.get` | `read` | Read groups by ID |
| `groups.list` | `crowdstrike.api.groups.list` | `read` | List groups by ID |
| `groups.members` | `crowdstrike.api.groups.members` | `read` | List groups members by ID |
| `groups.search` | `crowdstrike.api.groups.search` | `read` | List groups with details |
| `hosts.contain` | `crowdstrike.api.hosts.contain` | `destructive` | Contain hosts |
| `hosts.get` | `crowdstrike.api.hosts.get` | `read` | Read hosts by ID |
| `hosts.liftContainment` | `crowdstrike.api.hosts.liftContainment` | `destructive` | Restore network access to contained hosts |
| `hosts.list` | `crowdstrike.api.hosts.list` | `read` | List hosts by ID |
| `hosts.search` | `crowdstrike.api.hosts.search` | `read` | List hosts with details |
| `vulnerabilities.get` | `crowdstrike.api.vulnerabilities.get` | `read` | Read vulnerabilities by ID |
| `vulnerabilities.list` | `crowdstrike.api.vulnerabilities.list` | `read` | List vulnerabilities by ID |
| `vulnerabilities.search` | `crowdstrike.api.vulnerabilities.search` | `read` | List vulnerabilities with details |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crowdstrike

## License

Apache-2.0
