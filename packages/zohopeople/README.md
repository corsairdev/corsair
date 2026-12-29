# @corsair-dev/zohopeople

Zoho People API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohopeople
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attendance.createMany` | `zohopeople.api.attendance.createMany` | `write` | Add Entries in Zoho People. |
| `attendance.delete` | `zohopeople.api.attendance.delete` | `destructive` | Delete Specific Entry in Zoho People. |
| `attendance.deleteMany` | `zohopeople.api.attendance.deleteMany` | `destructive` | Delete Entries in Zoho People. |
| `attendance.get` | `zohopeople.api.attendance.get` | `read` | Get Specific Entry in Zoho People. |
| `attendance.list` | `zohopeople.api.attendance.list` | `read` | Get Entries in Zoho People. |
| `attendance.update` | `zohopeople.api.attendance.update` | `write` | Edit Entry in Zoho People. |
| `clients.deleteMany` | `zohopeople.api.clients.deleteMany` | `destructive` | Delete Clients in Zoho People. |
| `clients.get` | `zohopeople.api.clients.get` | `read` | Get Client Details in Zoho People. |
| `clients.list` | `zohopeople.api.clients.list` | `read` | Get Clients in Zoho People. |
| `holidays.create` | `zohopeople.api.holidays.create` | `destructive` | Add Holiday in Zoho People. |
| `holidays.delete` | `zohopeople.api.holidays.delete` | `destructive` | Delete Holiday in Zoho People. |
| `holidays.get` | `zohopeople.api.holidays.get` | `read` | Get Specific Holiday in Zoho People. |
| `holidays.list` | `zohopeople.api.holidays.list` | `read` | Get Holidays List in Zoho People. |
| `holidays.update` | `zohopeople.api.holidays.update` | `destructive` | Edit Holiday in Zoho People. |
| `jobs.deleteMany` | `zohopeople.api.jobs.deleteMany` | `destructive` | Delete Jobs in Zoho People. |
| `jobs.get` | `zohopeople.api.jobs.get` | `read` | Get Jobs Details in Zoho People. |
| `jobs.list` | `zohopeople.api.jobs.list` | `read` | Get Jobs List in Zoho People. |
| `jobs.updateStatus` | `zohopeople.api.jobs.updateStatus` | `write` | Change Job Status in Zoho People. |
| `leaveGrants.cancel` | `zohopeople.api.leaveGrants.cancel` | `write` | Cancel Leave Grant Request in Zoho People. |
| `leaveGrants.create` | `zohopeople.api.leaveGrants.create` | `write` | Add Leave Grant Requests in Zoho People. |
| `leaveGrants.delete` | `zohopeople.api.leaveGrants.delete` | `destructive` | Delete Leave Grant Requests in Zoho People. |
| `leaveGrants.get` | `zohopeople.api.leaveGrants.get` | `read` | Get Specific Leave Grant Requests in Zoho People. |
| `leaveGrants.list` | `zohopeople.api.leaveGrants.list` | `read` | Get Leave Grant Request in Zoho People. |
| `leaveGrants.update` | `zohopeople.api.leaveGrants.update` | `write` | Edit Leave Grant Requests in Zoho People. |
| `leaves.cancel` | `zohopeople.api.leaves.cancel` | `write` | Cancel Leave Request in Zoho People. |
| `leaves.create` | `zohopeople.api.leaves.create` | `write` | Add Leave Request in Zoho People. |
| `leaves.delete` | `zohopeople.api.leaves.delete` | `destructive` | Delete Leave Requests in Zoho People. |
| `leaves.get` | `zohopeople.api.leaves.get` | `read` | Get Specific Leave Request in Zoho People. |
| `leaves.list` | `zohopeople.api.leaves.list` | `read` | Get Leave Requests in Zoho People. |
| `leaves.update` | `zohopeople.api.leaves.update` | `write` | Edit Leave Request in Zoho People. |
| `projects.deleteMany` | `zohopeople.api.projects.deleteMany` | `destructive` | Delete Projects in Zoho People. |
| `projects.get` | `zohopeople.api.projects.get` | `read` | Get Project Details in Zoho People. |
| `projects.list` | `zohopeople.api.projects.list` | `read` | Get Projects List in Zoho People. |
| `projects.updateStatus` | `zohopeople.api.projects.updateStatus` | `write` | Change Project Status in Zoho People. |
| `shiftMappings.create` | `zohopeople.api.shiftMappings.create` | `write` | Map Shift in Zoho People. |
| `shiftMappings.delete` | `zohopeople.api.shiftMappings.delete` | `destructive` | Delete Shift Mapping in Zoho People. |
| `shiftMappings.get` | `zohopeople.api.shiftMappings.get` | `read` | Get Specific Mapping in Zoho People. |
| `shiftMappings.list` | `zohopeople.api.shiftMappings.list` | `read` | Get Mapping in Zoho People. |
| `shifts.listSchedules` | `zohopeople.api.shifts.listSchedules` | `read` | Get Schedule in Zoho People. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohopeople

## License

Apache-2.0
