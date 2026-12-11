# @corsair-dev/jamf

Inspect Apple device inventory and manage buildings, categories and departments in Jamf Pro.

## Install

```bash
pnpm add @corsair-dev/jamf
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `buildings.create` | `jamf.api.buildings.create` | `write` | Add a building record and return its Jamf Pro record ID. |
| `buildings.delete` | `jamf.api.buildings.delete` | `destructive` | Remove the specified building record from Jamf Pro. |
| `buildings.deleteMany` | `jamf.api.buildings.deleteMany` | `destructive` | Remove only the listed buildings using their Jamf Pro record IDs. |
| `buildings.get` | `jamf.api.buildings.get` | `read` | Read the building record with the supplied Jamf Pro record ID. |
| `buildings.list` | `jamf.api.buildings.list` | `read` | Find buildings with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results. |
| `buildings.update` | `jamf.api.buildings.update` | `write` | Replace the editable fields of the building with the supplied values. |
| `categories.create` | `jamf.api.categories.create` | `write` | Add a category record and return its Jamf Pro record ID. |
| `categories.delete` | `jamf.api.categories.delete` | `destructive` | Remove the specified category record from Jamf Pro. |
| `categories.deleteMany` | `jamf.api.categories.deleteMany` | `destructive` | Remove only the listed categories using their Jamf Pro record IDs. |
| `categories.get` | `jamf.api.categories.get` | `read` | Read the category record with the supplied Jamf Pro record ID. |
| `categories.list` | `jamf.api.categories.list` | `read` | Find categories with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results. |
| `categories.update` | `jamf.api.categories.update` | `write` | Replace the editable fields of the category with the supplied values. |
| `computers.get` | `jamf.api.computers.get` | `read` | Read a computer's inventory record. The General section is used by default. Hardware, Operating System, Security and Group Memberships are also available. |
| `computers.list` | `jamf.api.computers.list` | `read` | List computer inventory by zero-based page. Request General, Hardware, Operating System, Security or Group Memberships. |
| `departments.create` | `jamf.api.departments.create` | `write` | Add a department record and return its Jamf Pro record ID. |
| `departments.delete` | `jamf.api.departments.delete` | `destructive` | Remove the specified department record from Jamf Pro. |
| `departments.deleteMany` | `jamf.api.departments.deleteMany` | `destructive` | Remove only the listed departments using their Jamf Pro record IDs. |
| `departments.get` | `jamf.api.departments.get` | `read` | Read the department record with the supplied Jamf Pro record ID. |
| `departments.list` | `jamf.api.departments.list` | `read` | Find departments with a zero-based page, sort order and optional RSQL filter. The response includes totalCount and results. |
| `departments.update` | `jamf.api.departments.update` | `write` | Replace the editable fields of the department with the supplied values. |
| `inventory.getStatistics` | `jamf.api.inventory.getStatistics` | `read` | Return managed and unmanaged totals for computers and mobile devices. |
| `mobileDevices.get` | `jamf.api.mobileDevices.get` | `read` | Read a mobile-device inventory summary by its Jamf Pro record ID. |
| `mobileDevices.list` | `jamf.api.mobileDevices.list` | `read` | List mobile-device inventory summaries by zero-based page. Responses include totalCount for paging. |
| `sites.list` | `jamf.api.sites.list` | `read` | List the sites defined in the connected Jamf Pro instance. |
| `version.get` | `jamf.api.version.get` | `read` | Read the installed Jamf Pro version from the connected instance. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jamf

## License

Apache-2.0
