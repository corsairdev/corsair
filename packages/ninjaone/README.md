# @corsair-dev/ninjaone

Inspect NinjaOne organizations, endpoints, software, patch status and activity. Maintain device and organization display metadata.

## Install

```bash
pnpm add @corsair-dev/ninjaone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `ninjaone.api.activities.list` | `read` | List activity metadata, ordered newest first, with time and activity ID filters. |
| `activities.listForDevice` | `ninjaone.api.activities.listForDevice` | `read` | List activity metadata for one device with time or activity ID filters. |
| `alerts.list` | `ninjaone.api.alerts.list` | `read` | List active alert metadata for the current NinjaOne account. |
| `alerts.listForDevice` | `ninjaone.api.alerts.listForDevice` | `read` | List active alert classifications and times for a specified device. |
| `devices.get` | `ninjaone.api.devices.get` | `read` | Read the inventory and policy identifiers of one device. |
| `devices.list` | `ninjaone.api.devices.list` | `read` | List managed device metadata, with after and pageSize for cursor pagination. |
| `devices.listForOrganization` | `ninjaone.api.devices.listForOrganization` | `read` | List device inventory for one organization, with optional page size and cursor. |
| `devices.rename` | `ninjaone.api.devices.rename` | `write` | Change a managed device display name through the inventory record. |
| `inventory.listDisks` | `ninjaone.api.inventory.listDisks` | `read` | Read physical disk models, capacity and health for one device. |
| `inventory.listProcessors` | `ninjaone.api.inventory.listProcessors` | `read` | Read model, architecture, clock speed and core counts for one device. |
| `inventory.listSoftware` | `ninjaone.api.inventory.listSoftware` | `read` | List installed software versions, publishers and installation dates for one device. |
| `inventory.listVolumes` | `ninjaone.api.inventory.listVolumes` | `read` | Read volume labels, capacity, filesystem and encryption status. |
| `locations.create` | `ninjaone.api.locations.create` | `write` | Add a named location to one organization. |
| `locations.list` | `ninjaone.api.locations.list` | `read` | List location names and organization IDs across this account. |
| `locations.listForOrganization` | `ninjaone.api.locations.listForOrganization` | `read` | List location display metadata within one organization. |
| `organizations.get` | `ninjaone.api.organizations.get` | `read` | Read an organization record with location and policy identifiers. |
| `organizations.list` | `ninjaone.api.organizations.list` | `read` | List managed organizations. Use the last ID as after for the next batch. |
| `organizations.update` | `ninjaone.api.organizations.update` | `write` | Update an organization name and optional description. |
| `patches.listOperatingSystem` | `ninjaone.api.patches.listOperatingSystem` | `read` | List operating-system patch severity, status and version details for one device. |
| `patches.listSoftware` | `ninjaone.api.patches.listSoftware` | `read` | List software patch status and release metadata for one device. |
| `policies.list` | `ninjaone.api.policies.list` | `read` | List the names and policy IDs associated with each device class. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ninjaone

## License

Apache-2.0
