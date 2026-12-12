# @corsair-dev/sevenshifts

Manage restaurant locations, employees, schedules, time punches, and sales in 7shifts.

## Install

```bash
pnpm add @corsair-dev/sevenshifts
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assignments.list` | `sevenshifts.api.assignments.list` | `read` | List Assignments for the specified company. Minimum plan: Entrée. |
| `availabilities.create` | `sevenshifts.api.availabilities.create` | `write` | Create Availability for the specified company. Minimum plan: The Works. |
| `availabilities.delete` | `sevenshifts.api.availabilities.delete` | `destructive` | Delete Availability for the specified company. Minimum plan: The Works. |
| `availabilities.get` | `sevenshifts.api.availabilities.get` | `read` | Retrieve Availability for the specified company. Minimum plan: The Works. |
| `availabilities.list` | `sevenshifts.api.availabilities.list` | `read` | List Availabilities for the specified company. Minimum plan: The Works. |
| `availabilities.update` | `sevenshifts.api.availabilities.update` | `destructive` | Update Availability for the specified company. Minimum plan: The Works. |
| `availabilityReasons.create` | `sevenshifts.api.availabilityReasons.create` | `write` | Create Availability Reason for the specified company. Minimum plan: The Works. |
| `availabilityReasons.delete` | `sevenshifts.api.availabilityReasons.delete` | `destructive` | Delete Availability Reason for the specified company. Minimum plan: The Works. |
| `availabilityReasons.list` | `sevenshifts.api.availabilityReasons.list` | `read` | List Availability Reasons for the specified company. Minimum plan: The Works. |
| `availabilityReasons.update` | `sevenshifts.api.availabilityReasons.update` | `write` | Update Availability Reason for the specified company. Minimum plan: The Works. |
| `companies.get` | `sevenshifts.api.companies.get` | `read` | Retrieve Company using the connected account. Minimum plan: Comp. |
| `companies.getLaborSettings` | `sevenshifts.api.companies.getLaborSettings` | `read` | Retrieve Labor Settings for the specified company. Minimum plan: Comp. |
| `companies.list` | `sevenshifts.api.companies.list` | `read` | List Companies using the connected account. Minimum plan: Comp. |
| `companies.listInactiveReasons` | `sevenshifts.api.companies.listInactiveReasons` | `read` | List Inactive Reasons for the specified company. Minimum plan: Comp. |
| `companies.update` | `sevenshifts.api.companies.update` | `destructive` | Update Company using the connected account. Minimum plan: Comp. |
| `dayParts.getSettings` | `sevenshifts.api.dayParts.getSettings` | `read` | Retrieve Day Part Settings for the specified company. Minimum plan: Entrée. |
| `departmentAssignments.create` | `sevenshifts.api.departmentAssignments.create` | `destructive` | Create Department Assignment for the specified company. Minimum plan: Entrée. |
| `departmentAssignments.delete` | `sevenshifts.api.departmentAssignments.delete` | `destructive` | Delete Department Assignment for the specified company. Minimum plan: Entrée. |
| `departmentAssignments.list` | `sevenshifts.api.departmentAssignments.list` | `read` | List Department Assignments for the specified company. Minimum plan: Entrée. |
| `departments.create` | `sevenshifts.api.departments.create` | `write` | Create Department for the specified company. Minimum plan: Comp. |
| `departments.delete` | `sevenshifts.api.departments.delete` | `destructive` | Delete Department for the specified company. Minimum plan: Comp. |
| `departments.get` | `sevenshifts.api.departments.get` | `read` | Retrieve Department for the specified company. Minimum plan: Comp. |
| `departments.list` | `sevenshifts.api.departments.list` | `read` | List Departments for the specified company. Minimum plan: Comp. |
| `departments.update` | `sevenshifts.api.departments.update` | `write` | Update Department for the specified company. Minimum plan: Comp. |
| `diningOptions.get` | `sevenshifts.api.diningOptions.get` | `read` | Retrieve a single dining option previously sent by your integration, by its external_id. Returns 404 if no match exists. |
| `diningOptions.list` | `sevenshifts.api.diningOptions.list` | `read` | List the dining options for this location, from any integration, in cursor-paginated pages. |
| `diningOptions.upsert` | `sevenshifts.api.diningOptions.upsert` | `write` | Create or update a dining option by its external_id. The request body contains a display name and an optional type. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the dining option to each location that uses it. |
| `employmentRecords.create` | `sevenshifts.api.employmentRecords.create` | `destructive` | Create a new employment record. |
| `employmentRecords.delete` | `sevenshifts.api.employmentRecords.delete` | `destructive` | Delete an employment record. |
| `employmentRecords.list` | `sevenshifts.api.employmentRecords.list` | `read` | Returns list of employment records for user. |
| `employmentRecords.update` | `sevenshifts.api.employmentRecords.update` | `destructive` | Updates user employment record. |
| `employmentRecords.upsertMany` | `sevenshifts.api.employmentRecords.upsertMany` | `destructive` | bulk create and update employment records. |
| `engagement.getOverview` | `sevenshifts.api.engagement.getOverview` | `read` | Retrieve Engagement Overview for the specified company. Minimum plan: The Works. |
| `events.create` | `sevenshifts.api.events.create` | `write` | Create Event for the specified company. Minimum plan: The Works. |
| `events.delete` | `sevenshifts.api.events.delete` | `destructive` | Delete Event for the specified company. Minimum plan: The Works. |
| `events.get` | `sevenshifts.api.events.get` | `read` | Retrieve Event for the specified company. Minimum plan: The Works. |
| `events.list` | `sevenshifts.api.events.list` | `read` | List Events for the specified company. Minimum plan: The Works. |
| `events.update` | `sevenshifts.api.events.update` | `write` | Update Event for the specified company. Minimum plan: The Works. |
| `externalUserMappings.create` | `sevenshifts.api.externalUserMappings.create` | `write` | Create External User Mapping for the specified company. Minimum plan: The Works / Pro. |
| `externalUserMappings.createMany` | `sevenshifts.api.externalUserMappings.createMany` | `write` | Create User External Mappings for the specified company. Minimum plan: The Works / Pro. |
| `externalUserMappings.delete` | `sevenshifts.api.externalUserMappings.delete` | `destructive` | Delete External User Mapping for the specified company. Minimum plan: The Works / Pro. |
| `externalUserMappings.get` | `sevenshifts.api.externalUserMappings.get` | `read` | Retrieve User External Mapping for the specified company. Minimum plan: The Works / Pro. |
| `externalUserMappings.list` | `sevenshifts.api.externalUserMappings.list` | `read` | List External User Mapping for the specified company. Minimum plan: The Works / Pro. |
| `externalUserMappings.update` | `sevenshifts.api.externalUserMappings.update` | `write` | Update External User Mappings for the specified company. Minimum plan: The Works / Pro. |
| `forecastIntervals.createMany` | `sevenshifts.api.forecastIntervals.createMany` | `destructive` | Overrides many project sales intervals of 15 minutes or 1 hour. (In Development). |
| `forecastIntervals.delete` | `sevenshifts.api.forecastIntervals.delete` | `destructive` | Syncs the overridden project sales interval of 15 minutes or 1 hour. |
| `forecastIntervals.upsert` | `sevenshifts.api.forecastIntervals.upsert` | `write` | Overrides the project sales interval of 15 minutes or 1 hour. |
| `forecastOverrides.create` | `sevenshifts.api.forecastOverrides.create` | `write` | Create Daily Projected Forecast Override for the specified company. Minimum plan: The Works. |
| `forecastOverrides.createMany` | `sevenshifts.api.forecastOverrides.createMany` | `destructive` | Create Daily Projected Forecast Overrides for the specified company. Minimum plan: The Works. |
| `forecastOverrides.delete` | `sevenshifts.api.forecastOverrides.delete` | `destructive` | Sync Daily Projected Forecast Override for the specified company. Minimum plan: The Works. |
| `identity.get` | `sevenshifts.api.identity.get` | `read` | Retrieve Identity using the connected account. Minimum plan: Comp. |
| `locationAssignments.create` | `sevenshifts.api.locationAssignments.create` | `destructive` | Create Location Assignments for the specified company. Minimum plan: Entrée. |
| `locationAssignments.delete` | `sevenshifts.api.locationAssignments.delete` | `destructive` | Delete Location Assignment for the specified company. Minimum plan: Entrée. |
| `locationAssignments.list` | `sevenshifts.api.locationAssignments.list` | `read` | List Location Assignments for the specified company. Minimum plan: Entrée. |
| `locations.create` | `sevenshifts.api.locations.create` | `destructive` | Create a location for the company. 7shifts can use the account’s default payment method unless a Stripe token is supplied. Minimum plan: Comp. |
| `locations.delete` | `sevenshifts.api.locations.delete` | `destructive` | Delete Location for the specified company. Minimum plan: Comp. |
| `locations.get` | `sevenshifts.api.locations.get` | `read` | Retrieve Location for the specified company. Minimum plan: Comp. |
| `locations.list` | `sevenshifts.api.locations.list` | `read` | List Locations for the specified company. Minimum plan: Comp. |
| `locations.update` | `sevenshifts.api.locations.update` | `write` | Update Location for the specified company. Minimum plan: Comp. |
| `logBookCategories.create` | `sevenshifts.api.logBookCategories.create` | `destructive` | Create Log Book Category for the specified company. Minimum plan: The Works / Pro. |
| `logBookCategories.delete` | `sevenshifts.api.logBookCategories.delete` | `destructive` | Delete Log Book Category for the specified company. Minimum plan: The Works / Pro. |
| `logBookCategories.list` | `sevenshifts.api.logBookCategories.list` | `read` | List Log Book Categories for the specified company. Minimum plan: The Works. |
| `logBookCategories.update` | `sevenshifts.api.logBookCategories.update` | `destructive` | Update Log Book Category for the specified company. Minimum plan: The Works / Pro. |
| `logBookComments.create` | `sevenshifts.api.logBookComments.create` | `write` | Create Log Book Comment for the specified company. Minimum plan: The Works / Pro. |
| `logBookComments.delete` | `sevenshifts.api.logBookComments.delete` | `destructive` | Delete Log Book Comment for the specified company. Minimum plan: The Works / Pro. |
| `logBookComments.get` | `sevenshifts.api.logBookComments.get` | `read` | Retrieve Log Book Comment for the specified company. Minimum plan: The Works / Pro. |
| `logBookComments.list` | `sevenshifts.api.logBookComments.list` | `read` | List Log Book Comments for the specified company. Minimum plan: The Works / Pro. |
| `logBookPosts.create` | `sevenshifts.api.logBookPosts.create` | `write` | Create Log Book Post for the specified company. Minimum plan: The Works / Pro. |
| `logBookPosts.delete` | `sevenshifts.api.logBookPosts.delete` | `destructive` | Delete Log Book Post for the specified company. Minimum plan: The Works / Pro. |
| `logBookPosts.get` | `sevenshifts.api.logBookPosts.get` | `read` | Retrieve Log Book Post for the specified company. Minimum plan: The Works / Pro. |
| `logBookPosts.list` | `sevenshifts.api.logBookPosts.list` | `read` | List Log Book Posts for the specified company. Minimum plan: The Works / Pro. |
| `orders.delete` | `sevenshifts.api.orders.delete` | `destructive` | Delete an order and its payments and line items. The records are kept with a status of deleted and are excluded from sales totals. |
| `orders.get` | `sevenshifts.api.orders.get` | `read` | Retrieve a single order previously sent by your integration, including its payments and line items. Returns 404 if no match exists. |
| `orders.list` | `sevenshifts.api.orders.list` | `read` | List the orders for this location, from any integration, including their payments and line items. The order_date range is always bounded to the last 90 days, regardless of any other filters supplied. |
| `orders.upsert` | `sevenshifts.api.orders.upsert` | `destructive` | Create or fully replace an order and its payments and line items. The request body is the complete order: any payments or line items left out are removed. Returns 200 for both create and update, with the saved order and a warnings array for any references that could not be resolved. The first order sent for a location sets that location's cutover date from its order_date, and the cutover date cannot be changed afterwards. Orders dated before the cutover date are not readable, so send historical orders oldest first. |
| `payrollPeriods.get` | `sevenshifts.api.payrollPeriods.get` | `read` | Retrieve Payroll Period for the specified company. |
| `payrollPeriods.list` | `sevenshifts.api.payrollPeriods.list` | `read` | List Payroll Periods using the connected account. |
| `reports.getDailySalesAndLabor` | `sevenshifts.api.reports.getDailySalesAndLabor` | `read` | Retrieve Daily Sales and Labor using the connected account. Minimum plan: The Works. |
| `reports.getDailyStats` | `sevenshifts.api.reports.getDailyStats` | `read` | Retrieve Daily Stats for the specified company. Minimum plan: The Works. |
| `reports.getHoursAndWages` | `sevenshifts.api.reports.getHoursAndWages` | `read` | Retrieve Worked Hours and Wages using the connected account. Minimum plan: The Works. |
| `revenueCenters.get` | `sevenshifts.api.revenueCenters.get` | `read` | Retrieve a single revenue center previously sent by your integration, by its external_id. Returns 404 if no match exists. |
| `revenueCenters.list` | `sevenshifts.api.revenueCenters.list` | `read` | List the revenue centers for this location, from any integration, in cursor-paginated pages. |
| `revenueCenters.upsert` | `sevenshifts.api.revenueCenters.upsert` | `write` | Create or update a revenue center by its external_id. The request body contains a display name. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the revenue center to each location that uses it. |
| `roleAssignments.create` | `sevenshifts.api.roleAssignments.create` | `destructive` | Create Role Assignment for the specified company. Minimum plan: Entrée. |
| `roleAssignments.createMany` | `sevenshifts.api.roleAssignments.createMany` | `destructive` | Create Many Role Assignments for the specified company. Minimum plan: Entrée. |
| `roleAssignments.delete` | `sevenshifts.api.roleAssignments.delete` | `destructive` | Delete Role Assignment for the specified company. Minimum plan: Entrée. |
| `roleAssignments.list` | `sevenshifts.api.roleAssignments.list` | `read` | List Role Assignments for the specified company. Minimum plan: Entrée. |
| `roleAssignments.update` | `sevenshifts.api.roleAssignments.update` | `destructive` | Update Role Assignment for the specified company. Minimum plan: Entrée. |
| `roles.create` | `sevenshifts.api.roles.create` | `write` | Create Role for the specified company. Minimum plan: Entrée. |
| `roles.delete` | `sevenshifts.api.roles.delete` | `destructive` | Delete Role for the specified company. Minimum plan: Entrée. |
| `roles.get` | `sevenshifts.api.roles.get` | `read` | Retrieve Role for the specified company. Minimum plan: Entrée. |
| `roles.list` | `sevenshifts.api.roles.list` | `read` | List Roles for the specified company. Minimum plan: Entrée. |
| `roles.update` | `sevenshifts.api.roles.update` | `write` | Update Role for the specified company. Minimum plan: Entrée. |
| `salesCategories.get` | `sevenshifts.api.salesCategories.get` | `read` | Retrieve a single sales category previously sent by your integration, by its external_id. Returns 404 if no match exists. |
| `salesCategories.list` | `sevenshifts.api.salesCategories.list` | `read` | List the sales categories for this location, from any integration, in cursor-paginated pages. |
| `salesCategories.upsert` | `sevenshifts.api.salesCategories.upsert` | `write` | Create or update a sales category by its external_id. The request body contains a display name. Sending the same request again has no further effect, and the endpoint returns 200 for both create and update. External IDs are scoped to a location, so send the sales category to each location that uses it. |
| `scheduledShifts.list` | `sevenshifts.api.scheduledShifts.list` | `read` | List Scheduled Shifts for the specified company. Minimum plan: The Works. |
| `shiftFeedback.list` | `sevenshifts.api.shiftFeedback.list` | `read` | List Shift Feedback for the specified company. Minimum plan: The Works. |
| `shifts.create` | `sevenshifts.api.shifts.create` | `destructive` | Create Shift for the specified company. Minimum plan: The Works. |
| `shifts.delete` | `sevenshifts.api.shifts.delete` | `destructive` | Delete Shift for the specified company. Minimum plan: The Works. |
| `shifts.get` | `sevenshifts.api.shifts.get` | `read` | Retrieve Shift for the specified company. Minimum plan: The Works. |
| `shifts.list` | `sevenshifts.api.shifts.list` | `read` | List Shifts for the specified company. Minimum plan: The Works. |
| `shifts.update` | `sevenshifts.api.shifts.update` | `destructive` | Update Shift for the specified company. Minimum plan: The Works. |
| `status.update` | `sevenshifts.api.status.update` | `write` | Update Availability Status for the specified company. Minimum plan: The Works. |
| `taskLists.get` | `sevenshifts.api.taskLists.get` | `read` | Retrieve Task List for the specified company. Minimum plan: The Works. |
| `taskLists.getDailySummary` | `sevenshifts.api.taskLists.getDailySummary` | `read` | List Task List Daily Summary for the specified company. Minimum plan: The Works. |
| `taskLists.list` | `sevenshifts.api.taskLists.list` | `read` | List Task Lists for the specified company. Minimum plan: The Works. |
| `taskListTemplates.create` | `sevenshifts.api.taskListTemplates.create` | `write` | Create Task List Template for the specified company. Minimum plan: The Works. |
| `taskListTemplates.delete` | `sevenshifts.api.taskListTemplates.delete` | `destructive` | Delete Task List Template for the specified company. Minimum plan: The Works. |
| `taskListTemplates.get` | `sevenshifts.api.taskListTemplates.get` | `read` | Retrieve Task List Template for the specified company. Minimum plan: The Works. |
| `taskListTemplates.list` | `sevenshifts.api.taskListTemplates.list` | `read` | List Task List Templates for the specified company. Minimum plan: The Works. |
| `taskListTemplates.update` | `sevenshifts.api.taskListTemplates.update` | `write` | Update Task List Template for the specified company. Minimum plan: The Works. |
| `taskManagementSettings.get` | `sevenshifts.api.taskManagementSettings.get` | `read` | Retrieve Task Management Settings for the specified company. Minimum plan: The Works. |
| `tasks.clear` | `sevenshifts.api.tasks.clear` | `destructive` | Clear Task for the specified company. Minimum plan: The Works. |
| `tasks.complete` | `sevenshifts.api.tasks.complete` | `write` | Complete Task for the specified company. Minimum plan: The Works. |
| `taskTags.create` | `sevenshifts.api.taskTags.create` | `write` | Create Task Tags for the specified company. Minimum plan: The Works. |
| `taskTags.deleteMany` | `sevenshifts.api.taskTags.deleteMany` | `destructive` | Delete Task Tags for the specified company. Minimum plan: The Works. |
| `timeOff.approve` | `sevenshifts.api.timeOff.approve` | `destructive` | Approve Time Off Request using the connected account. Minimum plan: The Works. |
| `timeOff.create` | `sevenshifts.api.timeOff.create` | `destructive` | Create Time Off using the connected account. Minimum plan: The Works. |
| `timeOff.decline` | `sevenshifts.api.timeOff.decline` | `destructive` | Decline Time Off Request using the connected account. Minimum plan: The Works. |
| `timeOff.delete` | `sevenshifts.api.timeOff.delete` | `destructive` | Delete Time Off using the connected account. Minimum plan: The Works. |
| `timeOff.get` | `sevenshifts.api.timeOff.get` | `read` | Retrieve Time Off using the connected account. Minimum plan: The Works. |
| `timeOff.getTotalHours` | `sevenshifts.api.timeOff.getTotalHours` | `read` | Retrieve Time Off Hours using the connected account. Minimum plan: The Works. |
| `timeOff.list` | `sevenshifts.api.timeOff.list` | `read` | List Time Off using the connected account. Minimum plan: The Works. |
| `timeOff.update` | `sevenshifts.api.timeOff.update` | `destructive` | Update Time Off using the connected account. Minimum plan: The Works. |
| `timeOffSettings.get` | `sevenshifts.api.timeOffSettings.get` | `read` | Retrieve Time Off Settings for the specified company. Minimum plan: The Works. |
| `timeOffSettings.update` | `sevenshifts.api.timeOffSettings.update` | `destructive` | Create Time Off Settings for the specified company. Minimum plan: The Works. |
| `timePunches.create` | `sevenshifts.api.timePunches.create` | `destructive` | Create Time Punch for the specified company. Minimum plan: Entrée. |
| `timePunches.delete` | `sevenshifts.api.timePunches.delete` | `destructive` | Delete Time Punch for the specified company. Minimum plan: Entrée. |
| `timePunches.get` | `sevenshifts.api.timePunches.get` | `read` | Retrieve Time Punch for the specified company. Minimum plan: Entrée. |
| `timePunches.list` | `sevenshifts.api.timePunches.list` | `read` | List Time Punches for the specified company. Minimum plan: Entrée. |
| `timePunches.update` | `sevenshifts.api.timePunches.update` | `destructive` | Update Time Punch for the specified company. Minimum plan: Entrée. |
| `tipPoolEntries.get` | `sevenshifts.api.tipPoolEntries.get` | `read` | Retrieve Tip Pool Manual Entries for the specified company. Minimum plan: Entrée. |
| `tipPoolEntries.update` | `sevenshifts.api.tipPoolEntries.update` | `destructive` | Update Tip Pool Manual Entries for the specified company. Minimum plan: Entrée. |
| `tipPools.getDetails` | `sevenshifts.api.tipPools.getDetails` | `read` | Retrieve Tip Pool Detailed Report for the specified company. Minimum plan: Entrée. |
| `tipPools.getSummary` | `sevenshifts.api.tipPools.getSummary` | `read` | Retrieve Tip Pool Summary Report for the specified company. Minimum plan: Entrée. |
| `tipPools.listSettings` | `sevenshifts.api.tipPools.listSettings` | `read` | Retrieve Tip Pool Settings for the specified company. Minimum plan: Entrée. |
| `userContacts.get` | `sevenshifts.api.userContacts.get` | `read` | Retrieve User Contact for the specified company. |
| `userContacts.list` | `sevenshifts.api.userContacts.list` | `read` | List User Contacts for the specified company. |
| `users.create` | `sevenshifts.api.users.create` | `destructive` | Create User for the specified company. Minimum plan: Entrée. |
| `users.createMany` | `sevenshifts.api.users.createMany` | `destructive` | Create Many Users for the specified company. Minimum plan: Entrée. |
| `users.deactivate` | `sevenshifts.api.users.deactivate` | `destructive` | Deactivate User for the specified company. Minimum plan: Entrée. |
| `users.get` | `sevenshifts.api.users.get` | `read` | Retrieve User for the specified company. Minimum plan: Entrée. |
| `users.list` | `sevenshifts.api.users.list` | `read` | List Users for the specified company. Minimum plan: Entrée. |
| `users.listAuthorizedLocations` | `sevenshifts.api.users.listAuthorizedLocations` | `read` | List User Authorized Locations for the specified company. Minimum plan: Entrée. |
| `users.update` | `sevenshifts.api.users.update` | `destructive` | Update User for the specified company. Minimum plan: Entrée. |
| `wages.create` | `sevenshifts.api.wages.create` | `destructive` | Create User Wage for the specified company. Minimum plan: Entrée. |
| `wages.list` | `sevenshifts.api.wages.list` | `read` | List User Wages for the specified company. Minimum plan: Entrée. |
| `webhooks.create` | `sevenshifts.api.webhooks.create` | `destructive` | Create Webhook for the specified company. Minimum plan: Gourmet. |
| `webhooks.delete` | `sevenshifts.api.webhooks.delete` | `destructive` | Delete Webhook for the specified company. Minimum plan: Gourmet. |
| `webhooks.list` | `sevenshifts.api.webhooks.list` | `read` | List Webhooks for the specified company. Minimum plan: Gourmet. |
| `webhooks.sendTest` | `sevenshifts.api.webhooks.sendTest` | `destructive` | Test Webhook Notification for the specified company. Minimum plan: Gourmet. |
| `webhooks.update` | `sevenshifts.api.webhooks.update` | `destructive` | Update Webhook for the specified company. Minimum plan: Gourmet. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sevenshifts

## License

Apache-2.0
