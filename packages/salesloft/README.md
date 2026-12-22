# @corsair-dev/salesloft

Work with Salesloft people, accounts, cadences, calls, emails, tasks, meetings and conversations (206 operations).

## Install

```bash
pnpm add @corsair-dev/salesloft
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `salesloft.api.accounts.create` | `destructive` | Creates an account. "domain" must be unique on the current team. Can lift an opt-out: `do_not_contact: false` lets reps contact the account's people and add them to cadences again. |
| `accounts.delete` | `salesloft.api.accounts.delete` | `destructive` | Deletes an account. This operation is not reversible without contacting support. This operation can be called multiple times successfully. Deleting an account will remove all connected people from that account. |
| `accounts.get` | `salesloft.api.accounts.get` | `read` | Fetches an account, by ID only. |
| `accounts.list` | `salesloft.api.accounts.list` | `read` | Fetches multiple account records. |
| `accounts.listTypes` | `salesloft.api.accounts.listTypes` | `read` | Fetches distinct account types for the team to be used in filter selections. Returns an array of unique account type values that exist in the team's companies. This endpoint respects user permissions and only returns account types from companies the authenticated user has read access to. System requests are not supported. Pagination is not supported; all account types are returned in a single response. |
| `accounts.update` | `salesloft.api.accounts.update` | `destructive` | Updates an account. "domain" must be unique on the current team. Sending `tags` replaces all of the account's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps contact the account's people and add them to cadences again. |
| `accounts.upsert` | `salesloft.api.accounts.upsert` | `destructive` | Upserts an account record. The upsert_key dictates how the upsert will be performed. The create and update behavior is exactly the same as the individual create and update endpoints. Sending `tags` replaces all of the account's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps contact the account's people and add them to cadences again. |
| `accountStages.get` | `salesloft.api.accountStages.get` | `read` | Fetches an account stage, by ID only. |
| `accountStages.list` | `salesloft.api.accountStages.list` | `read` | Fetches multiple account stage records. |
| `accountTeamMemberRoles.list` | `salesloft.api.accountTeamMemberRoles.list` | `read` | Fetches multiple CRM Account Team Member Role records. |
| `accountTiers.get` | `salesloft.api.accountTiers.get` | `read` | Fetches an account tier, by ID only. |
| `accountTiers.list` | `salesloft.api.accountTiers.list` | `read` | Fetches multiple account tier records. |
| `actions.get` | `salesloft.api.actions.get` | `read` | Fetches an action, by ID only. This endpoint will only return actions that are in_progress or pending_activity. Once an action is complete, the request for that action will return a 404 status code. |
| `actions.list` | `salesloft.api.actions.list` | `read` | Fetches multiple action records. Only actions that are currently "in_progess" will be returned by this endpoint. If the requester is not an admin, this endpoint will only return actions belonging to the requester. If the request is an admin, this endpoint will return actions for the entire team. Additionaly, an admin may use the user_guid parameter to request actions that belong to specific users on the team. |
| `activities.completeAction` | `salesloft.api.activities.completeAction` | `destructive` | Creates an activity. An activity will mark the associated action as completed. Currently, only certain action types can have an activity explicitly created for them. Completing a cadence action moves the person to the next step, which can send an automated email. |
| `activityHistories.list` | `salesloft.api.activityHistories.list` | `read` | Fetches all of the customer's past activities for your application. Returns all the Activities that are found on the Salesloft Activity Feed. |
| `auditReports.create` | `salesloft.api.auditReports.create` | `destructive` | Creates a request for a new audit report. With `email_notification: true` Salesloft emails the user when the report is ready. |
| `auditReports.get` | `salesloft.api.auditReports.get` | `destructive` | Fetch an audit report by ID. Answers the report's download URL ("The download url from aws"), which works for anyone holding it until it expires. |
| `auditReports.list` | `salesloft.api.auditReports.list` | `read` | Returns all reports that have been requested by user's tenant_id, paged by 25 records. |
| `bulkJobs.addJobData` | `salesloft.api.bulkJobs.addJobData` | `write` | Upload job data for the specified bulk job. Upload an array of objects, where element contains the parameters necessary to execute the individual calls. Each call to this endpoint can handle up to 5,000 records at a time. There is no limit to how many times you can create job data for a given bulk job. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). |
| `bulkJobs.cancel` | `salesloft.api.bulkJobs.cancel` | `destructive` | Cancels a bulk job and marks all pending records as cancelled. Cannot cancel jobs that are already completed. For additional information on bulk jobs, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). Cancels every pending record of the bulk job. |
| `bulkJobs.create` | `salesloft.api.bulkJobs.create` | `write` | Creates a bulk job. The type of the bulk job must be included when created. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). |
| `bulkJobs.get` | `salesloft.api.bulkJobs.get` | `read` | Fetches a bulk job, by ID only. |
| `bulkJobs.list` | `salesloft.api.bulkJobs.list` | `read` | Fetches multiple bulk job records. |
| `bulkJobs.listJobData` | `salesloft.api.bulkJobs.listJobData` | `read` | Fetches multiple job data records for a given bulk job. Pagination is not supported, but cursor based polling is via use of the `id[gt]` filter. Pass the last id seen (i.e. `id[gt]=1234`) in order to get the next batch of records. |
| `bulkJobs.listResults` | `salesloft.api.bulkJobs.listResults` | `read` | Fetches multiple job data records for a completed bulk job. Note that until a bulk job's state is set to `done` the returned `data` will be an empty array. Pagination is not supported, but cursor based polling is via use of the `id[gt]` filter. Pass the last id seen (i.e. `id[gt]=1234`) in order to get the next batch of records. |
| `bulkJobs.update` | `salesloft.api.bulkJobs.update` | `destructive` | Updates a bulk job's name and / or marks a bulk job as 'ready_to_execute'. May only be updated if the bulk job is still in an "open" state. For additional information on creating bulk jobs, the types of supported bulk jobs, and examples of the bulk job flow, visit the bulk job details page (https://developers.salesloft.com/docs/platform/bulk-jobs). Marking the job ready_to_execute runs every uploaded record (upserts that overwrite people and accounts). |
| `cadenceCollections.emailExport` | `salesloft.api.cadenceCollections.emailExport` | `destructive` | Puts in a request to generate a cadence collection export download. The request will be processed asynchronously and the download will be sent to the user via email. The cadence collections that will be included in the export are determined by the filters provided in the request. Salesloft builds the export in the background and emails it to the user. |
| `cadenceCollections.get` | `salesloft.api.cadenceCollections.get` | `read` | Fetches a single cadence collection by ID. This endpoint is useful for preselecting a collection in cadence create and edit pages. |
| `cadenceCollections.getExport` | `salesloft.api.cadenceCollections.getExport` | `read` | Exports a cadence collection as JSON. |
| `cadenceCollections.import` | `salesloft.api.cadenceCollections.import` | `write` | New cadence collections can be created from JSON settings. The import format mirrors the cadence collection export format. Requires team admin access. |
| `cadenceCollections.list` | `salesloft.api.cadenceCollections.list` | `read` | Fetches multiple cadence collection records. |
| `cadenceMemberships.bulkCreate` | `salesloft.api.cadenceMemberships.bulkCreate` | `destructive` | Adds multiple people to a cadence. The people are specified in the form of a listing filter. Any person record that matches the specified filter must be allowed to be added to the cadence, otherwise, it will be ignored on the request execution. The requirements for the cadence are the same as for the "Create a cadence membership" operation. The people filter uses the same parameters and options as in the "List people" operation. Please refer to the corresponding documentation for the details. Adds every person the filter matches to the cadence, which starts its automated emails and steps. |
| `cadenceMemberships.create` | `salesloft.api.cadenceMemberships.create` | `destructive` | Adds a person to a cadence. person_id and cadence_id are required, and must be visible to the authenticated user. user_id will default to the authenticated user, but can be set to any visible user on the authenticated team. A person cannot be added to a cadence on behalf of a teammate unless the cadence is a team cadence, the cadence is owned by the teammate, or the teammate has the Personal Cadence Admin permission. Adding a person to a cadence starts its automated emails and steps. |
| `cadenceMemberships.delete` | `salesloft.api.cadenceMemberships.delete` | `destructive` | Removes a person from a cadence (the cadence membership): the cadence sends them no further steps. |
| `cadenceMemberships.get` | `salesloft.api.cadenceMemberships.get` | `read` | Fetches a cadence membership, by ID only. |
| `cadenceMemberships.list` | `salesloft.api.cadenceMemberships.list` | `read` | Fetches multiple cadence membership records. A cadence membership is the association between a person and their current and historical time on a cadence. Cadence membership records are mutable and change over time. If a person is added to a cadence and re-added to the same cadence in the future, there is a single membership record. |
| `cadences.activate` | `salesloft.api.cadences.activate` | `destructive` | Transitions a draft cadence to active. Returns an error if the team has the cadence approval flow setting enabled — use the request review endpoint instead. An active cadence runs its steps, automated emails included, for every person on it. |
| `cadences.bulkArchive` | `salesloft.api.cadences.bulkArchive` | `destructive` | Archives up to 100 cadences in the background. Cadences that are not visible to the current user are ignored. When `all` is true, cadences owned by inactive users are also ignored. The response lists the IDs of the cadences that were submitted for archiving. Visible cadences that cannot be archived in their current state, such as drafts when cadence approval is disabled, are not submitted and are listed in `skipped_cadence_ids`. When `remove_all_people` is true, all people are removed from the cadences as part of the archival. Removing people from team cadences requires the "Run team cadences" permission. Archives up to 100 cadences; with remove_all_people their people leave them. |
| `cadences.emailExport` | `salesloft.api.cadences.emailExport` | `destructive` | Puts in a request to generate a cadence export download. The request will be processed asynchronously and the download will be sent to the user via email. The cadences that will be included in the export are determined by the filters provided in the request as well as the cadences visible to the user that requests the export. Salesloft builds the export in the background and emails it to the user. |
| `cadences.get` | `salesloft.api.cadences.get` | `read` | Fetches a cadence, by ID only. |
| `cadences.getExport` | `salesloft.api.cadences.getExport` | `read` | Exports a cadence as JSON. |
| `cadences.getStats` | `salesloft.api.cadences.getStats` | `read` | Fetches stats for a cadence, by ID only. |
| `cadences.getStepGroup` | `salesloft.api.cadences.getStepGroup` | `read` | Fetches a single step group of a cadence. |
| `cadences.import` | `salesloft.api.cadences.import` | `destructive` | New cadences can be created or steps can be imported onto existing cadences which do not have steps. Visit here for more details (https://developers.salesloft.com/docs/platform/cadence-imports). Steps imported onto an existing cadence run for the people already on it. |
| `cadences.list` | `salesloft.api.cadences.list` | `read` | Fetches multiple cadence records. |
| `cadences.listStepGroups` | `salesloft.api.cadences.listStepGroups` | `read` | Fetches the step groups of a cadence, ordered by day and then by their position within the day. |
| `calendarEvents.availability` | `salesloft.api.calendarEvents.availability` | `read` | Fetches available time slots for a user's calendar within the specified date range. This endpoint returns periods of free time that can be used for scheduling meetings. The endpoint validates date ranges and duration values, and returns availability data based on the user's calendar settings and existing events. |
| `calendarEvents.create` | `salesloft.api.calendarEvents.create` | `destructive` | Creates a new Meeting in the user's calendar. This endpoint supports both external calendar synchronization and internal-only event creation for CRM tracking. You can create meetings with attendees, time slots, and additional details, and optionally prevent syncing to external calendars. Sends the calendar invitation to every guest unless do_not_sync_external_calendar is true or the calendar is internal. |
| `calendarEvents.list` | `salesloft.api.calendarEvents.list` | `read` | Returns all calendar events, paginated and filtered by the date. |
| `calendarEvents.listWithRecurring` | `salesloft.api.calendarEvents.listWithRecurring` | `read` | Returns all calendar events including expanded recurring event occurrences, paginated and filtered by date. This endpoint includes performance optimizations for handling recurring events efficiently. |
| `calendarEvents.update` | `salesloft.api.calendarEvents.update` | `write` | Updates a meeting, by ID only. |
| `calendarEvents.upsert` | `salesloft.api.calendarEvents.upsert` | `write` | Upserts a calendar event object. Upsert key is a combination of `id` and `i_cal_uid` scoped to the given `calendar_id`. Bulk operations: This endpoint is used for bulk operations, see [bulk jobs](https://developers.salesloft.com/docs/platform/bulk-jobs) for integration instructions. Use `calendar/events/upsert` as an event type, and this spec as a data spec. This endpoint should be used directly for the time sensitive calendar event updates. |
| `callDataRecords.create` | `salesloft.api.callDataRecords.create` | `destructive` | Create a call data record. Takes a call recording (voice data) URL to process. |
| `callDataRecords.get` | `salesloft.api.callDataRecords.get` | `read` | Fetches a call data record, by ID only. |
| `callDataRecords.getRecordingLink` | `salesloft.api.callDataRecords.getRecordingLink` | `destructive` | Fetches a call data record with its recording link (`recording.url`, the call audio); `callDataRecords.get` leaves it out. Answers the link to the call's recording (call audio). |
| `callDataRecords.list` | `salesloft.api.callDataRecords.list` | `read` | Fetches multiple call data records. Call data records are records of all inbound and outbound calls through Salesloft. A call data record may be associated with a call, but does not have to be. Please note: Due to performance, the results will exclusively include records created within the past year. |
| `callDataRecords.update` | `salesloft.api.callDataRecords.update` | `destructive` | Update a call data record. Takes a call recording (voice data) URL to process. |
| `callDispositions.get` | `salesloft.api.callDispositions.get` | `read` | Fetches a call disposition by ID only. |
| `callDispositions.list` | `salesloft.api.callDispositions.list` | `read` | Lists the call dispositions configured in the Salesloft app (the outcomes a call can be logged with), sorted by the given field. |
| `callInstructions.get` | `salesloft.api.callInstructions.get` | `read` | Fetches a call instruction, by ID only. |
| `callInstructions.list` | `salesloft.api.callInstructions.list` | `read` | Fetches multiple call instruction records. |
| `calls.create` | `salesloft.api.calls.create` | `destructive` | Creates a call. The parameters of this endpoint can be used to create an action and ensure that the CRM Task is mapped correctly. With `action_id` it completes that cadence action, which moves the person to the next step (that can be an automated email); with `task_id` it completes the task. |
| `calls.get` | `salesloft.api.calls.get` | `read` | Fetches a call, by ID only. |
| `calls.getRecordingLinks` | `salesloft.api.calls.getRecordingLinks` | `destructive` | Fetches a call with its recording links (`recordings[].url`, the call audio); `calls.get` leaves them out. Answers the links to the call's recordings (call audio). |
| `calls.list` | `salesloft.api.calls.list` | `read` | Fetches multiple call records. |
| `callSentiments.get` | `salesloft.api.callSentiments.get` | `read` | Fetches a call sentiment by ID only. |
| `callSentiments.list` | `salesloft.api.callSentiments.list` | `read` | Lists the call sentiments configured in the Salesloft app (how a call went), sorted by the given field. |
| `conversations.createCall` | `salesloft.api.conversations.createCall` | `destructive` | Creates a dialer call. Uploads a call recording (voice data) from its URL for Salesloft to process. |
| `conversations.get` | `salesloft.api.conversations.get` | `read` | Fetches a single conversation. |
| `conversations.getExtensive` | `salesloft.api.conversations.getExtensive` | `read` | Fetches an extended version of a Conversation, it will include AI generated features if they are available, such as, Summary, Actions Items and Key Moments. |
| `conversations.getRecording` | `salesloft.api.conversations.getRecording` | `destructive` | Fetches an extended version of a Conversation including media. Answers a signed URL to the call or meeting recording that works for anyone holding it until it expires. |
| `conversations.list` | `salesloft.api.conversations.list` | `read` | Fetches multiple conversations. The conversations can be filtered, paged, and sorted according to the respective parameters. |
| `crmAccountTeamMembers.list` | `salesloft.api.crmAccountTeamMembers.list` | `read` | Fetches multiple CRM Account Team Member records. |
| `crmActivities.get` | `salesloft.api.crmActivities.get` | `read` | Fetches a crm activity, by ID only. |
| `crmActivities.list` | `salesloft.api.crmActivities.list` | `read` | Fetches multiple crm activity records. |
| `crmActivityFields.list` | `salesloft.api.crmActivityFields.list` | `read` | Fetches multiple crm activity field records. |
| `crmTeamMembersWithRoles.list` | `salesloft.api.crmTeamMembersWithRoles.list` | `read` | Fetches multiple CRM Account Team Member records. Use the search parameter to filter team members by email, name, or role. |
| `crmUsers.list` | `salesloft.api.crmUsers.list` | `read` | Lists the CRM users matched to Salesloft users (`crm_id` beside the user), filtered by ids, CRM id, user id or guid. |
| `customFields.create` | `salesloft.api.customFields.create` | `write` | Creates a custom field. |
| `customFields.delete` | `salesloft.api.customFields.delete` | `destructive` | Deletes a custom field. |
| `customFields.get` | `salesloft.api.customFields.get` | `read` | Fetches a custom field, by ID only. |
| `customFields.list` | `salesloft.api.customFields.list` | `read` | Fetches multiple custom field records. |
| `customRoles.get` | `salesloft.api.customRoles.get` | `read` | Fetches a custom role, by ID only. |
| `customRoles.list` | `salesloft.api.customRoles.list` | `read` | Fetches multiple custom role records. A custom role is any role that is not Admin or User. |
| `dataControl.forgetPeople` | `salesloft.api.dataControl.forgetPeople` | `destructive` | This endpoint supports soft deleting a Person from Salesloft based on their Salesloft Person ID and redacting all P.I.I. (Personally Identifiable Data) from the Person and related Activity records and notes. This includes hard deletion of call recordings related to that Person in Salesloft as well. Note: This endpoint does not redact or delete Person data from video recordings or video transcripts. To remove a Person from video recordings and video transcripts, submit a support request to support@salesloft.com. Include a statement that the request is a right to be forgotten request and the Salesloft Person ID(s) to be deleted. This endpoint requires the "data-control" scope for access. Deletes the people and redacts their personal data from activities and notes, call recordings included; it cannot be undone. |
| `dataControl.getRequest` | `salesloft.api.dataControl.getRequest` | `read` | Get the details for a given Request This endpoint requires the "data-control" scope for access. |
| `dataControl.listRequests` | `salesloft.api.dataControl.listRequests` | `read` | Query Requests by some given filters This endpoint requires the "data-control" scope for access. |
| `dataControl.redactAccount` | `salesloft.api.dataControl.redactAccount` | `destructive` | Execute a workflow to affect data in all systems concerned with redacting a non-user account. This endpoint requires the "data-control" scope for access. Redacts the account's data in every Salesloft system; it cannot be undone. |
| `dataControl.redactAccountAndPeople` | `salesloft.api.dataControl.redactAccountAndPeople` | `destructive` | Initiate a request to redact and delete all data regarding accounts and their related people. This endpoint requires the "data-control" scope for access. Redacts and deletes all data about the accounts and their people; it cannot be undone. |
| `dataControl.softDeletePeople` | `salesloft.api.dataControl.softDeletePeople` | `destructive` | This endpoint supports the ability to soft delete multiple People from Salesloft based on their Salesloft Person ID. This endpoint requires the "data-control" scope for access. Soft deletes the people from Salesloft. |
| `emails.get` | `salesloft.api.emails.get` | `read` | Fetches an email, by ID only. |
| `emails.list` | `salesloft.api.emails.list` | `read` | Fetches multiple email records. |
| `emailTemplateAttachments.list` | `salesloft.api.emailTemplateAttachments.list` | `read` | Fetches multiple email template attachment records. Only attachments from email templates that the user has permission to view will be returned, respecting template visibility and sharing settings. |
| `emailTemplates.create` | `salesloft.api.emailTemplates.create` | `write` | Create a new personal email template. |
| `emailTemplates.findMissingTags` | `salesloft.api.emailTemplates.findMissingTags` | `read` | Requests a check of the template for missed tags. Returns a list of missed tags. |
| `emailTemplates.get` | `salesloft.api.emailTemplates.get` | `read` | Fetches an email template, by ID only. |
| `emailTemplates.list` | `salesloft.api.emailTemplates.list` | `read` | Fetches multiple email template records. |
| `emailTemplates.update` | `salesloft.api.emailTemplates.update` | `destructive` | Update a personal email template. Changes what every cadence step using the template sends from now on, automated emails included. |
| `externalConfigurations.create` | `salesloft.api.externalConfigurations.create` | `write` | Creates a configuration. Valid object types are: people, users, accounts, and opportunities. Learn more about External ID configurations [here](https://developers.salesloft.com/docs/platform/guides/mapping-external-identifiers/). |
| `externalConfigurations.delete` | `salesloft.api.externalConfigurations.delete` | `destructive` | Delete a configuration, specified by id. |
| `externalConfigurations.list` | `salesloft.api.externalConfigurations.list` | `read` | Returns all configurations for a team. |
| `externalEmails.create` | `salesloft.api.externalEmails.create` | `write` | Creates an external email object. Use of this endpoint requires a token with the 'external_emails:create' scope. |
| `externalIds.deleteOpportunity` | `salesloft.api.externalIds.deleteOpportunity` | `destructive` | Soft deletes the opportunity mapped to the external id (guides/import-opportunities). |
| `externalIds.list` | `salesloft.api.externalIds.list` | `read` | Returns the Salesloft records mapped to the given external ids, resolving each external id to its Salesloft record (guides/mapping-external-identifiers, Public API Proxy). |
| `externalIds.upsert` | `salesloft.api.externalIds.upsert` | `destructive` | Creates or updates a person, account or opportunity by its external id: when a mapping for the external id exists Salesloft runs the record's update with this body, otherwise it maps the external id and runs the record's create. Users are not supported. Opportunities are created this way only (guides/import-opportunities); an opportunity needs `account_id`. Runs the record's create or update with the body as sent, so `do_not_contact: false` can lift an opt-out. |
| `externalMappings.create` | `salesloft.api.externalMappings.create` | `write` | Creates a mapping. Valid object types are: people, users, accounts, and opportunities. Learn more about External ID mappings [here](https://developers.salesloft.com/docs/platform/guides/mapping-external-identifiers/). |
| `externalMappings.delete` | `salesloft.api.externalMappings.delete` | `destructive` | Deletes a mapping, specified by id. |
| `externalMappings.list` | `salesloft.api.externalMappings.list` | `read` | Returns all mappings for a team, paginated and filtered by the date. |
| `groups.create` | `salesloft.api.groups.create` | `destructive` | Creates a group. Groups decide which teammates' records a user can see. |
| `groups.delete` | `salesloft.api.groups.delete` | `destructive` | Deletes a Group by ID. |
| `groups.get` | `salesloft.api.groups.get` | `read` | Fetches a group, by ID only. |
| `groups.list` | `salesloft.api.groups.list` | `read` | Fetches multiple group records. |
| `groups.update` | `salesloft.api.groups.update` | `destructive` | Updates a group by ID. Groups decide which teammates' records a user can see. |
| `imports.create` | `salesloft.api.imports.create` | `write` | Creates an import: a named group that people added with its `import_id` belong to, owned by `user_id`. |
| `imports.delete` | `salesloft.api.imports.delete` | `destructive` | Deletes an import, by ID only. The associated people can be deleted as part of the deletion process. Admin users can access imports for the entire team, but non-admin users can only access their own imports. With undo=all the import's people are deleted too, even when other imports hold them; undo=single deletes only the people this import alone holds. |
| `imports.get` | `salesloft.api.imports.get` | `read` | Fetches an import, by ID only. Admin users can access imports for the entire team, but non-admin users can only access their own imports. |
| `imports.list` | `salesloft.api.imports.list` | `read` | Fetches multiple imports. |
| `imports.update` | `salesloft.api.imports.update` | `write` | Updates an import, by ID only. Admin users can access imports for the entire team, but non-admin users can only access their own imports. |
| `liveFeedItems.create` | `salesloft.api.liveFeedItems.create` | `destructive` | Creates a live feed item that can be sent to users. May only be used by whitelisted Frontend Integrations with notifications:write, people:read, and accounts:read scopes. Reference the Salesloft App Directory and Frontend Integrations sections for additional details. Only Frontend Integrations Salesloft has allowed may call it. Salesloft puts the subject's name before `message`, so the message starts with the verb ("opened the pricing page."). Posts the message to the user's Live Feed. |
| `me.get` | `salesloft.api.me.get` | `read` | Authenticated user information. This endpoint does not accept any parameters as it is represents your authenticated user. The "Users" resource provides user information for other users on the team. |
| `meetings.getRescheduleLink` | `salesloft.api.meetings.getRescheduleLink` | `read` | Fetches a reschedule meeting link using the 'reschedule_guid' as a parameter in the URL path. For example, 'meetings/reschedule_links/a27659c0-058c-4732-928d-c3ad67670a99'. |
| `meetings.list` | `salesloft.api.meetings.list` | `read` | Fetches multiple meeting records. Meetings resource is responsible for events created via the Salesloft platform using calendaring features. These events can relate to cadences, people, and accounts. |
| `meetings.update` | `salesloft.api.meetings.update` | `write` | Updates a meeting, by ID only. |
| `meetingSettings.list` | `salesloft.api.meetingSettings.list` | `read` | Fetches multiple meeting setting records. |
| `meetingSettings.update` | `salesloft.api.meetingSettings.update` | `destructive` | Updates a meeting setting, by ID only. Can let teammates book on the user's behalf, double book the calendar or see the details of its events (`allow_booking_on_behalf`, `allow_event_overlap`, `share_event_detail`). |
| `mimeEmailPayloads.get` | `salesloft.api.mimeEmailPayloads.get` | `read` | Fetch the MIME content for email. |
| `notes.create` | `salesloft.api.notes.create` | `write` | Creates a note on a person or account (`associated_with_type`, `associated_with_id`), optionally tied to a call, and synced to the CRM unless `skip_crm_sync`. |
| `notes.delete` | `salesloft.api.notes.delete` | `destructive` | Deletes a note owned by authorized account. This operation is not reversible without contacting support. This operation can be called multiple times successfully. |
| `notes.get` | `salesloft.api.notes.get` | `read` | Fetches a note, by ID only. |
| `notes.list` | `salesloft.api.notes.list` | `read` | Fetches multiple note records. |
| `notes.update` | `salesloft.api.notes.update` | `write` | Updates a note. Any changes to the note or associated records will not reflect in your CRM. |
| `ongoingActions.create` | `salesloft.api.ongoingActions.create` | `write` | Creates an ongoing action. An ongoing action is an action that is not yet completed, but progress has been made towards the completion. The user should not need to do anything for an ongoing action to be completed. An ongoing action can be later completed by creating an activity. Ongoing actions are marked as status=pending_activity. |
| `opportunities.get` | `salesloft.api.opportunities.get` | `read` | Fetches a single Opportunity record. Returns Opportunity records synced from the CRM and created via API. To Create, Update and Delete opportunities, refer to this External Mapping guide [here](https://developer.salesloft.com/docs/platform/guides/import-opportunities/). |
| `opportunities.list` | `salesloft.api.opportunities.list` | `read` | Lists multiple Opportunity records. Returns Opportunity records synced from the CRM and created via API. To Create, Update and Delete opportunities, refer to this External Mapping guide [here](https://developer.salesloft.com/docs/platform/guides/import-opportunities/). |
| `opportunityPeople.create` | `salesloft.api.opportunityPeople.create` | `write` | Associates Salesloft people with opportunities. Use this endpoint to associate members of a buying group with opportunities. |
| `opportunityPeople.delete` | `salesloft.api.opportunityPeople.delete` | `destructive` | Deletes an Opportunity and Person Association. |
| `opportunityPeople.list` | `salesloft.api.opportunityPeople.list` | `read` | Lists associations between Salesloft people and opportunities that have been created by Salesloft or created via API. |
| `opportunityStages.create` | `salesloft.api.opportunityStages.create` | `write` | Creates an Opportunity Stage. Opportunities cannot be created without valid stages. |
| `opportunityStages.delete` | `salesloft.api.opportunityStages.delete` | `destructive` | Deletes an Opportunity Stage. |
| `opportunityStages.get` | `salesloft.api.opportunityStages.get` | `read` | Fetches a single Opportunity Stage. |
| `opportunityStages.list` | `salesloft.api.opportunityStages.list` | `read` | Lists Opportunity Stages synced from the CRM and created via API. |
| `opportunityStages.update` | `salesloft.api.opportunityStages.update` | `write` | Updates an Opportunity Stage. |
| `pendingEmails.list` | `salesloft.api.pendingEmails.list` | `read` | Fetches a list of emails ready to be sent by an external email service. Only emails sent with an External Email Client will appear here. |
| `pendingEmails.update` | `salesloft.api.pendingEmails.update` | `write` | Updates the status of an email sent by an External Email Client. Does not affect lofted emails. |
| `people.create` | `salesloft.api.people.create` | `destructive` | Creates a person. Either email_address or phone/last_name must be provided as a unique lookup on the team. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag). |
| `people.createTrackingParameter` | `salesloft.api.people.createTrackingParameter` | `write` | Creates a Live Website Tracking parameter to identify a person. |
| `people.delete` | `salesloft.api.people.delete` | `destructive` | Deletes a person. This operation is not reversible without contacting support. This operation can be called multiple times successfully. |
| `people.get` | `salesloft.api.people.get` | `read` | Fetches a person, by ID only. |
| `people.list` | `salesloft.api.people.list` | `read` | Fetches multiple person records. Filters that take a list also take `{_starts_with}` (at least 3 characters) or `{_not_in: [...]}` where the description says so. |
| `people.update` | `salesloft.api.people.update` | `destructive` | Updates a person: email addresses, name, phones, title, location, owner, account, stage, tags and custom fields. Sending `tags` replaces all of the person's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag). |
| `people.upsert` | `salesloft.api.people.upsert` | `destructive` | Upserts a person record. The upsert_key dictates how the upsert will be performed. The create and update behavior is exactly the same as the individual create and update endpoints. Sending `tags` replaces all of the person's tags: send the full list. Can lift an opt-out: `do_not_contact: false` lets reps call, email and add the person to cadences again, and `contact_restrictions` replaces the channels blocked for them (`eu_resident` sets the GDPR flag). |
| `personStages.create` | `salesloft.api.personStages.create` | `write` | Creates a person stage. |
| `personStages.delete` | `salesloft.api.personStages.delete` | `destructive` | Deletes a person stage. This operation is not reversible without contacting support. This operation can be called multiple times successfully. |
| `personStages.get` | `salesloft.api.personStages.get` | `read` | Fetches a person stage, by ID only. |
| `personStages.list` | `salesloft.api.personStages.list` | `read` | Fetches multiple person stage records. |
| `personStages.update` | `salesloft.api.personStages.update` | `write` | Updates a person stage. |
| `phoneNumberAssignments.get` | `salesloft.api.phoneNumberAssignments.get` | `read` | Fetches a phone number assignment, by ID only. |
| `phoneNumberAssignments.list` | `salesloft.api.phoneNumberAssignments.list` | `read` | Fetches multiple phone number assignment records. |
| `phoneNumbers.getRecordingSettings` | `salesloft.api.phoneNumbers.getRecordingSettings` | `read` | Fetches the recording status for a given phone number, based on Do Not Record and Recording Governance for your team. Phone number should be in E.164 format. |
| `phoneNumbers.listCallerIds` | `salesloft.api.phoneNumbers.listCallerIds` | `read` | Each entry is a possible caller ID match for the number. Multiple entries may be returned if the phone number is present on more than one person in the system. Phone number should be in E.164 format. |
| `playRegistrations.create` | `salesloft.api.playRegistrations.create` | `destructive` | Create a Salesloft Play for a registered Signal and coinciding indicator. Plays are rulesets that turn Salesloft Signals into action when certain criteria are met. A Play cannot be registered without a coinciding Signal registration. The Play will be executed when indicator(s) of an incoming Signal match indicator(s) in the Play. A Play runs automatically for every incoming signal whose indicators match. |
| `playRegistrations.delete` | `salesloft.api.playRegistrations.delete` | `destructive` | Deletes a Play Registration. Please note that Play Registrations which have been enabled can not be deleted. |
| `playRegistrations.get` | `salesloft.api.playRegistrations.get` | `read` | Fetch a Play Registration by ID. Please note that deleted Play Registrations cannot be shown. |
| `playRegistrations.list` | `salesloft.api.playRegistrations.list` | `read` | Fetches all Play Registrations created by owner of associated integration. |
| `playRegistrations.update` | `salesloft.api.playRegistrations.update` | `destructive` | Salesloft Plays are rulesets that turn Salesloft Signals into action if and when certain criteria are met - when indicator(s) of an incoming Signal match indicator(s) of a previously configured Play registration. A Play registration must be associated to an existing Signal registration. Play registration properties that can be updated include: name, label, description, indicators, and attributes. Please note, a Play registration can not be updated after it has been globally installed. Changes when the Play runs automatically and what it does. |
| `savedListViews.create` | `salesloft.api.savedListViews.create` | `write` | Creates a saved list view. |
| `savedListViews.delete` | `salesloft.api.savedListViews.delete` | `destructive` | Deletes a saved list view. This operation is not reversible without contacting support. This operation can be called multiple times successfully. |
| `savedListViews.get` | `salesloft.api.savedListViews.get` | `read` | Fetches a saved list view, by ID only. |
| `savedListViews.list` | `salesloft.api.savedListViews.list` | `read` | Fetches multiple saved list view records. |
| `savedListViews.update` | `salesloft.api.savedListViews.update` | `write` | Updates a saved list view. |
| `signalRegistrations.create` | `salesloft.api.signalRegistrations.create` | `write` | Create a Signal Registration. For additional information on creating Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). |
| `signalRegistrations.delete` | `salesloft.api.signalRegistrations.delete` | `destructive` | Deletes a Signal Registration For additional information on deleting a Signal Registration, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). Please note that Signal Registrations that are globally install can not be deleted. |
| `signalRegistrations.get` | `salesloft.api.signalRegistrations.get` | `read` | Fetch a Signal Registration by ID. For additional information on Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). |
| `signalRegistrations.list` | `salesloft.api.signalRegistrations.list` | `read` | List all Signal Registrations for all Integrations. |
| `signalRegistrations.update` | `salesloft.api.signalRegistrations.update` | `write` | Update a Signal Registration. For additional information on updating Signal Registrations, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). |
| `signals.create` | `salesloft.api.signals.create` | `destructive` | Deliver a Signal to Salesloft. Signals must follow the structure defined on the Signal Registration. For additional information on sending Signals, visit the signals details page (https://developers.salesloft.com/docs/platform/rhythm-resources/sending-signals). A signal runs every Play registered for its indicators. |
| `steps.get` | `salesloft.api.steps.get` | `read` | Fetches a step, by ID only. |
| `steps.list` | `salesloft.api.steps.list` | `read` | Fetches multiple step records. |
| `successes.list` | `salesloft.api.successes.list` | `read` | Fetches multiple success records. |
| `tags.list` | `salesloft.api.tags.list` | `read` | Fetches a list of the tags used for a team. Tags can be applied to mulitple resource types. |
| `tasks.bulkReschedule` | `salesloft.api.tasks.bulkReschedule` | `write` | Reschedule many tasks in batch. |
| `tasks.counts` | `salesloft.api.tasks.counts` | `read` | Fetches task counts data grouped by the task type. |
| `tasks.create` | `salesloft.api.tasks.create` | `write` | Creates a task (a call, email or general to-do) for a user on a person, with a due date and an optional reminder. |
| `tasks.delete` | `salesloft.api.tasks.delete` | `destructive` | Deletes a task. This operation is not reversible without contacting support. |
| `tasks.get` | `salesloft.api.tasks.get` | `read` | Fetches a task, by ID only. |
| `tasks.list` | `salesloft.api.tasks.list` | `read` | Fetches multiple task records. Tasks associated with cadence steps will not be returned in the response. |
| `tasks.update` | `salesloft.api.tasks.update` | `write` | Updates a task: subject, type, due date, owner, reminder or description, or sets `current_state: completed` to complete it. |
| `team.get` | `salesloft.api.team.get` | `read` | Fetches the team of the authenticated user. |
| `teamTemplateAttachments.list` | `salesloft.api.teamTemplateAttachments.list` | `read` | Fetches multiple team template attachment records. |
| `teamTemplates.create` | `salesloft.api.teamTemplates.create` | `write` | Create a new team email template. |
| `teamTemplates.get` | `salesloft.api.teamTemplates.get` | `read` | Fetches a team template, by ID only. |
| `teamTemplates.list` | `salesloft.api.teamTemplates.list` | `read` | Fetches multiple team template records. Team templates are templates that are available team-wide. Admins may use team templates to create original content for the entire team, monitor version control to ensure templates are always up to date, and track template performance across the entire organization. All metrics on a team template reflect usage across the team; individual metrics can be found with the email_templates API endpoint. |
| `teamTemplates.update` | `salesloft.api.teamTemplates.update` | `destructive` | Update a team email template. Changes what every cadence step using the template sends from now on, automated emails included. |
| `transcriptions.get` | `salesloft.api.transcriptions.get` | `read` | Fetches a Conversation Transcription. |
| `transcriptions.getArtifact` | `salesloft.api.transcriptions.getArtifact` | `destructive` | Fetches a Conversation Transcription Artifact. Answers a signed URL to the full transcript that works for anyone holding it until it expires. |
| `transcriptions.list` | `salesloft.api.transcriptions.list` | `read` | List Conversation Transcriptions. |
| `transcriptions.listSentences` | `salesloft.api.transcriptions.listSentences` | `read` | Fetches a Conversation Transcription's sentence data. |
| `users.get` | `salesloft.api.users.get` | `read` | Fetches a user on the team: id, guid, display name and the email the user signs in with. |
| `users.list` | `salesloft.api.users.list` | `read` | Non Admin: Lists only your user, or all on team depending on group visibility policy Team Admin: Lists users associated with your team. |
| `users.update` | `salesloft.api.users.update` | `destructive` | Updates a user. Changes a user's active status, role, group and seat package. |
| `webhookSubscriptions.create` | `salesloft.api.webhookSubscriptions.create` | `destructive` | Creates a webhook subscription. Visit the webhooks page (https://developers.salesloft.com/docs/platform/webhooks) for additional details and a list of available webhooks. Request must be made with a valid Oauth token or API key. Scope requirements for this endpoint vary based on what 'event_type' you are requesting to subscribe to. Visit the webhook event types page (https://developers.salesloft.com/docs/platform/webhooks/event-types) for a list of available event types and their required scopes. Sends Salesloft events to the given URL. For a tenant other than the default the plugin adds `?tenantId=<tenant>` to it (deliveries name no team), and it refuses a URL naming another tenant. |
| `webhookSubscriptions.delete` | `salesloft.api.webhookSubscriptions.delete` | `destructive` | Deletes a webhook subscription. This operation is not reversible without contacting support. This operation can be called multiple times successfully. |
| `webhookSubscriptions.get` | `salesloft.api.webhookSubscriptions.get` | `read` | Fetches a webhook subscription, by ID only. |
| `webhookSubscriptions.list` | `salesloft.api.webhookSubscriptions.list` | `read` | Fetches all of the customer's webhook subscriptions for your application. |
| `webhookSubscriptions.update` | `salesloft.api.webhookSubscriptions.update` | `destructive` | Updates a webhook subscription. Request must be made with a valid Oauth token or API key. Turns the delivery of Salesloft events to the subscription's URL on or off. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 36 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/salesloft

## License

Apache-2.0
