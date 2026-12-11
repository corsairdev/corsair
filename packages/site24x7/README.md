# @corsair-dev/site24x7

Read monitoring status and counts, inspect Site24x7 inventory and manage monitor tags.

## Install

```bash
pnpm add @corsair-dev/site24x7
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `locationProfiles.get` | `site24x7.api.locationProfiles.get` | `read` | Read the primary and secondary monitoring locations assigned to one profile. |
| `locationProfiles.list` | `site24x7.api.locationProfiles.list` | `read` | List the account's configured location profiles and their assigned locations. |
| `locations.list` | `site24x7.api.locations.list` | `read` | List the public monitoring locations available in the current data center. |
| `maintenance.get` | `site24x7.api.maintenance.get` | `read` | Read a maintenance window and its scheduled dates and times. |
| `maintenance.list` | `site24x7.api.maintenance.list` | `read` | List maintenance windows with their scheduling and current status. |
| `monitorGroups.delete` | `site24x7.api.monitorGroups.delete` | `destructive` | Remove the selected monitor group from the Site24x7 account. |
| `monitorGroups.get` | `site24x7.api.monitorGroups.get` | `read` | Read the membership and alert-suppression state of the selected monitor group. |
| `monitorGroups.list` | `site24x7.api.monitorGroups.list` | `read` | List monitor groups and choose whether to include their subgroups. |
| `monitors.delete` | `site24x7.api.monitors.delete` | `destructive` | Delete a monitor and stop collecting its future measurements and alerts. |
| `monitors.get` | `site24x7.api.monitors.get` | `read` | Read a monitor's type, display name and assigned profiles using its Site24x7 ID. |
| `monitors.list` | `site24x7.api.monitors.list` | `read` | List Site24x7 monitors and return their IDs, types and profile references. |
| `monitors.listGroups` | `site24x7.api.monitors.listGroups` | `read` | List the monitor groups that contain the selected monitor. |
| `monitorTypes.list` | `site24x7.api.monitorTypes.list` | `read` | List the monitor-type names and IDs recognized by this Site24x7 data center. |
| `slas.get` | `site24x7.api.slas.get` | `read` | Read one service level agreement configuration by its Site24x7 ID. |
| `slas.list` | `site24x7.api.slas.list` | `read` | List configured service level agreements and their business-hours policy references. |
| `status.getCounts` | `site24x7.api.status.getCounts` | `read` | Count monitors across the account by their current status. |
| `status.getGroupCounts` | `site24x7.api.status.getGroupCounts` | `read` | Count monitors in one monitor group by their current status. |
| `status.list` | `site24x7.api.status.list` | `read` | Read the current monitor statuses. Include APM or suspended monitors and filter the returned summaries by status codes. |
| `status.listTypeCounts` | `site24x7.api.status.listTypeCounts` | `read` | Count monitors by monitor type and current status. |
| `tags.create` | `site24x7.api.tags.create` | `write` | Create a monitor tag with a display name, value, type and color. |
| `tags.delete` | `site24x7.api.tags.delete` | `destructive` | Remove the tag from the account and its associated monitors. |
| `tags.get` | `site24x7.api.tags.get` | `read` | Read the value, type and color of a monitor tag using its tag ID. |
| `tags.list` | `site24x7.api.tags.list` | `read` | List monitor tags with their identifiers, labels, values and colors. |
| `tags.listMonitors` | `site24x7.api.tags.listMonitors` | `read` | List the IDs of monitors associated with the selected tag. |
| `tags.update` | `site24x7.api.tags.update` | `write` | Update a monitor tag with the supplied display name, value, type and color. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/site24x7

## License

Apache-2.0
