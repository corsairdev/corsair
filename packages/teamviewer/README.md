# @corsair-dev/teamviewer

Inspect TeamViewer managed devices, groups and software inventory, and maintain group names and custom field definitions.

## Install

```bash
pnpm add @corsair-dev/teamviewer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `teamviewer.api.account.ping` | `read` | Check whether TeamViewer accepts the connected account token. |
| `company.get` | `teamviewer.api.company.get` | `read` | Read the company record associated with the current TeamViewer account. |
| `contactGroups.get` | `teamviewer.api.contactGroups.get` | `read` | Read one group in the legacy Computers & Contacts address book. |
| `contactGroups.list` | `teamviewer.api.contactGroups.list` | `read` | List groups in the legacy Computers & Contacts address book, optionally filtered by name and sharing state. |
| `customFieldDefinitions.create` | `teamviewer.api.customFieldDefinitions.create` | `write` | Create a text field definition for devices in the current company. |
| `customFieldDefinitions.delete` | `teamviewer.api.customFieldDefinitions.delete` | `destructive` | Remove a company device custom field definition and its stored values. |
| `customFieldDefinitions.list` | `teamviewer.api.customFieldDefinitions.list` | `read` | List the company definitions for managed-device custom fields. |
| `customFieldDefinitions.update` | `teamviewer.api.customFieldDefinitions.update` | `write` | Change the label and description of a device custom field definition. |
| `inventory.getHardware` | `teamviewer.api.inventory.getHardware` | `read` | Read the hardware inventory for an enrolled monitoring device. |
| `inventory.getSoftware` | `teamviewer.api.inventory.getSoftware` | `read` | Read the software and security-update inventory for an enrolled monitoring device. |
| `managedDevices.get` | `teamviewer.api.managedDevices.get` | `read` | Read the inventory and online status for one managed device by its management ID. |
| `managedDevices.list` | `teamviewer.api.managedDevices.list` | `read` | List devices directly managed by the connected account. Return nextPaginationToken when another page is available. |
| `managedDevices.listCompany` | `teamviewer.api.managedDevices.listCompany` | `read` | List company-managed devices one page at a time. Use nextPaginationToken to fetch another page. |
| `managedDevices.listGroups` | `teamviewer.api.managedDevices.listGroups` | `read` | List managed groups a device belongs to, with the next page cursor when present. |
| `managedDevices.updateDescription` | `teamviewer.api.managedDevices.updateDescription` | `write` | Change the inventory description on a single managed device. |
| `managedGroups.create` | `teamviewer.api.managedGroups.create` | `destructive` | Create a managed group and add the current account as its administrator. |
| `managedGroups.delete` | `teamviewer.api.managedGroups.delete` | `destructive` | Remove a managed group. Its devices leave the group when they next come online. |
| `managedGroups.get` | `teamviewer.api.managedGroups.get` | `read` | Read the name and ID of one managed group by UUID. |
| `managedGroups.list` | `teamviewer.api.managedGroups.list` | `read` | List managed groups for the current account. Pass nextPaginationToken back as paginationToken for the next page. |
| `managedGroups.listCompany` | `teamviewer.api.managedGroups.listCompany` | `read` | List the managed groups for the current company. Use nextPaginationToken to continue paging. |
| `managedGroups.listDevices` | `teamviewer.api.managedGroups.listDevices` | `read` | List devices in a managed group, continuing with nextPaginationToken when present. |
| `managedGroups.listPendingDevices` | `teamviewer.api.managedGroups.listPendingDevices` | `read` | List devices awaiting a managed group change, with a cursor for additional pages. |
| `managedGroups.rename` | `teamviewer.api.managedGroups.rename` | `write` | Change the managed group alias and return its updated record. |
| `userGroups.get` | `teamviewer.api.userGroups.get` | `read` | Read the name and default license reference for a company user group. |
| `userGroups.list` | `teamviewer.api.userGroups.list` | `read` | List company user groups, with a continuation token for subsequent pages. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teamviewer

## License

Apache-2.0
