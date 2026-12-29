# @corsair-dev/wealthbox

Manage contacts, tasks, workflows, events and other records in Wealthbox CRM.

## Install

```bash
pnpm add @corsair-dev/wealthbox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.list` | `wealthbox.api.activity.list` | `read` | This endpoint will return all of the activity stream items for the user who has authenticated with their access token. |
| `categories.list` | `wealthbox.api.categories.list` | `read` | This endpoint will return every instance of the specified category name which are owned by the account (workspace) of the user authenticated with the API. |
| `comments.list` | `wealthbox.api.comments.list` | `read` | This endpoint will retrieve all of the comments that are accessible by the user for the specified resource. |
| `contactRoles.list` | `wealthbox.api.contactRoles.list` | `read` | This endpoint will return every contact role in the authenticated user’s account (workspace). |
| `contacts.create` | `wealthbox.api.contacts.create` | `destructive` | Create a new contact. in the connected Wealthbox workspace. |
| `contacts.delete` | `wealthbox.api.contacts.delete` | `destructive` | Delete a specific contact using its unique identifier. |
| `contacts.get` | `wealthbox.api.contacts.get` | `read` | Retrieve a specific contact using its unique identifier. The contact returned will include the attributes listed below. |
| `contacts.list` | `wealthbox.api.contacts.list` | `read` | When retrieving contacts, results can optionally be filtered by the following parameters. The parameters that can be used are listed below and can be used individually or in any combination. |
| `contacts.update` | `wealthbox.api.contacts.update` | `destructive` | Update a specific contact using its unique identifier. Any of the attributes that are returned by GET /v1/contacts/{id} may be updated using this request. All fields are optional; any fields not included in the request will not be updated. The contact returned will include all of the attributes for GET /v1/contacts/{id}, with the updated values of the attributes in the request. |
| `customFields.list` | `wealthbox.api.customFields.list` | `read` | This endpoint will return every custom field in the authenticated user’s account (workspace). |
| `events.create` | `wealthbox.api.events.create` | `destructive` | Create a new event in the connected Wealthbox workspace. |
| `events.delete` | `wealthbox.api.events.delete` | `destructive` | Delete an existing event from your account (workspace). This event will not be available to you going forward in the future. |
| `events.get` | `wealthbox.api.events.get` | `read` | Retrieve a specific event using its unique identifier. The event returned will include the attributes listed below. |
| `events.list` | `wealthbox.api.events.list` | `read` | This endpoint will retrieve all of the events that are accessible by the user. This way the user can not access any events they don’t have access to. |
| `events.update` | `wealthbox.api.events.update` | `destructive` | Update a existing event with new properties, these properties will be saved to the database and the new event will be returned. |
| `householdMembers.create` | `wealthbox.api.householdMembers.create` | `destructive` | This endpoint will add a member to the household. |
| `householdMembers.delete` | `wealthbox.api.householdMembers.delete` | `destructive` | This endpoint will remove a member from a household. |
| `notes.create` | `wealthbox.api.notes.create` | `destructive` | Create a new note. in the connected Wealthbox workspace. |
| `notes.get` | `wealthbox.api.notes.get` | `read` | Retrieve a specific note using its unique identifier. The note returned will include the attributes listed below. |
| `notes.list` | `wealthbox.api.notes.list` | `read` | This endpoint will retrieve all of the notes that are accessible by the user. This way the user can not access any notes they don’t have access to. Notes are returned in the status_updates array. |
| `notes.update` | `wealthbox.api.notes.update` | `destructive` | Update a existing note with new properties, these properties will be saved to the database and the new note will be returned. |
| `opportunities.create` | `wealthbox.api.opportunities.create` | `destructive` | Create a new opportunity. |
| `opportunities.delete` | `wealthbox.api.opportunities.delete` | `destructive` | Delete an existing opportunity from your account (workspace). This opportunity will not be available to you going forward in the future. |
| `opportunities.get` | `wealthbox.api.opportunities.get` | `read` | Retrieve a specific opportunity using its unique identifier. The opportunity returned will include the attributes listed below. |
| `opportunities.list` | `wealthbox.api.opportunities.list` | `read` | This endpoint will retrieve all of the opportunities that are accessible by the user. This way the user can not access any opportunities they don’t have access to. |
| `opportunities.update` | `wealthbox.api.opportunities.update` | `destructive` | Update an existing opportunity with new properties. The API saves the changes and returns the updated opportunity. |
| `profile.get` | `wealthbox.api.profile.get` | `read` | This endpoint will return information about the user’s login profile. |
| `projects.create` | `wealthbox.api.projects.create` | `destructive` | Create a new project. in the connected Wealthbox workspace. |
| `projects.delete` | `wealthbox.api.projects.delete` | `destructive` | Delete an existing project from your account (workspace). This project will not be available to you going forward in the future. |
| `projects.get` | `wealthbox.api.projects.get` | `read` | Retrieve a specific project using its unique identifier. The project returned will include the attributes listed below. |
| `projects.list` | `wealthbox.api.projects.list` | `read` | This endpoint will retrieve all of the projects that are accessible by the user. This way the user can not access any projects they don’t have access to. |
| `projects.update` | `wealthbox.api.projects.update` | `destructive` | Update a existing project with new properties, these properties will be saved to the database and the new project will be returned. |
| `tags.list` | `wealthbox.api.tags.list` | `read` | This endpoint will return every tag in the authenticated user’s account (workspace). |
| `tasks.create` | `wealthbox.api.tasks.create` | `destructive` | Create a new task and assign it to a user. This route also supports the other assignment or step variant. |
| `tasks.delete` | `wealthbox.api.tasks.delete` | `destructive` | Delete an existing task from your account (workspace). This task will not be available to you going forward in the future. |
| `tasks.get` | `wealthbox.api.tasks.get` | `read` | Retrieve a specific task using its unique identifier. The task returned will include the attributes listed below. This also includes subtasks for parent tasks (tasks that are not subtasks themselves). |
| `tasks.list` | `wealthbox.api.tasks.list` | `read` | This endpoint will retrieve all of the tasks that are accessible by the user. This way the user can not access any tasks they don’t have access to. This also includes subtasks for parent tasks (tasks that are not subtasks themselves). |
| `tasks.update` | `wealthbox.api.tasks.update` | `destructive` | Update an existing task and assign it to a user with some new properties, these properties will be saved to the database and the new task will be returned. This route also supports the other assignment or step variant. |
| `teams.list` | `wealthbox.api.teams.list` | `read` | This endpoint will return all of the teams associated with the account (workspace) of the user interacting with the API access token. |
| `userGroups.list` | `wealthbox.api.userGroups.list` | `read` | This endpoint will return all of the user groups associated with the account (workspace) of the user interacting with the API access token. |
| `users.list` | `wealthbox.api.users.list` | `read` | This endpoint will retrieve all of the active users for the current account. Results can optionally be filtered by user status. |
| `workflows.create` | `wealthbox.api.workflows.create` | `destructive` | Create a new workflow. in the connected Wealthbox workspace. |
| `workflows.delete` | `wealthbox.api.workflows.delete` | `destructive` | Delete an existing workflow from your account (workspace). This workflow will not be available to you going forward in the future. |
| `workflows.get` | `wealthbox.api.workflows.get` | `read` | Retrieve a specific workflow using its unique identifier. The workflow returned will include the attributes listed below. |
| `workflows.list` | `wealthbox.api.workflows.list` | `read` | This endpoint will retrieve all of the workflows that are accessible by the user. This way the user can not access any workflows they don’t have access to. |
| `workflowSteps.update` | `wealthbox.api.workflowSteps.update` | `destructive` | Update Wealthbox workflow steps in the connected workspace. This route also supports the other assignment or step variant. |
| `workflowTemplates.get` | `wealthbox.api.workflowTemplates.get` | `read` | Retrieve a specific workflow template using its unique identifier. The workflow template returned will include the attributes listed below. |
| `workflowTemplates.list` | `wealthbox.api.workflowTemplates.list` | `read` | This endpoint will retrieve all of the workflow templates that are accessible by the user. This way the user can not access any workflow templates they don’t have access to. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wealthbox

## License

Apache-2.0
