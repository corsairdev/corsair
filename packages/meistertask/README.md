# @corsair-dev/meistertask

Manage MeisterTask projects, tasks, checklists, tags and time entries.

## Install

```bash
pnpm add @corsair-dev/meistertask
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.delete` | `meistertask.api.attachments.delete` | `destructive` | Delete the attachment. |
| `attachments.get` | `meistertask.api.attachments.get` | `read` | Get an attachment. Supply the record identifier to retrieve its current details. |
| `attachments.list` | `meistertask.api.attachments.list` | `read` | Get all attachments of a task. |
| `checklistItems.create` | `meistertask.api.checklistItems.create` | `write` | Create a checklist-item in a checklist. |
| `checklistItems.delete` | `meistertask.api.checklistItems.delete` | `destructive` | Delete a checklist-item. |
| `checklistItems.get` | `meistertask.api.checklistItems.get` | `read` | Get a checklist-item. |
| `checklistItems.list` | `meistertask.api.checklistItems.list` | `read` | Get all checklist-items of a checklist. The response includes page metadata and the next page number when present. |
| `checklistItems.listByTask` | `meistertask.api.checklistItems.listByTask` | `read` | Get all checklist-items of a task. The response includes page metadata and the next page number when present. |
| `checklistItems.update` | `meistertask.api.checklistItems.update` | `write` | Update a checklist-item. |
| `checklists.createForProject` | `meistertask.api.checklists.createForProject` | `write` | Create a checklist in a project. |
| `checklists.createForTask` | `meistertask.api.checklists.createForTask` | `write` | Create a checklist in a task. |
| `checklists.delete` | `meistertask.api.checklists.delete` | `destructive` | Delete a checklist. Supply the record identifier to remove it from MeisterTask. |
| `checklists.get` | `meistertask.api.checklists.get` | `read` | Get a checklist. Supply the record identifier to retrieve its current details. |
| `checklists.listByProject` | `meistertask.api.checklists.listByProject` | `read` | Get all checklists of a project. The response includes page metadata and the next page number when present. |
| `checklists.listByTask` | `meistertask.api.checklists.listByTask` | `read` | Get all checklists of a task. The response includes page metadata and the next page number when present. |
| `checklists.update` | `meistertask.api.checklists.update` | `write` | Update a checklist. Supply the values to save in MeisterTask. |
| `comments.create` | `meistertask.api.comments.create` | `destructive` | Create a comment. Posting a comment can notify task subscribers. |
| `comments.delete` | `meistertask.api.comments.delete` | `destructive` | Delete a comment. Supply the record identifier to remove it from MeisterTask. |
| `comments.get` | `meistertask.api.comments.get` | `read` | Get a comment. Supply the record identifier to retrieve its current details. |
| `comments.list` | `meistertask.api.comments.list` | `read` | Get all comments of a task. The response includes page metadata and the next page number when present. |
| `customFields.create` | `meistertask.api.customFields.create` | `write` | Create a custom field. |
| `customFields.delete` | `meistertask.api.customFields.delete` | `destructive` | Delete a custom field. |
| `customFields.get` | `meistertask.api.customFields.get` | `read` | Get a custom field. Supply the record identifier to retrieve its current details. |
| `customFields.list` | `meistertask.api.customFields.list` | `read` | Get all custom fields of a task. |
| `customFields.update` | `meistertask.api.customFields.update` | `write` | Update a custom field. |
| `customFieldTypes.create` | `meistertask.api.customFieldTypes.create` | `write` | Create a custom field type. |
| `customFieldTypes.delete` | `meistertask.api.customFieldTypes.delete` | `destructive` | Delete a custom field type. |
| `customFieldTypes.get` | `meistertask.api.customFieldTypes.get` | `read` | Get a custom field type. |
| `customFieldTypes.list` | `meistertask.api.customFieldTypes.list` | `read` | Get all custom field types of a project. |
| `customFieldTypes.update` | `meistertask.api.customFieldTypes.update` | `write` | Update a custom field type. |
| `dropdownItems.create` | `meistertask.api.dropdownItems.create` | `write` | Create a dropdown item. |
| `dropdownItems.delete` | `meistertask.api.dropdownItems.delete` | `destructive` | Delete a dropdown item. |
| `dropdownItems.get` | `meistertask.api.dropdownItems.get` | `read` | Get a dropdown item. |
| `dropdownItems.list` | `meistertask.api.dropdownItems.list` | `read` | Get all dropdown items of a custom field type. |
| `dropdownItems.update` | `meistertask.api.dropdownItems.update` | `write` | Update a dropdown item. |
| `groups.get` | `meistertask.api.groups.get` | `read` | Get a group. Supply the record identifier to retrieve its current details. |
| `groups.list` | `meistertask.api.groups.list` | `read` | Get all groups. Meistertask Business Plan only!. |
| `labels.create` | `meistertask.api.labels.create` | `write` | Create a label. Supply the values to save in MeisterTask. |
| `labels.delete` | `meistertask.api.labels.delete` | `destructive` | Delete a label. Supply the record identifier to remove it from MeisterTask. |
| `labels.get` | `meistertask.api.labels.get` | `read` | Get a label. Supply the record identifier to retrieve its current details. |
| `labels.list` | `meistertask.api.labels.list` | `read` | Get all labels of a project. |
| `labels.listByTask` | `meistertask.api.labels.listByTask` | `read` | Get all labels of a task. |
| `labels.update` | `meistertask.api.labels.update` | `write` | Update a label. Supply the values to save in MeisterTask. |
| `persons.get` | `meistertask.api.persons.get` | `read` | Get a person. Supply the record identifier to retrieve its current details. |
| `persons.list` | `meistertask.api.persons.list` | `read` | Get all available persons. |
| `persons.listByProject` | `meistertask.api.persons.listByProject` | `read` | Get all persons who have access to a project. |
| `persons.me` | `meistertask.api.persons.me` | `read` | Get the current person. |
| `projectImages.delete` | `meistertask.api.projectImages.delete` | `destructive` | Remove a project image. |
| `projectImages.getByProject` | `meistertask.api.projectImages.getByProject` | `read` | Get a project image. |
| `projectMembers.list` | `meistertask.api.projectMembers.list` | `read` | Get all members of a project. |
| `projectMemberships.create` | `meistertask.api.projectMemberships.create` | `destructive` | Add a project right. Meistertask Business Plan only!. |
| `projectMemberships.delete` | `meistertask.api.projectMemberships.delete` | `destructive` | Removes a project membership. Meistertask Business Plan only!. |
| `projectMemberships.update` | `meistertask.api.projectMemberships.update` | `destructive` | Update a project membership. Meistertask Business Plan only!. |
| `projectRights.create` | `meistertask.api.projectRights.create` | `destructive` | Add a project right. |
| `projectRights.delete` | `meistertask.api.projectRights.delete` | `destructive` | Remove a project right. |
| `projectRights.update` | `meistertask.api.projectRights.update` | `destructive` | Update a project right. |
| `projects.create` | `meistertask.api.projects.create` | `destructive` | Create a project. The share mode controls whether the project is private, public or shared with the team. |
| `projects.duplicate` | `meistertask.api.projects.duplicate` | `destructive` | Duplicate a project. Can copy project access rights and attachments. |
| `projects.get` | `meistertask.api.projects.get` | `read` | Get a project. Supply the record identifier to retrieve its current details. |
| `projects.list` | `meistertask.api.projects.list` | `read` | Get all available projects. The response includes page metadata and the next page number when present. |
| `projects.update` | `meistertask.api.projects.update` | `destructive` | Update a project. The share mode controls whether the project is private, public or shared with the team. |
| `projectSettings.disable` | `meistertask.api.projectSettings.disable` | `destructive` | Disables a project setting. |
| `projectSettings.enable` | `meistertask.api.projectSettings.enable` | `destructive` | Enable a project setting. |
| `projectSettings.list` | `meistertask.api.projectSettings.list` | `read` | Get all project settings of a project. |
| `sections.create` | `meistertask.api.sections.create` | `write` | Create a section. Supply the values to save in MeisterTask. |
| `sections.get` | `meistertask.api.sections.get` | `read` | Get a section. Supply the record identifier to retrieve its current details. |
| `sections.list` | `meistertask.api.sections.list` | `read` | Get all available sections. The response includes page metadata and the next page number when present. |
| `sections.listByProject` | `meistertask.api.sections.listByProject` | `read` | Get all section of a project. The response includes page metadata and the next page number when present. |
| `sections.update` | `meistertask.api.sections.update` | `destructive` | Update a section. The status can move the section to the trash. |
| `subtasks.create` | `meistertask.api.subtasks.create` | `destructive` | Create a subtask and link it to its parent in one request. The status can trash a task, and assigning a person can notify them. |
| `subtasks.listByTask` | `meistertask.api.subtasks.listByTask` | `read` | List the subtasks of the parent task. The response includes page metadata and the next page number when present. |
| `taskLabels.create` | `meistertask.api.taskLabels.create` | `write` | Add a label to a task. |
| `taskLabels.delete` | `meistertask.api.taskLabels.delete` | `destructive` | Remove a label from a task. |
| `taskLabels.get` | `meistertask.api.taskLabels.get` | `read` | Get a task label. Supply the record identifier to retrieve its current details. |
| `taskLabels.listByTask` | `meistertask.api.taskLabels.listByTask` | `read` | Get all task labels of a task. |
| `taskRelationships.create` | `meistertask.api.taskRelationships.create` | `write` | Create a task relationship. |
| `taskRelationships.delete` | `meistertask.api.taskRelationships.delete` | `destructive` | Delete a task relationship. |
| `taskRelationships.list` | `meistertask.api.taskRelationships.list` | `read` | Get all task relationships of a task. |
| `tasks.create` | `meistertask.api.tasks.create` | `destructive` | Create a task. The status can trash a task, and assigning a person can notify them. |
| `tasks.get` | `meistertask.api.tasks.get` | `read` | Get a task. Supply the record identifier to retrieve its current details. |
| `tasks.list` | `meistertask.api.tasks.list` | `read` | Get all available tasks. The response includes page metadata and the next page number when present. |
| `tasks.listByProject` | `meistertask.api.tasks.listByProject` | `read` | Get all tasks of a project. The response includes page metadata and the next page number when present. |
| `tasks.listBySection` | `meistertask.api.tasks.listBySection` | `read` | Get all tasks of a section. The response includes page metadata and the next page number when present. |
| `tasks.update` | `meistertask.api.tasks.update` | `destructive` | Update a task. The status can trash a task, and assigning a person can notify them. |
| `taskSubscriptions.create` | `meistertask.api.taskSubscriptions.create` | `destructive` | Create a task subscription. Subscribing a person makes them eligible for task notifications. |
| `taskSubscriptions.delete` | `meistertask.api.taskSubscriptions.delete` | `destructive` | Delete a task subscription. |
| `taskSubscriptions.list` | `meistertask.api.taskSubscriptions.list` | `read` | Get all task subscriptions of a task. |
| `workIntervals.create` | `meistertask.api.workIntervals.create` | `write` | Create or start a work interval for a task. |
| `workIntervals.delete` | `meistertask.api.workIntervals.delete` | `destructive` | Delete a work interval. |
| `workIntervals.listByProject` | `meistertask.api.workIntervals.listByProject` | `read` | Get all work intervals of a project. |
| `workIntervals.listByTask` | `meistertask.api.workIntervals.listByTask` | `read` | Get all work intervals of a task. |
| `workIntervals.update` | `meistertask.api.workIntervals.update` | `write` | Update or close a work interval. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/meistertask

## License

Apache-2.0
