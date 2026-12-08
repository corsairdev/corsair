# @corsair-dev/hive

Manage Hive actions, projects, workspaces, users, and assignments.

## Install

```bash
pnpm add @corsair-dev/hive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.actionHistory.list` | `hive.api.actions.actionHistory.list` | `read` | Returns cursor-paginated history items for an action. |
| `actions.applyTemplate` | `hive.api.actions.applyTemplate` | `write` | Applies a workflow/template to an existing action. Body requires processId. |
| `actions.attachments.create` | `hive.api.actions.attachments.create` | `write` | Adds an attachment from a URL. Body requires url and may include filename. |
| `actions.attachments.get` | `hive.api.actions.attachments.get` | `read` | Retrieves one action attachment by ID. |
| `actions.attachments.list` | `hive.api.actions.attachments.list` | `read` | Returns cursor-paginated file and Hive Drive attachments for an action. |
| `actions.comments.create` | `hive.api.actions.comments.create` | `write` | Creates a comment on an action. Body requires body. |
| `actions.comments.list` | `hive.api.actions.comments.list` | `read` | Returns cursor-paginated comments for an action. |
| `actions.create` | `hive.api.actions.create` | `write` | Creates an action using the v2 action resource endpoint. Supply one section selector to assign the new action to a project section. Unknown or wrong-project sections are rejected. |
| `actions.delete` | `hive.api.actions.delete` | `destructive` | Deletes one action by ID, preserving Hive soft-delete semantics. |
| `actions.get` | `hive.api.actions.get` | `read` | Retrieves one action by ID. Returns projectSectionId (or null) and caller-visible project sectionIds (or an empty array). |
| `actions.subactions.list` | `hive.api.actions.subactions.list` | `read` | Returns cursor-paginated subactions for an action. |
| `actions.update` | `hive.api.actions.update` | `write` | Updates one action by ID. Supply projectSectionId or sectionName to assign a section in the effective project. Unknown, ambiguous, and wrong-project sections are rejected before the move. On a project move with no selector, clearOldProjectSections opts into removing old project hierarchy memberships. |
| `actions.updateMany` | `hive.api.actions.updateMany` | `write` | Bulk updates up to 1000 actions. Each action object must include _id and may include allowed update fields. |
| `agileSprints.get` | `hive.api.agileSprints.get` | `read` | Retrieves one agile sprint by ID. |
| `appWorkflows.trigger` | `hive.api.appWorkflows.trigger` | `destructive` | Triggers an enabled app workflow whose trigger is an API request. The payload is validated against the workflow's declared fields. |
| `dashboardWidgetExportJobs.get` | `hive.api.dashboardWidgetExportJobs.get` | `read` | Returns the status of a dashboard widget export job and, when finished, the download URL. |
| `dashboardWidgets.data.get` | `hive.api.dashboardWidgets.data.get` | `read` | Returns processed dashboard widget data. Provide user_filter_id, or provide workspace_id so the server can locate the dashboard user filter. |
| `dashboardWidgets.export` | `hive.api.dashboardWidgets.export` | `write` | Returns a temporary download URL for a CSV export of dashboard widget data. Large exports may take several minutes. |
| `dashboardWidgets.listExport` | `hive.api.dashboardWidgets.listExport` | `write` | Exports a list widget's rows. |
| `formSubmissions.list` | `hive.api.formSubmissions.list` | `read` | Lists a form's submissions, cursor paginated. Requires workspace membership and the Forms feature; restricted forms are visible to their viewer teams, creator and admins. |
| `messages.create` | `hive.api.messages.create` | `destructive` | Posts an automated message to a group the authenticated user belongs to. |
| `projects.copy` | `hive.api.projects.copy` | `write` | Copies an existing project. Body requires projectId and name. |
| `projects.create` | `hive.api.projects.create` | `write` | Creates a project. Send layout for the initial view. The legacy viewType input remains supported; layout takes precedence when both are supplied. Without either field, new projects use status. With copyFrom, existing source tabs retain their layouts. If the source has no tabs, layout or legacy viewType selects the initial default view; when neither is supplied, the source container layout is used. |
| `projects.delete` | `hive.api.projects.delete` | `destructive` | Deletes one project by ID. |
| `projects.get` | `hive.api.projects.get` | `read` | Retrieves one project by ID. |
| `projects.list` | `hive.api.projects.list` | `read` | Returns projects accessible to the authenticated user. |
| `projects.projectCustomField.create` | `hive.api.projects.projectCustomField.create` | `write` | Adds or reuses a project custom field and attaches it to the project. |
| `projects.projectCustomField.delete` | `hive.api.projects.projectCustomField.delete` | `destructive` | Disables a custom field on a project. |
| `projects.projectCustomField.update` | `hive.api.projects.projectCustomField.update` | `write` | Updates a project custom field value or label. |
| `projects.update` | `hive.api.projects.update` | `write` | Updates mutable project fields such as name, dates, color, sharing, budget, archive state, and owners. |
| `projects.users.list` | `hive.api.projects.users.list` | `read` | Returns users visible on a project. |
| `projectStatuses.create` | `hive.api.projectStatuses.create` | `write` | Creates a project status. |
| `projectStatuses.get` | `hive.api.projectStatuses.get` | `read` | Retrieves one project status by ID. |
| `resourceAssignments.create` | `hive.api.resourceAssignments.create` | `write` | Creates a resource assignment. |
| `resourceAssignments.delete` | `hive.api.resourceAssignments.delete` | `destructive` | Deletes one resource assignment. |
| `resourceAssignments.get` | `hive.api.resourceAssignments.get` | `read` | Retrieves one resource assignment. |
| `resourceAssignments.update` | `hive.api.resourceAssignments.update` | `write` | Updates one resource assignment. |
| `teams.create` | `hive.api.teams.create` | `write` | Creates a team (POST /teams). |
| `teams.delete` | `hive.api.teams.delete` | `destructive` | Deletes a team. Answers 204 with no body. |
| `teams.members.create` | `hive.api.teams.members.create` | `write` | Adds users to a team and returns the team. |
| `teams.members.delete` | `hive.api.teams.members.delete` | `destructive` | Removes users from a team and returns the team. |
| `teams.update` | `hive.api.teams.update` | `write` | Renames a team or replaces its members. |
| `users.get` | `hive.api.users.get` | `read` | Returns a user who shares a workspace with the authenticated user. |
| `users.list` | `hive.api.users.list` | `read` | Lists users who share a workspace with the authenticated user, cursor paginated. Sort by createdAt. |
| `users.update` | `hive.api.users.update` | `write` | Updates a user profile using a nested profile object. Users may update themselves. To update another user, the caller must be an organization admin and a full member of a shared, active workspace in that organization; the target may be a full or external member. Workspace-admin and field-specific permissions also apply. Accepted profile fields: firstName, lastName, email, photo, phone, managers, firstDayOfWork, lastDayOfWork, utilizationTarget, billRate, costRate, dateFormat, startOfWeek, language, githubUsername. Other profile fields, and any top-level body key other than profile, are rejected with 400. Manage custom user tags separately with PUT /workspaces/{workspaceId}/users/{userId}/user-tags/{userTagId}, using selectedOptions for one tag group at a time. |
| `webhooks.create` | `hive.api.webhooks.create` | `destructive` | Creates a webhook endpoint. |
| `webhooks.delete` | `hive.api.webhooks.delete` | `destructive` | Deletes a webhook owned by the authenticated user. |
| `workflows.trigger` | `hive.api.workflows.trigger` | `destructive` | Triggers a workflow by ID and creates/runs its action from the workflow template. |
| `workspaces.actions.list` | `hive.api.workspaces.actions.list` | `read` | Returns cursor-paginated actions accessible to the authenticated user, as edges and pageInfo. |
| `workspaces.actions.search` | `hive.api.workspaces.actions.search` | `read` | Searches workspace actions by title. This endpoint uses limit/skip and returns an array, not cursor pagination. |
| `workspaces.activityFeeds.create` | `hive.api.workspaces.activityFeeds.create` | `write` | Creates an activity feed item in a workspace. Body must include a valid type, bucket, and attachedItemType. |
| `workspaces.agileSprints.list` | `hive.api.workspaces.agileSprints.list` | `read` | Returns cursor-paginated agile sprints for a workspace. |
| `workspaces.customFields.create` | `hive.api.workspaces.customFields.create` | `write` | Creates a workspace custom field. |
| `workspaces.customFields.get` | `hive.api.workspaces.customFields.get` | `read` | Retrieves one workspace custom field. Note: if workspace lookup fails, current server behavior may return no response; prefer valid workspace-scoped IDs. |
| `workspaces.customFields.list` | `hive.api.workspaces.customFields.list` | `read` | Returns cursor-paginated workspace custom fields. Supports label filter and sortBy. |
| `workspaces.customTags.create` | `hive.api.workspaces.customTags.create` | `write` | Creates a custom tag and optional options. |
| `workspaces.customTags.delete` | `hive.api.workspaces.customTags.delete` | `destructive` | Deletes one custom tag. |
| `workspaces.customTags.get` | `hive.api.workspaces.customTags.get` | `read` | Retrieves one custom tag. |
| `workspaces.customTags.list` | `hive.api.workspaces.customTags.list` | `read` | Lists workspace custom tags. Optional type query filters by tag type. |
| `workspaces.customTags.update` | `hive.api.workspaces.customTags.update` | `write` | Updates a custom tag name, multi-select setting, or options. |
| `workspaces.externalUsers.list` | `hive.api.workspaces.externalUsers.list` | `read` | Lists the external members of a workspace, cursor paginated. Sort by createdAt. |
| `workspaces.groups.list` | `hive.api.workspaces.groups.list` | `read` | Returns cursor-paginated groups for a workspace. |
| `workspaces.labels.create` | `hive.api.workspaces.labels.create` | `write` | Creates a workspace label. |
| `workspaces.labels.delete` | `hive.api.workspaces.labels.delete` | `destructive` | Deletes one label by ID. |
| `workspaces.labels.get` | `hive.api.workspaces.labels.get` | `read` | Retrieves one label by ID. |
| `workspaces.labels.list` | `hive.api.workspaces.labels.list` | `read` | Returns cursor-paginated labels. totalCount is always included by the current implementation. |
| `workspaces.labels.update` | `hive.api.workspaces.labels.update` | `write` | Updates one label by ID. |
| `workspaces.list` | `hive.api.workspaces.list` | `read` | Returns cursor-paginated workspaces accessible to the authenticated user. |
| `workspaces.projects.list` | `hive.api.workspaces.projects.list` | `read` | Returns cursor-paginated projects accessible to the authenticated user. Archived projects are included by default; use filters[archived] to narrow. |
| `workspaces.projects.projectTags.get` | `hive.api.workspaces.projects.projectTags.get` | `read` | Retrieves one custom tag assignment for a project. |
| `workspaces.projects.projectTags.list` | `hive.api.workspaces.projects.projectTags.list` | `read` | Lists custom tag assignments for a project. |
| `workspaces.projects.projectTags.update` | `hive.api.workspaces.projects.projectTags.update` | `write` | Updates selected options for a project custom tag. |
| `workspaces.projectStatuses.list` | `hive.api.workspaces.projectStatuses.list` | `read` | Returns cursor-paginated project statuses sorted by createdAt. totalCount is always included by the current implementation; sortBy is not supported. |
| `workspaces.removedUsers.list` | `hive.api.workspaces.removedUsers.list` | `read` | Lists users removed from the workspace, newest removal first (removedAt). |
| `workspaces.resourceAssignments.list` | `hive.api.workspaces.resourceAssignments.list` | `read` | Returns cursor-paginated resource assignments sorted by createdAt. totalCount is always included by the current implementation; sortBy is not supported. |
| `workspaces.roleTags.create` | `hive.api.workspaces.roleTags.create` | `destructive` | Creates a role tag (POST /workspaces/{workspaceId}/role-tags). |
| `workspaces.roleTags.delete` | `hive.api.workspaces.roleTags.delete` | `destructive` | Deletes a role tag (DELETE /workspaces/{workspaceId}/role-tags/{roleTagId}). |
| `workspaces.roleTags.list` | `hive.api.workspaces.roleTags.list` | `read` | Lists workspace role tags. |
| `workspaces.roleTags.update` | `hive.api.workspaces.roleTags.update` | `destructive` | Updates a role tag (PUT /workspaces/{workspaceId}/role-tags/{roleTagId}). |
| `workspaces.tables.list` | `hive.api.workspaces.tables.list` | `read` | Lists the tables in the workspace that you can read. Each node has the table's id, name, slug, primaryFieldKey and its active fields: key, label and type, plus options and allowMultiple for select fields. Use a field key as the column name for the table's records. |
| `workspaces.tables.records.create` | `hive.api.workspaces.tables.records.create` | `write` | Creates one record from a flat row of field values and returns it as a row. Fields that are not in the body stay empty. |
| `workspaces.tables.records.delete` | `hive.api.workspaces.tables.records.delete` | `destructive` | Deletes one record. Hive keeps deleted records, so they can be restored in the app or with the restoreRecords GraphQL mutation. |
| `workspaces.tables.records.get` | `hive.api.workspaces.tables.records.get` | `read` | Returns one record as a flat row, the same shape as a node from List table records. |
| `workspaces.tables.records.list` | `hive.api.workspaces.tables.records.list` | `read` | Lists the records of a table as flat rows for reporting tools such as Power BI, Excel and Tableau. Each node has `_id`, `_createdAt` and `_modifiedAt`, plus one property for each active field, keyed by field key. Every row has every field, with null for an empty cell. Select cells show option labels. A cell with more than one value (options, users, linked records) is one string, joined with ", ". To get the next page, send `pageInfo.endCursor` as `after`, or send `offset`. |
| `workspaces.tables.records.update` | `hive.api.workspaces.tables.records.update` | `write` | Sets the fields in the body and leaves the other fields as they are. Returns the updated record as a row. |
| `workspaces.teams.list` | `hive.api.workspaces.teams.list` | `read` | Lists the workspace's teams, cursor paginated. |
| `workspaces.users.create` | `hive.api.workspaces.users.create` | `destructive` | Invites a user by email. External members cannot invite. |
| `workspaces.users.delete` | `hive.api.workspaces.users.delete` | `destructive` | Removes a member from the workspace. Requires the workspace.edit permission. |
| `workspaces.users.list` | `hive.api.workspaces.users.list` | `read` | Lists the members of a workspace, cursor paginated. Sort by createdAt. |
| `workspaces.users.roleTags.get` | `hive.api.workspaces.users.roleTags.get` | `read` | Gets the role tag assigned to a user. |
| `workspaces.users.roleTags.update` | `hive.api.workspaces.users.roleTags.update` | `destructive` | Assigns or changes a user role tag. |
| `workspaces.users.userTags.get` | `hive.api.workspaces.users.userTags.get` | `read` | Retrieves one custom tag assignment for a user. |
| `workspaces.users.userTags.list` | `hive.api.workspaces.users.userTags.list` | `read` | Returns user tag assignments. External workspace members are allowed by this API route when authenticated. |
| `workspaces.users.userTags.update` | `hive.api.workspaces.users.userTags.update` | `write` | Updates selected options for a user custom tag. |
| `workspaces.userSettings.get` | `hive.api.workspaces.userSettings.get` | `read` | Returns a member's workspace settings: firstDayOfWork, lastDayOfWork, billRate, costRate and managers. |
| `workspaces.userSettings.update` | `hive.api.workspaces.userSettings.update` | `write` | Updates firstDayOfWork, lastDayOfWork, billRate, costRate or managers. Other fields are rejected. |
| `workspaces.versionedFiles.list` | `hive.api.workspaces.versionedFiles.list` | `read` | Returns cursor-paginated proofing versioned files accessible to the authenticated user. |
| `workspaces.workflows.list` | `hive.api.workspaces.workflows.list` | `read` | Returns cursor-paginated workflows for a workspace. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hive

## License

Apache-2.0
