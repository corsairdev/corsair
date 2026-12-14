# @corsair-dev/sophoscentral

Read Sophos Central endpoint inventory, alert metadata, and endpoint groups. Request scans and update checks.

## Install

```bash
pnpm add @corsair-dev/sophoscentral
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.get` | `sophoscentral.api.alerts.get` | `read` | Read an alert by ID with its severity, category and raised time. |
| `alerts.list` | `sophoscentral.api.alerts.list` | `read` | List alert metadata for a tenant. Use the next key to read a later page of the filtered results. |
| `endpointGroups.create` | `sophoscentral.api.endpointGroups.create` | `write` | Create an empty computer or server group. Endpoints keep their current group assignments. |
| `endpointGroups.get` | `sophoscentral.api.endpointGroups.get` | `read` | Get the metadata and current endpoint count for a group. |
| `endpointGroups.list` | `sophoscentral.api.endpointGroups.list` | `read` | List endpoint groups with numbered pagination and optional group-type filtering. |
| `endpointGroups.listByType` | `sophoscentral.api.endpointGroups.listByType` | `read` | List numbered pages of endpoint groups of the requested computer or server type. |
| `endpointGroups.listEndpoints` | `sophoscentral.api.endpointGroups.listEndpoints` | `read` | List endpoints in the selected group. Send the returned next key to read another page. |
| `endpointGroups.update` | `sophoscentral.api.endpointGroups.update` | `write` | Change the display name, description or both for an existing endpoint group. |
| `endpoints.get` | `sophoscentral.api.endpoints.get` | `read` | Get operating system, group membership and health metadata for one managed endpoint. |
| `endpoints.getAdaptiveProtection` | `sophoscentral.api.endpoints.getAdaptiveProtection` | `read` | Read the actual and desired states of Adaptive Attack Protection for one endpoint. |
| `endpoints.list` | `sophoscentral.api.endpoints.list` | `read` | List managed endpoint inventory and health. Use pages.nextKey as pageFromKey for the next page. |
| `endpoints.requestUpdateCheck` | `sophoscentral.api.endpoints.requestUpdateCheck` | `write` | Ask an endpoint to check for current protection data and agent updates. |
| `endpoints.scan` | `sophoscentral.api.endpoints.scan` | `write` | Request an endpoint protection scan and return the request status. |
| `peripherals.get` | `sophoscentral.api.peripherals.get` | `read` | Read the model, type and last recorded action for a detected peripheral. |
| `peripherals.list` | `sophoscentral.api.peripherals.list` | `read` | List detected peripherals by numbered page. Returns model, type and observation timestamps. |
| `roles.get` | `sophoscentral.api.roles.get` | `read` | Read a role and its assigned permission-set names by role ID. |
| `roles.list` | `sophoscentral.api.roles.list` | `read` | List Sophos Central roles and their permission-set names. |
| `settings.getEventJournal` | `sophoscentral.api.settings.getEventJournal` | `read` | Read the event journal disk limits and whether recommended settings apply to an endpoint type. |
| `settings.getTamperProtection` | `sophoscentral.api.settings.getTamperProtection` | `read` | Read whether the tenant has enabled global tamper protection. |
| `userGroups.get` | `sophoscentral.api.userGroups.get` | `read` | Get the display metadata for a directory group by its ID. |
| `userGroups.list` | `sophoscentral.api.userGroups.list` | `read` | List directory group metadata with numbered pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sophoscentral

## License

Apache-2.0
