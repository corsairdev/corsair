# @corsair-dev/duo

Check Duo account usage and review users, groups, enrolled phones, devices and administrators.

## Install

```bash
pnpm add @corsair-dev/duo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `administrativeUnits.get` | `duo.api.administrativeUnits.get` | `read` | Get a single record from Duo administrative Units |
| `administrativeUnits.list` | `duo.api.administrativeUnits.list` | `read` | List Duo administrative Units |
| `admins.allowedAuthMethods` | `duo.api.admins.allowedAuthMethods` | `read` | Read Duo admins allowed Auth Methods |
| `admins.get` | `duo.api.admins.get` | `read` | Get a single record from Duo admins |
| `admins.list` | `duo.api.admins.list` | `read` | List Duo admins |
| `billing.edition` | `duo.api.billing.edition` | `read` | Read Duo billing edition |
| `billing.telephonyCredits` | `duo.api.billing.telephonyCredits` | `read` | Read Duo billing telephony Credits |
| `billing.userLimit` | `duo.api.billing.userLimit` | `read` | Read Duo billing user Limit |
| `endpoints.get` | `duo.api.endpoints.get` | `read` | Get a single record from Duo endpoints |
| `endpoints.list` | `duo.api.endpoints.list` | `read` | List Duo endpoints |
| `groups.get` | `duo.api.groups.get` | `read` | Get a single record from Duo groups |
| `groups.list` | `duo.api.groups.list` | `read` | List Duo groups |
| `groups.users` | `duo.api.groups.users` | `read` | Read Duo groups users |
| `info.dashboardSummary` | `duo.api.info.dashboardSummary` | `read` | Read Duo info dashboard Summary |
| `info.summary` | `duo.api.info.summary` | `read` | Get info summary in Duo (summary) |
| `info.telephonyCreditsUsed` | `duo.api.info.telephonyCreditsUsed` | `read` | Read Duo info telephony Credits Used |
| `phones.get` | `duo.api.phones.get` | `read` | Get a single record from Duo phones |
| `phones.list` | `duo.api.phones.list` | `read` | List Duo phones |
| `registeredDevices.blocked` | `duo.api.registeredDevices.blocked` | `read` | Read Duo registered Devices blocked |
| `registeredDevices.get` | `duo.api.registeredDevices.get` | `read` | Get a single record from Duo registered Devices |
| `registeredDevices.list` | `duo.api.registeredDevices.list` | `read` | List Duo registered Devices |
| `users.get` | `duo.api.users.get` | `read` | Get a single record from Duo users |
| `users.groups` | `duo.api.users.groups` | `read` | Read Duo users groups |
| `users.list` | `duo.api.users.list` | `read` | List Duo users |
| `users.phones` | `duo.api.users.phones` | `read` | Read Duo users phones |

## Auth

Secret key from the Duo Admin API application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/duo

## License

Apache-2.0
