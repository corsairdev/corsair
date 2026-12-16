# @corsair-dev/tsheets

Track time, manage jobs and staff schedules, and read QuickBooks Time reports using the TSheets API.

## Install

```bash
pnpm add @corsair-dev/tsheets
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `currentUser.get` | `tsheets.api.currentUser.get` | `read` | Retrieves the user object for the currently authenticated user. This is the user that authenticated to TSheets during the OAuth2 authentication process. |
| `customFieldItemFilters.create` | `tsheets.api.customFieldItemFilters.create` | `write` | Add one or more customfielditemfilters. Inspect the per-item status before retrying a batch. |
| `customFieldItemFilters.list` | `tsheets.api.customFieldItemFilters.list` | `read` | Retrieves a list of all `customfielditem_filters` associated with a jobcode, user, or group with options to narrow down the results. Increment page while more is true. |
| `customFieldItemFilters.update` | `tsheets.api.customFieldItemFilters.update` | `write` | Edit one or more customfielditemfilters. Inspect the per-item status before retrying a batch. |
| `customFieldItemJobcodeFilters.list` | `tsheets.api.customFieldItemJobcodeFilters.list` | `read` | Retrieves a list of all customfielditem filters associated with a jobcode with options to narrow down the results. Increment page while more is true. |
| `customFieldItems.create` | `tsheets.api.customFieldItems.create` | `write` | Add one or more customfielditems to a customfield. Inspect the per-item status before retrying a batch. |
| `customFieldItems.list` | `tsheets.api.customFieldItems.list` | `read` | Retrieves a list of all customfielditems associated with a customfield, with optional filters to narrow down the results. Increment page while more is true. |
| `customFieldItems.update` | `tsheets.api.customFieldItems.update` | `write` | Edit one or more customfielditems for a customfield. Inspect the per-item status before retrying a batch. |
| `customFieldItemUserFilters.list` | `tsheets.api.customFieldItemUserFilters.list` | `read` | Retrieves a list of all customfielditem filters associated with a user or group with options to narrow down the results. Increment page while more is true. |
| `customFields.create` | `tsheets.api.customFields.create` | `write` | Add one or more customfields. Inspect the per-item status before retrying a batch. |
| `customFields.list` | `tsheets.api.customFields.list` | `read` | Retrieves a list of all customfields associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `customFields.update` | `tsheets.api.customFields.update` | `write` | Edit one or more customfields. Inspect the per-item status before retrying a batch. |
| `deletedTimesheets.list` | `tsheets.api.deletedTimesheets.list` | `read` | Gets deleted timesheets records. Increment page while more is true. |
| `effectiveSettings.list` | `tsheets.api.effectiveSettings.list` | `read` | Retrieves a list of all effective settings associated with a single user, with optional filters to narrow down the results. |
| `estimateItems.create` | `tsheets.api.estimateItems.create` | `write` | Add one or more estimate items to your company. Inspect the per-item status before retrying a batch. |
| `estimateItems.list` | `tsheets.api.estimateItems.list` | `read` | Retrieves a list of all estimate items associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `estimateItems.update` | `tsheets.api.estimateItems.update` | `write` | Edit one or more estimate items in your company. Inspect the per-item status before retrying a batch. |
| `estimates.create` | `tsheets.api.estimates.create` | `write` | Create one or more TSheets Estimates. Inspect the per-item status before retrying a batch. |
| `estimates.list` | `tsheets.api.estimates.list` | `read` | Retrieves a list of estimates, with optional filters to narrow down the results. Increment page while more is true. |
| `estimates.update` | `tsheets.api.estimates.update` | `write` | Edit one or more TSheets Estimates. Inspect the per-item status before retrying a batch. |
| `files.delete` | `tsheets.api.files.delete` | `destructive` | Delete one or more files. Inspect the per-item status before retrying a batch. |
| `files.list` | `tsheets.api.files.list` | `read` | Retrieves a list of all uploaded files, with optional filters to narrow down the results. Increment page while more is true. |
| `files.update` | `tsheets.api.files.update` | `write` | Update Files. Inspect the per-item status before retrying a batch. |
| `geofenceConfigs.list` | `tsheets.api.geofenceConfigs.list` | `read` | Retrieves a list of all geofence configs, with optional filters to narrow down the results. Increment page while more is true. |
| `groups.create` | `tsheets.api.groups.create` | `write` | Add one or more groups to your company. Inspect the per-item status before retrying a batch. |
| `groups.list` | `tsheets.api.groups.list` | `read` | Retrieves a list of all groups associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `groups.update` | `tsheets.api.groups.update` | `write` | Edit one or more groups in your company. Inspect the per-item status before retrying a batch. |
| `invitations.create` | `tsheets.api.invitations.create` | `destructive` | Invite one or more users to your company. Inspect the per-item status before retrying a batch. |
| `jobcodeAssignments.create` | `tsheets.api.jobcodeAssignments.create` | `write` | Add one or more jobcode assignments to a user. Inspect the per-item status before retrying a batch. |
| `jobcodeAssignments.delete` | `tsheets.api.jobcodeAssignments.delete` | `destructive` | Delete one or more jobcode assignments for a user. Inspect the per-item status before retrying a batch. |
| `jobcodeAssignments.list` | `tsheets.api.jobcodeAssignments.list` | `read` | Retrieves a list of all jobcode assignments associated with users, with optional filters to narrow down the results. Note that jobcodes with the property `assigned_to_all` set to _true_ will always be considered assigned to any given user. `assigned_to_all` jobcode assignments are indicated by a `user_id` value of _0_ in the results. Also note that only active jobcodes will be considered assigned, as once a jobcode is archived, it is no longer available for selection for time entry. Increment page while more is true. |
| `jobcodes.create` | `tsheets.api.jobcodes.create` | `destructive` | Add one or more jobcodes to your company. Inspect the per-item status before retrying a batch. |
| `jobcodes.list` | `tsheets.api.jobcodes.list` | `read` | Retrieves a list of all jobcodes associated with your company, with optional filters to narrow down the results. For a more efficient way of retrieving jobcodes assigned to a _specific user_, please see the Jobcode Assignments endpoint. Increment page while more is true. |
| `jobcodes.update` | `tsheets.api.jobcodes.update` | `destructive` | Edit one or more jobcodes in your company. Inspect the per-item status before retrying a batch. |
| `lastModified.list` | `tsheets.api.lastModified.list` | `read` | Retrieves a list of `last_modified` timestamps associated with each requested API endpoint. This is especially useful because you can see, with just one request, what endpoints may need to be queried to get changes since the last time you connected to the API. |
| `locationMaps.list` | `tsheets.api.locationMaps.list` | `read` | Retrieves a list of all locations maps associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `locations.create` | `tsheets.api.locations.create` | `write` | Add one or more locations to your company. Inspect the per-item status before retrying a batch. |
| `locations.list` | `tsheets.api.locations.list` | `read` | Retrieves a list of all locations associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `locations.update` | `tsheets.api.locations.update` | `write` | Edit one or more locations in your company. Inspect the per-item status before retrying a batch. |
| `managedClients.list` | `tsheets.api.managedClients.list` | `read` | Retrieves a list of managed clients available from your account. Increment page while more is true. |
| `notifications.create` | `tsheets.api.notifications.create` | `destructive` | Add one or more notifications. Inspect the per-item status before retrying a batch. |
| `notifications.delete` | `tsheets.api.notifications.delete` | `destructive` | Delete one or more notifications in your company. Inspect the per-item status before retrying a batch. |
| `notifications.list` | `tsheets.api.notifications.list` | `read` | Retrieves a list of notifications associated with your company, with filters to narrow down the results. Increment page while more is true. |
| `projectActivities.list` | `tsheets.api.projectActivities.list` | `read` | Retrieves a list of all project activities associated with a project, with optional filters to narrow down the results. Supply at least one of project_id, ids. Increment page while more is true. |
| `projectActivityReadTimes.create` | `tsheets.api.projectActivityReadTimes.create` | `write` | Update the last read time for one or more projects. Inspect the per-item status before retrying a batch. |
| `projectActivityReadTimes.list` | `tsheets.api.projectActivityReadTimes.list` | `read` | Retrieves the project_activity_read_time associated with a project, with optional filters to narrow down the results. Increment page while more is true. |
| `projectActivityReadTimes.update` | `tsheets.api.projectActivityReadTimes.update` | `write` | Update the last read time for one or more projects. Inspect the per-item status before retrying a batch. |
| `projectActivityReplies.create` | `tsheets.api.projectActivityReplies.create` | `write` | Create one or more replies to associate with a given project activity. Inspect the per-item status before retrying a batch. |
| `projectActivityReplies.list` | `tsheets.api.projectActivityReplies.list` | `read` | Retrieves a list of all project activity replies associated with a project, with optional filters to narrow down the results. Increment page while more is true. |
| `projectActivityReplies.update` | `tsheets.api.projectActivityReplies.update` | `write` | Update one or more replies to associate with a given project. Inspect the per-item status before retrying a batch. |
| `projectNotes.create` | `tsheets.api.projectNotes.create` | `write` | Create one or more notes to associate with a given project. Inspect the per-item status before retrying a batch. |
| `projectNotes.list` | `tsheets.api.projectNotes.list` | `read` | Retrieves a list of all project notes associated with a project, with optional filters to narrow down the results. Increment page while more is true. |
| `projectNotes.update` | `tsheets.api.projectNotes.update` | `write` | Update one or more notes to associate with a given project. Inspect the per-item status before retrying a batch. |
| `projects.create` | `tsheets.api.projects.create` | `write` | Create one or more TSheets Projects. Inspect the per-item status before retrying a batch. |
| `projects.list` | `tsheets.api.projects.list` | `read` | Retrieves a list of projects, with optional filters to narrow down the results. |
| `projects.update` | `tsheets.api.projects.update` | `write` | Edit one or more TSheets Projects. Inspect the per-item status before retrying a batch. |
| `reminders.create` | `tsheets.api.reminders.create` | `destructive` | Add one or more user-specific or company-wide reminders. Inspect the per-item status before retrying a batch. |
| `reminders.list` | `tsheets.api.reminders.list` | `read` | Retrieves a list of reminders associated with your employees or company, with filters to narrow down the results. |
| `reminders.update` | `tsheets.api.reminders.update` | `destructive` | Edit one or more reminders for employees within your company. Inspect the per-item status before retrying a batch. |
| `reports.currentTotals` | `tsheets.api.reports.currentTotals` | `read` | Retrieves a snapshot report for the current totals (shift and day) along with additional information provided for those who are currently on the clock. |
| `reports.payroll` | `tsheets.api.reports.payroll` | `read` | Retrieves a payroll report associated with a timeframe, with filters to narrow down the results. |
| `reports.payrollByJobcode` | `tsheets.api.reports.payrollByJobcode` | `read` | Retrieves a payroll report, broken down by jobcode, with filters to narrow down the results. |
| `reports.project` | `tsheets.api.reports.project` | `read` | Retrieves a project report, with filters to narrow down the results. |
| `reports.projectEstimate` | `tsheets.api.reports.projectEstimate` | `read` | Retrieves a project estimate report, with filters to narrow down the results. |
| `reports.projectEstimateDetail` | `tsheets.api.reports.projectEstimateDetail` | `read` | Retrieves a project estimate detail report, with filters to narrow down the results. |
| `scheduleCalendars.list` | `tsheets.api.scheduleCalendars.list` | `read` | Retrieves a list of schedule calendars associated with your employees, with filters to narrow down the results. Increment page while more is true. |
| `scheduleEvents.create` | `tsheets.api.scheduleEvents.create` | `destructive` | Add one or more schedule events. Inspect the per-item status before retrying a batch. |
| `scheduleEvents.list` | `tsheets.api.scheduleEvents.list` | `read` | Retrieves a list of schedule events associated with your employees, with filters to narrow down the results. Increment page while more is true. |
| `scheduleEvents.update` | `tsheets.api.scheduleEvents.update` | `destructive` | Edit one or more schedule events. Inspect the per-item status before retrying a batch. |
| `timeOffRequestEntries.create` | `tsheets.api.timeOffRequestEntries.create` | `destructive` | Add one or more time off request entries. Inspect the per-item status before retrying a batch. |
| `timeOffRequestEntries.list` | `tsheets.api.timeOffRequestEntries.list` | `read` | Retrieves a list of time off request entries associated with your company, with filters to narrow down the results. Increment page while more is true. |
| `timeOffRequestEntries.update` | `tsheets.api.timeOffRequestEntries.update` | `destructive` | Edit one or more time off request entries. Inspect the per-item status before retrying a batch. |
| `timeOffRequests.create` | `tsheets.api.timeOffRequests.create` | `destructive` | Add one or more time off requests. Inspect the per-item status before retrying a batch. |
| `timeOffRequests.list` | `tsheets.api.timeOffRequests.list` | `read` | Retrieves a list of time off requests associated with your company, with filters to narrow down the results. Increment page while more is true. |
| `timeOffRequests.update` | `tsheets.api.timeOffRequests.update` | `destructive` | Edit one or more time off requests. Inspect the per-item status before retrying a batch. |
| `timesheets.create` | `tsheets.api.timesheets.create` | `destructive` | Add one or more timesheets to your company. Inspect the per-item status before retrying a batch. |
| `timesheets.delete` | `tsheets.api.timesheets.delete` | `destructive` | Delete one or more timesheets in your company. Inspect the per-item status before retrying a batch. |
| `timesheets.list` | `tsheets.api.timesheets.list` | `read` | Retrieves a list of all timesheets associated with your company, with filters to narrow down the results. Supply at least one of ids, start_date, modified_before, modified_since. Increment page while more is true. |
| `timesheets.update` | `tsheets.api.timesheets.update` | `destructive` | Edit one or more timesheets in your company. Inspect the per-item status before retrying a batch. |
| `users.create` | `tsheets.api.users.create` | `destructive` | Add one or more users to your company. Inspect the per-item status before retrying a batch. |
| `users.list` | `tsheets.api.users.list` | `read` | Retrieves a list of all users associated with your company, with optional filters to narrow down the results. Increment page while more is true. |
| `users.update` | `tsheets.api.users.update` | `destructive` | Edit one or more users in your company. The batch of user updates is passed as a JSON string in the body of the HTTP request. If the value passed in is the same as it was previously, or if a particular property is not passed in at all, it will be ignored. Inspect the per-item status before retrying a batch. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tsheets

## License

Apache-2.0
