# @corsair-dev/zenefits

Read TriNet HR Platform HR records and manage application installation data.

## Install

```bash
pnpm add @corsair-dev/zenefits
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.get` | `zenefits.api.applications.get` | `read` | Get one application by its identifier. |
| `applications.list` | `zenefits.api.applications.list` | `read` | List applications visible to the access token. |
| `companies.get` | `zenefits.api.companies.get` | `read` | Get one companie by ID. |
| `companies.list` | `zenefits.api.companies.list` | `read` | List companies accessible to the connected account. |
| `companyBanks.get` | `zenefits.api.companyBanks.get` | `read` | Get one company bank account by ID. |
| `companyBanks.list` | `zenefits.api.companyBanks.list` | `read` | Returns information about a company's bank account. |
| `companyBanks.listByCompany` | `zenefits.api.companyBanks.listByCompany` | `read` | List bank account metadata for a company. |
| `customFields.get` | `zenefits.api.customFields.get` | `read` | Get one custom field by ID. |
| `customFields.list` | `zenefits.api.customFields.list` | `read` | Returns information about a company's custom fields. |
| `departments.get` | `zenefits.api.departments.get` | `read` | Get one department by ID. |
| `departments.list` | `zenefits.api.departments.list` | `read` | Returns a list of a company's departments. |
| `departments.listByCompany` | `zenefits.api.departments.listByCompany` | `read` | Returns a list of a company's departments. |
| `employeeBanks.get` | `zenefits.api.employeeBanks.get` | `read` | Get one employee bank account by ID. |
| `employeeBanks.list` | `zenefits.api.employeeBanks.list` | `read` | Returns information about an employee's bank account. |
| `employeeBanks.listByPerson` | `zenefits.api.employeeBanks.listByPerson` | `read` | List bank account metadata for an employee. |
| `employments.get` | `zenefits.api.employments.get` | `read` | Get one employment by ID. |
| `employments.list` | `zenefits.api.employments.list` | `read` | Returns information about an employee's historical employment. |
| `employments.listByPerson` | `zenefits.api.employments.listByPerson` | `read` | Returns information about an employee's historical employment. |
| `flows.list` | `zenefits.api.flows.list` | `read` | Returns information about the flows (e.g. hiring) completed by people who have added your application. |
| `flows.listBySubscription` | `zenefits.api.flows.listBySubscription` | `read` | Returns information about the flows (e.g. hiring) completed by people who have added your application. |
| `flows.updateFields` | `zenefits.api.flows.updateFields` | `destructive` | Set the custom data keys and values for a completed flow. |
| `installations.get` | `zenefits.api.installations.get` | `read` | Get one company installation by ID. |
| `installations.list` | `zenefits.api.installations.list` | `read` | Returns information about the installations for companies who have added your application. |
| `installations.updateFields` | `zenefits.api.installations.updateFields` | `destructive` | Set custom data keys and values for a company installation. |
| `installations.updateStatus` | `zenefits.api.installations.updateStatus` | `destructive` | Change a company installation status to ok or not_enrolled. |
| `laborGroups.get` | `zenefits.api.laborGroups.get` | `read` | Get one labor group by ID. |
| `laborGroups.list` | `zenefits.api.laborGroups.list` | `read` | Returns information about a company's labor groups. |
| `laborGroups.listByType` | `zenefits.api.laborGroups.listByType` | `read` | Returns information about a company's labor groups. |
| `laborGroupTypes.get` | `zenefits.api.laborGroupTypes.get` | `read` | Get one labor group type by ID. |
| `laborGroupTypes.list` | `zenefits.api.laborGroupTypes.list` | `read` | Returns information about a company's labor group types. |
| `locations.get` | `zenefits.api.locations.get` | `read` | Get one location by ID. |
| `locations.list` | `zenefits.api.locations.list` | `read` | Returns a list of a company's locations. |
| `locations.listByCompany` | `zenefits.api.locations.listByCompany` | `read` | Returns a list of a company's locations. |
| `me.get` | `zenefits.api.me.get` | `read` | Get one me by ID. |
| `people.get` | `zenefits.api.people.get` | `read` | Get one employee by the internal person ID. |
| `people.list` | `zenefits.api.people.list` | `read` | List employees accessible to the connected account. Follow data.next_url by passing its starting_after cursor. |
| `people.listByCompany` | `zenefits.api.people.listByCompany` | `read` | List employees at one company and apply supported filters. |
| `subscriptions.updateFields` | `zenefits.api.subscriptions.updateFields` | `destructive` | Set custom data keys and values for a person subscription. |
| `subscriptions.updateStatus` | `zenefits.api.subscriptions.updateStatus` | `destructive` | Change the linked subscription status to ok, not_enrolled, or disabled. |
| `vacationRequests.get` | `zenefits.api.vacationRequests.get` | `read` | Get one vacation request by ID. |
| `vacationRequests.list` | `zenefits.api.vacationRequests.list` | `read` | Returns information about employees' PTO vacation requests. |
| `vacationRequests.listByType` | `zenefits.api.vacationRequests.listByType` | `read` | Returns information about employees' PTO vacation requests. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zenefits

## License

Apache-2.0
