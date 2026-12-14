# @corsair-dev/tempo

Manage Tempo Timesheets Cloud worklogs, approvals, teams, accounts and schedules.

## Install

```bash
pnpm add @corsair-dev/tempo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountCategories.create` | `tempo.api.accountCategories.create` | `write` | Creates a new Category using the provided input and returns the newly created Category. |
| `accountCategories.delete` | `tempo.api.accountCategories.delete` | `destructive` | Deletes the Category for the given key. |
| `accountCategories.get` | `tempo.api.accountCategories.get` | `read` | Retrieves an existing Category for the given key. |
| `accountCategories.list` | `tempo.api.accountCategories.list` | `read` | Retrieves a Category for the given id, or retrieves a list of all Categories if id is not provided. If the Category with the given id is not found, an empty list is returned. |
| `accountCategories.update` | `tempo.api.accountCategories.update` | `write` | Updates the Category for the given key using the provided input and returns the updated Category. |
| `accountCategoryTypes.list` | `tempo.api.accountCategoryTypes.list` | `read` | Retrieves a list of all Category Types. |
| `accountLinks.create` | `tempo.api.accountLinks.create` | `destructive` | Creates a new Account Link using the provided input and returns the newly created Account Link. |
| `accountLinks.delete` | `tempo.api.accountLinks.delete` | `destructive` | Deletes an existing Account Link for the given id. |
| `accountLinks.get` | `tempo.api.accountLinks.get` | `read` | Retrieves an existing Account Link for the given id. |
| `accountLinks.listByProject` | `tempo.api.accountLinks.listByProject` | `read` | Retrieves an existing Account Link for the given Project id. |
| `accountLinks.setDefault` | `tempo.api.accountLinks.setDefault` | `destructive` | Sets an existing Account Link as the default for the project. |
| `accounts.create` | `tempo.api.accounts.create` | `write` | Creates a new Account using the provided input and returns the newly created Account. |
| `accounts.delete` | `tempo.api.accounts.delete` | `destructive` | Deletes an existing Account for the given key. |
| `accounts.get` | `tempo.api.accounts.get` | `read` | Retrieves an existing Account for the given id. |
| `accounts.list` | `tempo.api.accounts.list` | `read` | Retrieves a list of OPEN and CLOSED Accounts. |
| `accounts.listLinks` | `tempo.api.accounts.listLinks` | `read` | Retrieves a list of all existing links associated to the provided Account. |
| `accounts.search` | `tempo.api.accounts.search` | `write` | Retrieves a list of existing Accounts that matches the given search parameters. |
| `accounts.update` | `tempo.api.accounts.update` | `write` | Updates an existing Account for the given key using the provided input and returns the updated Account. |
| `auditEvents.search` | `tempo.api.auditEvents.search` | `write` | Retrieves a list of audit logs matching the specified search parameters. |
| `customers.create` | `tempo.api.customers.create` | `write` | Creates a new Customer using the provided input and returns the newly created Customer. |
| `customers.customerAccounts` | `tempo.api.customers.customerAccounts` | `read` | Retrieves a list of Accounts associated with the given Customer. |
| `customers.delete` | `tempo.api.customers.delete` | `destructive` | Deletes the Customer with the given key. |
| `customers.get` | `tempo.api.customers.get` | `read` | Retrieves an existing Customer for the given id. |
| `customers.list` | `tempo.api.customers.list` | `read` | Retrieves a list of all Customers. |
| `customers.search` | `tempo.api.customers.search` | `write` | Retrieves a list of existing Customers that matches the given search parameters. |
| `customers.update` | `tempo.api.customers.update` | `write` | Updates the Customer with the given key using the provided input and returns the updated Customer. |
| `globalConfigurations.list` | `tempo.api.globalConfigurations.list` | `read` | Retrieves the Global Configurations. |
| `holidays.create` | `tempo.api.holidays.create` | `write` | Add a holiday using the provided input. |
| `holidays.delete` | `tempo.api.holidays.delete` | `destructive` | Delete a holiday with the given id. |
| `holidays.get` | `tempo.api.holidays.get` | `read` | Get holiday information. |
| `holidays.list` | `tempo.api.holidays.list` | `read` | List all floating holidays of a given scheme. |
| `holidays.listByScheme` | `tempo.api.holidays.listByScheme` | `read` | List all holidays of a given scheme and year. |
| `holidays.update` | `tempo.api.holidays.update` | `write` | Update a holiday with the given id using the provided input. |
| `holidaySchemes.assignMembers` | `tempo.api.holidaySchemes.assignMembers` | `destructive` | Assign a holiday scheme with the given id to members using the provided input. |
| `holidaySchemes.create` | `tempo.api.holidaySchemes.create` | `destructive` | Add holiday scheme of a given input. |
| `holidaySchemes.delete` | `tempo.api.holidaySchemes.delete` | `destructive` | Delete a holiday scheme with the given id. |
| `holidaySchemes.get` | `tempo.api.holidaySchemes.get` | `read` | Get an user scheme with the given id. |
| `holidaySchemes.holidayScheme` | `tempo.api.holidaySchemes.holidayScheme` | `read` | Get Holiday scheme of a given scheme id. |
| `holidaySchemes.list` | `tempo.api.holidaySchemes.list` | `read` | List all holiday schemes. |
| `holidaySchemes.listMembers` | `tempo.api.holidaySchemes.listMembers` | `read` | Get holiday scheme members with the given id. |
| `holidaySchemes.searchMembers` | `tempo.api.holidaySchemes.searchMembers` | `write` | Retrieves members for multiple Holiday Schemes in a single request as a flat list. This is more efficient than making individual calls for each scheme. |
| `holidaySchemes.setDefault` | `tempo.api.holidaySchemes.setDefault` | `destructive` | Set the default holiday scheme. |
| `holidaySchemes.update` | `tempo.api.holidaySchemes.update` | `destructive` | Update a holiday scheme with the given id using the provided input. |
| `periods.list` | `tempo.api.periods.list` | `read` | Retrieves a list of all Periods for the given date range. |
| `permissionRoles.create` | `tempo.api.permissionRoles.create` | `destructive` | Creates a new editable Permission Role using the provided input and returns the newly created Permission Role. |
| `permissionRoles.delete` | `tempo.api.permissionRoles.delete` | `destructive` | Deletes an editable Permission Role. |
| `permissionRoles.get` | `tempo.api.permissionRoles.get` | `read` | Retrieves a Permission Role for the given id. |
| `permissionRoles.globalPermissionRoles` | `tempo.api.permissionRoles.globalPermissionRoles` | `read` | Retrieves the Global Permission Roles. |
| `permissionRoles.list` | `tempo.api.permissionRoles.list` | `read` | Retrieves a list of the Permission Roles for a given Team if ID is informed, or retrieves a list of all Permission Roles. |
| `permissionRoles.update` | `tempo.api.permissionRoles.update` | `destructive` | Updates a Permission Role for the given id using the provided input and returns the updated Permission Role. Only editable roles can be updated. |
| `programs.create` | `tempo.api.programs.create` | `write` | Creates a new Program using the provided input and returns the newly created Program. |
| `programs.delete` | `tempo.api.programs.delete` | `destructive` | Deletes an existing Program for the given id. |
| `programs.get` | `tempo.api.programs.get` | `read` | Retrieves an existing Program for the given id. |
| `programs.list` | `tempo.api.programs.list` | `read` | Retrieves a list of all Programs. |
| `programs.listTeams` | `tempo.api.programs.listTeams` | `read` | Retrieves a list of Teams associated with the given Program. |
| `programs.update` | `tempo.api.programs.update` | `write` | Updates an existing Program for the given id using the provided input and returns the updated Program. |
| `roles.create` | `tempo.api.roles.create` | `destructive` | Creates a new Role and returns the newly created Role. |
| `roles.defaultRole` | `tempo.api.roles.defaultRole` | `read` | Retrieves the default Role. |
| `roles.delete` | `tempo.api.roles.delete` | `destructive` | Deletes an existing Role for the given id. |
| `roles.get` | `tempo.api.roles.get` | `read` | Retrieves an existing Role for the given id. |
| `roles.list` | `tempo.api.roles.list` | `read` | Retrieves a list of all Roles. |
| `roles.update` | `tempo.api.roles.update` | `destructive` | Updates an existing Role for the given id with the given parameters. |
| `skillAssignments.createMany` | `tempo.api.skillAssignments.createMany` | `write` | Assigns a list of Skills for the given Resource using the provided input and returns a list of the Resource's assigned Skills. |
| `skillAssignments.delete` | `tempo.api.skillAssignments.delete` | `destructive` | Deletes an existing Skill for the given Resource. |
| `skillAssignments.get` | `tempo.api.skillAssignments.get` | `read` | Retrieves a list of Skill Assignments for the given Resource. |
| `skillAssignments.replace` | `tempo.api.skillAssignments.replace` | `destructive` | Replaces Skills for the given Resource using the provided input and returns a list of the Resource's assigned Skills. |
| `skillAssignments.search` | `tempo.api.skillAssignments.search` | `write` | Retrieves a list of Skill Assignments for the given Resources. |
| `skills.create` | `tempo.api.skills.create` | `write` | Creates a new Skill using the provided input and returns the newly created Skill. |
| `skills.delete` | `tempo.api.skills.delete` | `destructive` | Deletes an existing Skill for the given id. |
| `skills.get` | `tempo.api.skills.get` | `read` | Retrieves an existing Skill for the given id. |
| `skills.list` | `tempo.api.skills.list` | `read` | Retrieves a list of existing Skills that matches the given search parameters. |
| `skills.update` | `tempo.api.skills.update` | `write` | Updates an existing Skill for the given id using the provided input and returns the updated Skill. |
| `subscriptions.delete` | `tempo.api.subscriptions.delete` | `destructive` | Deletes an existing Subscription for the given id. |
| `subscriptions.get` | `tempo.api.subscriptions.get` | `read` | Retrieves an existing Subscription for the given id. |
| `subscriptions.list` | `tempo.api.subscriptions.list` | `read` | Retrieves a list of Subscriptions. |
| `subscriptions.refresh` | `tempo.api.subscriptions.refresh` | `destructive` | Reactivates the webhook if it's inactive. |
| `teamLinks.create` | `tempo.api.teamLinks.create` | `destructive` | Creates a new Team Link using the provided input and returns the newly created Team Link. |
| `teamLinks.delete` | `tempo.api.teamLinks.delete` | `destructive` | Deletes an existing Team Link for the given id. |
| `teamLinks.get` | `tempo.api.teamLinks.get` | `read` | Retrieves an existing Team Link for the given id. |
| `teamLinks.listByProject` | `tempo.api.teamLinks.listByProject` | `read` | Retrieves an existing Team Link for the given Project id. |
| `teamMemberships.create` | `tempo.api.teamMemberships.create` | `destructive` | Creates a new Membership using the provided input and returns the newly created Membership. |
| `teamMemberships.delete` | `tempo.api.teamMemberships.delete` | `destructive` | Deletes an existing Membership for the given id. |
| `teamMemberships.get` | `tempo.api.teamMemberships.get` | `read` | Retrieves an existing Membership for the given id. |
| `teamMemberships.listByTeam` | `tempo.api.teamMemberships.listByTeam` | `read` | Retrieves a list of all the Memberships for the given Team. |
| `teamMemberships.search` | `tempo.api.teamMemberships.search` | `write` | Retrieves a list of existing Team Memberships that matches the search parameters.Inactive memberships will also be included in the list.Only teams that the user can view will be accounted. |
| `teamMemberships.update` | `tempo.api.teamMemberships.update` | `destructive` | Updates an existing Membership using the provided input and returns the updated Membership. |
| `teams.create` | `tempo.api.teams.create` | `write` | Creates a new Team using the provided input and returns the newly created Team. |
| `teams.delete` | `tempo.api.teams.delete` | `destructive` | Deletes the Team for the given id. |
| `teams.get` | `tempo.api.teams.get` | `read` | Retrieves an existing Team for the given id. |
| `teams.list` | `tempo.api.teams.list` | `read` | Retrieves a list of all existing Teams. |
| `teams.listLinks` | `tempo.api.teams.listLinks` | `read` | Retrieves a list of all Links for the given Team. |
| `teams.listMembers` | `tempo.api.teams.listMembers` | `read` | Retrieves a list of users with their active membership. Meaning that they are currently (today) members of this team via said membership. |
| `teams.update` | `tempo.api.teams.update` | `write` | Updates the Team for the given id using the provided input, and returns the updated Team. |
| `timesheetApprovals.approve` | `tempo.api.timesheetApprovals.approve` | `destructive` | Approves a Timesheet for the given User in the given period and returns the approved Timesheet. |
| `timesheetApprovals.list` | `tempo.api.timesheetApprovals.list` | `read` | Retrieves a list of all Timesheets within past 12 months waiting for approval where the user is a reviewer. |
| `timesheetApprovals.listByTeam` | `tempo.api.timesheetApprovals.listByTeam` | `read` | Retrieves the current Timesheet Approval for a Team in the given period. |
| `timesheetApprovals.listByUser` | `tempo.api.timesheetApprovals.listByUser` | `read` | Retrieves the current Timesheet approval for a User in the given period. |
| `timesheetApprovals.recall` | `tempo.api.timesheetApprovals.recall` | `destructive` | Recalls a Timesheet for the given User in the given period and returns the recalled Timesheet. |
| `timesheetApprovals.reject` | `tempo.api.timesheetApprovals.reject` | `destructive` | Rejects a Timesheet for the given User in the given period and returns the rejected Timesheet. |
| `timesheetApprovals.reopen` | `tempo.api.timesheetApprovals.reopen` | `destructive` | Reopens a Timesheet for the given User in the given period and returns the reopened Timesheet. |
| `timesheetApprovals.search` | `tempo.api.timesheetApprovals.search` | `write` | Retrieves Timesheet Approval Logs for users. |
| `timesheetApprovals.submit` | `tempo.api.timesheetApprovals.submit` | `destructive` | Submits a Timesheet for the given User in the given period and returns the submitted Timesheet. |
| `timesheetApprovals.timesheetReviewersForUser` | `tempo.api.timesheetApprovals.timesheetReviewersForUser` | `read` | Retrieves a list of the Timesheet reviewers for the given User. |
| `userSchedules.get` | `tempo.api.userSchedules.get` | `read` | Retrieves Schedule for the given User. |
| `userSchedules.list` | `tempo.api.userSchedules.list` | `read` | Retrieves the Schedule of the logged-in User. |
| `workAttributes.create` | `tempo.api.workAttributes.create` | `destructive` | Creates a new Work Attribute using the provided input and returns the newly created Work Attribute. |
| `workAttributes.delete` | `tempo.api.workAttributes.delete` | `destructive` | Deletes an existing Work Attribute for the given key. |
| `workAttributes.get` | `tempo.api.workAttributes.get` | `read` | Retrieves an existing Work Attribute for the given key. |
| `workAttributes.list` | `tempo.api.workAttributes.list` | `read` | Retrieves a list of all Work Attributes. |
| `workAttributes.update` | `tempo.api.workAttributes.update` | `destructive` | Updates an existing Work Attribute for the given key using the provided input and returns the updated Work Attribute. |
| `workloadSchemes.assignMembers` | `tempo.api.workloadSchemes.assignMembers` | `destructive` | Adds a list of Users to the given Workload Scheme using the provided input. |
| `workloadSchemes.create` | `tempo.api.workloadSchemes.create` | `destructive` | Creates a new Workload Scheme using the provided input and returns the newly created Workload Scheme. |
| `workloadSchemes.delete` | `tempo.api.workloadSchemes.delete` | `destructive` | Deletes a Workload Scheme for the given id. |
| `workloadSchemes.get` | `tempo.api.workloadSchemes.get` | `read` | Retrieves an existing Workload Scheme for the given User. |
| `workloadSchemes.list` | `tempo.api.workloadSchemes.list` | `read` | Retrieves a list of all Workload Schemes. |
| `workloadSchemes.listMembers` | `tempo.api.workloadSchemes.listMembers` | `read` | Retrieves a list of all the Members for the given Workload Scheme. To retrieve members for multiple schemes in a single request, use POST /workload-schemes/members/search instead. |
| `workloadSchemes.searchMembers` | `tempo.api.workloadSchemes.searchMembers` | `write` | Retrieves members for multiple Workload Schemes in a single request. This is more efficient than making individual calls for each scheme. |
| `workloadSchemes.setDefault` | `tempo.api.workloadSchemes.setDefault` | `destructive` | Sets the given Workload Scheme as default. |
| `workloadSchemes.update` | `tempo.api.workloadSchemes.update` | `destructive` | Updates an existing Workload Scheme for the given id using the provided input and returns the updated Workload Scheme. |
| `workloadSchemes.workloadSchemeById` | `tempo.api.workloadSchemes.workloadSchemeById` | `read` | Retrieves an existing Workload Scheme for the given id. |
| `worklogAttributeValues.createMany` | `tempo.api.worklogAttributeValues.createMany` | `destructive` | Note: This API only supports creating new Work Attribute values. Work Attribute values can only be updated as part of the Worklog. |
| `worklogAttributeValues.search` | `tempo.api.worklogAttributeValues.search` | `write` | Retrieves a list of existing Work Attribute values that matches the given worklog ids. |
| `worklogs.create` | `tempo.api.worklogs.create` | `destructive` | Creates a new Worklog using the provided input and returns the newly created Worklog. |
| `worklogs.createMany` | `tempo.api.worklogs.createMany` | `destructive` | Bulk creates a list of new Worklogs. |
| `worklogs.delete` | `tempo.api.worklogs.delete` | `destructive` | Deletes an existing Worklog for the given id. |
| `worklogs.get` | `tempo.api.worklogs.get` | `read` | Retrieves an existing Worklog for the given id. |
| `worklogs.list` | `tempo.api.worklogs.list` | `read` | Retrieves a list of Worklogs that matches the given search parameters. |
| `worklogs.listByAccount` | `tempo.api.worklogs.listByAccount` | `read` | Retrieves a list of all Worklogs associated to the given Account key that matches the search parameters. |
| `worklogs.listByIssue` | `tempo.api.worklogs.listByIssue` | `read` | Retrieves a list of all Worklogs associated to the given Issue id that matches the search parameters. |
| `worklogs.listByProject` | `tempo.api.worklogs.listByProject` | `read` | Retrieves a list of all Worklogs associated to the given projectId that matches the search parameters. |
| `worklogs.listByTeam` | `tempo.api.worklogs.listByTeam` | `read` | Retrieve a list of all Worklogs associated to the given Team id that matches the search parameters. |
| `worklogs.listByUser` | `tempo.api.worklogs.listByUser` | `read` | Retrieves a list of all Worklogs associated to the given User that matches the search parameters. |
| `worklogs.mapJiraIds` | `tempo.api.worklogs.mapJiraIds` | `write` | Retrieves a list of existing Tempo Worklog ids that match the informed Jira Worklog ids. If a Tempo Worklog Id cannot be found, it will not be returned on the results. |
| `worklogs.mapTempoIds` | `tempo.api.worklogs.mapTempoIds` | `write` | Retrieves a list of existing Jira Worklog ids that match the informed Tempo Worklog ids. If a Jira Worklog Id cannot be found, it will not be returned on the results. |
| `worklogs.search` | `tempo.api.worklogs.search` | `write` | Retrieves a list of existing Worklogs that matches the given search parameters. |
| `worklogs.update` | `tempo.api.worklogs.update` | `destructive` | Updates an existing Worklog for the given id using the provided input and returns the updated Worklog. |
| `worklogs.workAttributeValueForWorklog` | `tempo.api.worklogs.workAttributeValueForWorklog` | `read` | Retrieves a specific Work Attribute value using the provided key, for the given Worklog. |
| `worklogs.workAttributeValuesForWorklog` | `tempo.api.worklogs.workAttributeValuesForWorklog` | `read` | Retrieves a list of all Work Attribute values for the given Worklog. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tempo

## License

Apache-2.0
