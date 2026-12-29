# @corsair-dev/float

Manage Float scheduling, people, projects, allocations, and logged time.

## Install

```bash
pnpm add @corsair-dev/float
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `float.api.accounts.get` | `read` | Retrieve a single account. |
| `accounts.list` | `float.api.accounts.list` | `read` | List accounts (GET /accounts). |
| `allocations.create` | `float.api.allocations.create` | `write` | Add a new allocation as a task, read-only fields are ignored. |
| `allocations.delete` | `float.api.allocations.delete` | `destructive` | Delete an allocation as a task. |
| `allocations.get` | `float.api.allocations.get` | `read` | Retrieve a single allocation as a task. |
| `allocations.list` | `float.api.allocations.list` | `read` | List allocations as tasks. |
| `allocations.update` | `float.api.allocations.update` | `write` | Update an allocations details as a task, read-only fields are ignored. |
| `clients.create` | `float.api.clients.create` | `write` | Add a new client (POST /clients). |
| `clients.delete` | `float.api.clients.delete` | `destructive` | Delete a client (DELETE /clients/{client_id}). |
| `clients.get` | `float.api.clients.get` | `read` | Retrieve a single client. |
| `clients.list` | `float.api.clients.list` | `read` | List clients (GET /clients). |
| `clients.update` | `float.api.clients.update` | `write` | Update a client's name, read-only fields are ignored. |
| `currencies.create` | `float.api.currencies.create` | `write` | Add a new currency (POST /currencies). |
| `currencies.delete` | `float.api.currencies.delete` | `destructive` | Delete a currency (DELETE /currencies/{currency_id}). |
| `currencies.get` | `float.api.currencies.get` | `read` | Retrieve a single currency. |
| `currencies.list` | `float.api.currencies.list` | `read` | List currencies (GET /currencies). |
| `currencies.update` | `float.api.currencies.update` | `write` | Update a currency, read-only fields are ignored. |
| `deleted.loggedTime.list` | `float.api.deleted.loggedTime.list` | `read` | List deleted logged time entries. |
| `deleted.tasks.list` | `float.api.deleted.tasks.list` | `read` | List deleted allocations as tasks. |
| `deleted.timeoffs.list` | `float.api.deleted.timeoffs.list` | `read` | List deleted time off entries. |
| `departments.create` | `float.api.departments.create` | `write` | Add a new department. |
| `departments.delete` | `float.api.departments.delete` | `destructive` | Delete a department. |
| `departments.get` | `float.api.departments.get` | `read` | Retrieve a single department. |
| `departments.list` | `float.api.departments.list` | `read` | List departments (GET /departments). |
| `departments.update` | `float.api.departments.update` | `write` | Update a department's details, read-only fields are ignored. |
| `holidays.create` | `float.api.holidays.create` | `write` | Create a team holiday that. |
| `holidays.delete` | `float.api.holidays.delete` | `destructive` | Delete a team holiday. |
| `holidays.get` | `float.api.holidays.get` | `read` | Retrieve a single team holiday. |
| `holidays.list` | `float.api.holidays.list` | `read` | List team holidays (GET /holidays). |
| `holidays.update` | `float.api.holidays.update` | `write` | Update a holiday's details, read-only fields are ignored. |
| `loggedTime.create` | `float.api.loggedTime.create` | `write` | Log time for a person. |
| `loggedTime.delete` | `float.api.loggedTime.delete` | `destructive` | Delete an existing logged time entry. |
| `loggedTime.get` | `float.api.loggedTime.get` | `read` | Retrieve a single logged time entry. |
| `loggedTime.list` | `float.api.loggedTime.list` | `read` | List logged time for a project or person. |
| `loggedTime.update` | `float.api.loggedTime.update` | `write` | Modify an existing logged time entry. |
| `milestones.create` | `float.api.milestones.create` | `write` | Add a new project milestone. |
| `milestones.delete` | `float.api.milestones.delete` | `destructive` | Delete a milestone (DELETE /milestones/{milestone_id}). |
| `milestones.get` | `float.api.milestones.get` | `read` | Retrieve a single milestone. |
| `milestones.list` | `float.api.milestones.list` | `read` | List project milestones. |
| `milestones.update` | `float.api.milestones.update` | `write` | Update a milestone's details, read-only fields are ignored. |
| `people.create` | `float.api.people.create` | `destructive` | Add a new person (POST /people). |
| `people.delete` | `float.api.people.delete` | `destructive` | Delete a person (DELETE /people/{people_id}). |
| `people.get` | `float.api.people.get` | `read` | Retrieve a single person. |
| `people.list` | `float.api.people.list` | `read` | List people (GET /people). |
| `people.update` | `float.api.people.update` | `destructive` | Update a person's details, read-only fields are ignored. |
| `phases.create` | `float.api.phases.create` | `write` | Add a new phase (POST /phases). |
| `phases.delete` | `float.api.phases.delete` | `destructive` | Delete a phase (DELETE /phases/{phase_id}). |
| `phases.get` | `float.api.phases.get` | `read` | Retrieve a single phase. |
| `phases.list` | `float.api.phases.list` | `read` | List phases (GET /phases). |
| `phases.update` | `float.api.phases.update` | `destructive` | Update a phase's details. |
| `projectExpenses.create` | `float.api.projectExpenses.create` | `write` | Create a project expense. |
| `projectExpenses.delete` | `float.api.projectExpenses.delete` | `destructive` | Delete a project expense. |
| `projectExpenses.get` | `float.api.projectExpenses.get` | `read` | Retrieve a single project expense. |
| `projectExpenses.list` | `float.api.projectExpenses.list` | `read` | List project expenses. |
| `projectExpenses.update` | `float.api.projectExpenses.update` | `write` | Update a project expense. |
| `projects.create` | `float.api.projects.create` | `write` | Add a new project (POST /projects). |
| `projects.createFromTemplate` | `float.api.projects.createFromTemplate` | `write` | Create a project from a template. |
| `projects.delete` | `float.api.projects.delete` | `destructive` | Delete a project (DELETE /projects/{project_id}). |
| `projects.get` | `float.api.projects.get` | `read` | Retrieve a single project. |
| `projects.list` | `float.api.projects.list` | `read` | List projects (GET /projects). |
| `projects.update` | `float.api.projects.update` | `destructive` | Update a project's details, read-only fields are ignored. |
| `projectStages.create` | `float.api.projectStages.create` | `write` | Add a new project stage. |
| `projectStages.delete` | `float.api.projectStages.delete` | `destructive` | Delete a project stage. |
| `projectStages.get` | `float.api.projectStages.get` | `read` | Retrieve a single project stage. |
| `projectStages.list` | `float.api.projectStages.list` | `read` | List project stages. |
| `projectStages.update` | `float.api.projectStages.update` | `write` | Update a project stage's details, read-only fields are ignored. |
| `projectTasks.create` | `float.api.projectTasks.create` | `write` | Add a new project task. |
| `projectTasks.delete` | `float.api.projectTasks.delete` | `destructive` | Delete a project task. |
| `projectTasks.get` | `float.api.projectTasks.get` | `read` | Retrieve a single project task. |
| `projectTasks.list` | `float.api.projectTasks.list` | `read` | List project tasks (GET /project-tasks). |
| `projectTasks.merge` | `float.api.projectTasks.merge` | `destructive` | Merges project tasks and all associations into a single, new or existing, project task. |
| `projectTasks.update` | `float.api.projectTasks.update` | `write` | Update a project tasks details. |
| `projectTemplates.get` | `float.api.projectTemplates.get` | `read` | Retrieve a single project template. |
| `projectTemplates.list` | `float.api.projectTemplates.list` | `read` | List project templates. |
| `publicHolidays.get` | `float.api.publicHolidays.get` | `read` | Retrieve a single public holiday. |
| `publicHolidays.list` | `float.api.publicHolidays.list` | `read` | List public holidays. |
| `rateCards.create` | `float.api.rateCards.create` | `write` | Add a new rate card. |
| `rateCards.delete` | `float.api.rateCards.delete` | `destructive` | Delete a rate card (DELETE /rate-cards/{rate_card_id}). |
| `rateCards.get` | `float.api.rateCards.get` | `read` | Retrieve a single rate card. |
| `rateCards.list` | `float.api.rateCards.list` | `read` | List rate cards (GET /rate-cards). |
| `rateCards.update` | `float.api.rateCards.update` | `write` | Update a rate card, read-only fields are ignored. |
| `reports.people.get` | `float.api.reports.people.get` | `read` | Retrieve report data for a list of people. |
| `reports.projects.get` | `float.api.reports.projects.get` | `read` | Retrieve report data for a list of projects. |
| `roles.create` | `float.api.roles.create` | `write` | Add a new role (POST /roles). |
| `roles.delete` | `float.api.roles.delete` | `destructive` | Delete a role (DELETE /roles/{role_id}). |
| `roles.get` | `float.api.roles.get` | `read` | Retrieve a single role. |
| `roles.list` | `float.api.roles.list` | `read` | List roles (GET /roles). |
| `roles.update` | `float.api.roles.update` | `write` | Update a role, read-only fields are ignored. |
| `statuses.create` | `float.api.statuses.create` | `destructive` | Add a new status (POST /status). |
| `statuses.delete` | `float.api.statuses.delete` | `destructive` | Delete a status (DELETE /status/{status_id}). |
| `statuses.get` | `float.api.statuses.get` | `read` | Retrieve a single status. |
| `statuses.list` | `float.api.statuses.list` | `read` | List statuses (GET /status). |
| `statuses.update` | `float.api.statuses.update` | `write` | Update a status's details, read-only fields are ignored. |
| `timeOffs.create` | `float.api.timeOffs.create` | `write` | Add a new time off, read-only fields are ignored. |
| `timeOffs.delete` | `float.api.timeOffs.delete` | `destructive` | Delete a time off record. |
| `timeOffs.get` | `float.api.timeOffs.get` | `read` | Retrieve a single time off. |
| `timeOffs.list` | `float.api.timeOffs.list` | `read` | List of time off scheduled. |
| `timeOffs.update` | `float.api.timeOffs.update` | `write` | Update a time off's details, read-only fields are ignored. |
| `timeoffTypes.create` | `float.api.timeoffTypes.create` | `write` | Add a new time off type, read-only fields are ignored. |
| `timeoffTypes.get` | `float.api.timeoffTypes.get` | `read` | Retrieve a single time off type. |
| `timeoffTypes.list` | `float.api.timeoffTypes.list` | `read` | List of time off types. |
| `timeoffTypes.update` | `float.api.timeoffTypes.update` | `write` | Update a time off type's details, read-only fields are ignored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/float

## License

Apache-2.0
