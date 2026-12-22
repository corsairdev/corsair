# @corsair-dev/timetastic

Check team availability, leave balances, holiday requests and webhook delivery history in Timetastic.

## Install

```bash
pnpm add @corsair-dev/timetastic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absences.list` | `timetastic.api.absences.list` | `read` | Check daily absences over a range of up to 31 days. |
| `allowances.list` | `timetastic.api.allowances.list` | `read` | List current allowances by user. |
| `allowances.listByUser` | `timetastic.api.allowances.listByUser` | `read` | List a user’s allowances. |
| `allowances.listByUserYear` | `timetastic.api.allowances.listByUserYear` | `read` | List a user’s allowances for one year. |
| `allowances.listByYear` | `timetastic.api.allowances.listByYear` | `read` | List allowances for the selected leave year. |
| `departments.get` | `timetastic.api.departments.get` | `read` | Get one department by ID. |
| `departments.list` | `timetastic.api.departments.list` | `read` | List departments and staffing limits. |
| `events.list` | `timetastic.api.events.list` | `read` | List webhook delivery states for the last 1 to 30 days. |
| `holidays.get` | `timetastic.api.holidays.get` | `read` | Get holiday request details. |
| `holidays.list` | `timetastic.api.holidays.list` | `read` | Filter holiday requests by user, date or status. Increment PageNumber from 1. |
| `leaveTypes.get` | `timetastic.api.leaveTypes.get` | `read` | Get a leave type and its approval rules. |
| `leaveTypes.list` | `timetastic.api.leaveTypes.list` | `read` | List leave types with optional inactive entries. |
| `publicHolidays.get` | `timetastic.api.publicHolidays.get` | `read` | Get one public holiday. |
| `publicHolidays.list` | `timetastic.api.publicHolidays.list` | `read` | List public holidays by year, country, user or calendar. |
| `users.get` | `timetastic.api.users.get` | `read` | Get one user and their leave settings. |
| `users.list` | `timetastic.api.users.list` | `read` | List users by department and archival state. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/timetastic

## License

Apache-2.0
