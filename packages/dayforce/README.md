# @corsair-dev/dayforce

Access Dayforce employee, organization, and HR reference records.

## Install

```bash
pnpm add @corsair-dev/dayforce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contactInformationTypes.get` | `dayforce.api.contactInformationTypes.get` | `read` | Return a contact information type record granted to the web services role. |
| `contactInformationTypes.list` | `dayforce.api.contactInformationTypes.list` | `read` | Return the reference codes configured for contact information type records. |
| `departments.create` | `dayforce.api.departments.create` | `write` | Create a department or validate the supplied record without committing it. |
| `departments.get` | `dayforce.api.departments.get` | `read` | Return a department record granted to the web services role. |
| `departments.list` | `dayforce.api.departments.list` | `read` | Return the reference codes configured for department records. |
| `departments.update` | `dayforce.api.departments.update` | `write` | Update a department or validate the supplied record without committing it. |
| `employees.create` | `dayforce.api.employees.create` | `destructive` | Create a employee or validate the supplied record without committing it. |
| `employees.get` | `dayforce.api.employees.get` | `read` | Return a employee record granted to the web services role. |
| `employees.list` | `dayforce.api.employees.list` | `read` | Return the reference codes configured for employee records. |
| `employees.update` | `dayforce.api.employees.update` | `destructive` | Update a employee or validate the supplied record without committing it. |
| `employmentStatuses.get` | `dayforce.api.employmentStatuses.get` | `read` | Return a employment status record granted to the web services role. |
| `employmentStatuses.list` | `dayforce.api.employmentStatuses.list` | `read` | Return the reference codes configured for employment status records. |
| `employmentStatusReasons.get` | `dayforce.api.employmentStatusReasons.get` | `read` | Return a employment status reason record granted to the web services role. |
| `employmentStatusReasons.list` | `dayforce.api.employmentStatusReasons.list` | `read` | Return the reference codes configured for employment status reason records. |
| `jobs.create` | `dayforce.api.jobs.create` | `write` | Create a job or validate the supplied record without committing it. |
| `jobs.get` | `dayforce.api.jobs.get` | `read` | Return a job record granted to the web services role. |
| `jobs.list` | `dayforce.api.jobs.list` | `read` | Return the reference codes configured for job records. |
| `jobs.update` | `dayforce.api.jobs.update` | `write` | Update a job or validate the supplied record without committing it. |
| `orgUnits.create` | `dayforce.api.orgUnits.create` | `write` | Create a organizational unit or validate the supplied record without committing it. |
| `orgUnits.get` | `dayforce.api.orgUnits.get` | `read` | Return a organizational unit record granted to the web services role. |
| `orgUnits.list` | `dayforce.api.orgUnits.list` | `read` | Return the reference codes configured for organizational unit records. |
| `orgUnits.update` | `dayforce.api.orgUnits.update` | `write` | Update a organizational unit or validate the supplied record without committing it. |
| `payTypes.get` | `dayforce.api.payTypes.get` | `read` | Return a pay type record granted to the web services role. |
| `payTypes.list` | `dayforce.api.payTypes.list` | `read` | Return the reference codes configured for pay type records. |
| `positions.create` | `dayforce.api.positions.create` | `write` | Create a position or validate the supplied record without committing it. |
| `positions.get` | `dayforce.api.positions.get` | `read` | Return a position record granted to the web services role. |
| `positions.list` | `dayforce.api.positions.list` | `read` | Return the reference codes configured for position records. |
| `positions.update` | `dayforce.api.positions.update` | `write` | Update a position or validate the supplied record without committing it. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dayforce

## License

Apache-2.0
