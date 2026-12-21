# @corsair-dev/streak

Manage CRM pipelines and boxes, fields, contacts, organizations, tasks, teammates, comments and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/streak
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `boxes.batchDeleteBoxes` | `streak.api.boxes.batchDeleteBoxes` | `destructive` | Delete pipeline boxes. |
| `boxes.batchGetBoxes` | `streak.api.boxes.batchGetBoxes` | `read` | Get pipeline boxes by key. |
| `boxes.batchUpdateBoxes` | `streak.api.boxes.batchUpdateBoxes` | `destructive` | Update pipeline boxes. |
| `boxes.createBox` | `streak.api.boxes.createBox` | `write` | Create a box. |
| `boxes.deleteBox` | `streak.api.boxes.deleteBox` | `destructive` | Delete a box. |
| `boxes.getBox` | `streak.api.boxes.getBox` | `read` | Get box. |
| `boxes.getBoxField` | `streak.api.boxes.getBoxField` | `read` | Get box field. |
| `boxes.getBoxMarkdown` | `streak.api.boxes.getBoxMarkdown` | `read` | Get box markdown. |
| `boxes.getRecentBoxes` | `streak.api.boxes.getRecentBoxes` | `read` | List recently viewed boxes. |
| `boxes.getTimeline` | `streak.api.boxes.getTimeline` | `read` | Get box timeline. |
| `boxes.getTrendingBoxes` | `streak.api.boxes.getTrendingBoxes` | `read` | List trending boxes. |
| `boxes.listBoxes` | `streak.api.boxes.listBoxes` | `read` | List pipeline boxes. |
| `boxes.listBoxFields` | `streak.api.boxes.listBoxFields` | `read` | List box fields. |
| `boxes.listContactBoxes` | `streak.api.boxes.listContactBoxes` | `read` | List contact boxes. |
| `boxes.listOrganizationBoxes` | `streak.api.boxes.listOrganizationBoxes` | `read` | List organization boxes. |
| `boxes.updateBox` | `streak.api.boxes.updateBox` | `write` | Update a box. |
| `boxes.updateField` | `streak.api.boxes.updateField` | `write` | Update a box field. |
| `boxes.updateFields` | `streak.api.boxes.updateFields` | `write` | Update multiple box fields. |
| `comments.createComment` | `streak.api.comments.createComment` | `write` | Create comment. |
| `comments.deleteComment` | `streak.api.comments.deleteComment` | `destructive` | Delete comment. |
| `comments.getComment` | `streak.api.comments.getComment` | `read` | Get comment. |
| `comments.getComments` | `streak.api.comments.getComments` | `read` | List comments. |
| `comments.reactToComment` | `streak.api.comments.reactToComment` | `write` | React to comment. |
| `comments.unreactToComment` | `streak.api.comments.unreactToComment` | `write` | Remove comment reaction. |
| `comments.updateComment` | `streak.api.comments.updateComment` | `write` | Update comment. |
| `contacts.createContact` | `streak.api.contacts.createContact` | `write` | Create contact. |
| `contacts.createContactField` | `streak.api.contacts.createContactField` | `write` | Create contact field. |
| `contacts.deleteContact` | `streak.api.contacts.deleteContact` | `destructive` | Delete contact. |
| `contacts.deleteContactField` | `streak.api.contacts.deleteContactField` | `destructive` | Delete contact field. |
| `contacts.getContact` | `streak.api.contacts.getContact` | `read` | Get contact. |
| `contacts.getContactField` | `streak.api.contacts.getContactField` | `read` | Get contact field. |
| `contacts.getContacts` | `streak.api.contacts.getContacts` | `read` | Get contacts in bulk. |
| `contacts.listContactFields` | `streak.api.contacts.listContactFields` | `read` | List contact fields. |
| `contacts.listContacts` | `streak.api.contacts.listContacts` | `read` | List contacts. |
| `contacts.updateContact` | `streak.api.contacts.updateContact` | `write` | Update contact. |
| `contacts.updateContactField` | `streak.api.contacts.updateContactField` | `write` | Update contact field. |
| `contacts.updateContactFieldValue` | `streak.api.contacts.updateContactFieldValue` | `write` | Update contact field value. |
| `fields.create` | `streak.api.fields.create` | `write` | Create pipeline field. |
| `fields.delete` | `streak.api.fields.delete` | `destructive` | Delete pipeline field. |
| `fields.get` | `streak.api.fields.get` | `read` | Get pipeline field. |
| `fields.list` | `streak.api.fields.list` | `read` | List pipeline fields. |
| `fields.update` | `streak.api.fields.update` | `write` | Update pipeline field. |
| `meetings.createMeeting` | `streak.api.meetings.createMeeting` | `destructive` | Create meeting. |
| `meetings.deleteMeeting` | `streak.api.meetings.deleteMeeting` | `destructive` | Delete meeting. |
| `meetings.getMeeting` | `streak.api.meetings.getMeeting` | `read` | Get meeting. |
| `meetings.getMeetings` | `streak.api.meetings.getMeetings` | `read` | List meetings. |
| `meetings.updateMeeting` | `streak.api.meetings.updateMeeting` | `destructive` | Update meeting. |
| `organizations.createOrganization` | `streak.api.organizations.createOrganization` | `write` | Create an organization. |
| `organizations.createOrganizationField` | `streak.api.organizations.createOrganizationField` | `write` | Create organization field. |
| `organizations.deleteOrganization` | `streak.api.organizations.deleteOrganization` | `destructive` | Delete an organization. |
| `organizations.deleteOrganizationField` | `streak.api.organizations.deleteOrganizationField` | `destructive` | Delete organization field. |
| `organizations.getOrganization` | `streak.api.organizations.getOrganization` | `read` | Get an organization. |
| `organizations.getOrganizationField` | `streak.api.organizations.getOrganizationField` | `read` | Get organization field. |
| `organizations.getOrganizations` | `streak.api.organizations.getOrganizations` | `read` | Get organizations in a batch. |
| `organizations.listOrganizationFields` | `streak.api.organizations.listOrganizationFields` | `read` | List organization fields. |
| `organizations.listOrganizations` | `streak.api.organizations.listOrganizations` | `read` | List organizations. |
| `organizations.updateOrganization` | `streak.api.organizations.updateOrganization` | `write` | Update an organization. |
| `organizations.updateOrganizationField` | `streak.api.organizations.updateOrganizationField` | `write` | Update organization field. |
| `organizations.updateOrganizationFieldValue` | `streak.api.organizations.updateOrganizationFieldValue` | `write` | Update organization field value. |
| `pipelines.createPipeline` | `streak.api.pipelines.createPipeline` | `write` | Create pipeline. |
| `pipelines.deletePipeline` | `streak.api.pipelines.deletePipeline` | `destructive` | Delete pipeline. |
| `pipelines.getPipeline` | `streak.api.pipelines.getPipeline` | `read` | Get pipeline. |
| `pipelines.listPipelines` | `streak.api.pipelines.listPipelines` | `read` | List pipelines. |
| `pipelines.updatePipeline` | `streak.api.pipelines.updatePipeline` | `write` | Update pipeline. |
| `search.query` | `streak.api.search.query` | `read` | Search boxes, contacts, and organizations. |
| `snippets.createSnippet` | `streak.api.snippets.createSnippet` | `write` | Create a snippet. |
| `snippets.deleteSnippet` | `streak.api.snippets.deleteSnippet` | `destructive` | Delete a snippet. |
| `snippets.getSnippet` | `streak.api.snippets.getSnippet` | `read` | Get a snippet. |
| `snippets.listPipelineSnippets` | `streak.api.snippets.listPipelineSnippets` | `read` | List pipeline snippets. |
| `snippets.listSnippets` | `streak.api.snippets.listSnippets` | `read` | List snippets. |
| `snippets.updateSnippet` | `streak.api.snippets.updateSnippet` | `write` | Update a snippet. |
| `stages.create` | `streak.api.stages.create` | `write` | Create stage. |
| `stages.delete` | `streak.api.stages.delete` | `destructive` | Delete stage. |
| `stages.get` | `streak.api.stages.get` | `read` | Get stage. |
| `stages.list` | `streak.api.stages.list` | `read` | List stages. |
| `stages.update` | `streak.api.stages.update` | `write` | Update stage. |
| `tasks.createTask` | `streak.api.tasks.createTask` | `write` | Create task. |
| `tasks.deleteTask` | `streak.api.tasks.deleteTask` | `destructive` | Delete task. |
| `tasks.getAssignedTasks` | `streak.api.tasks.getAssignedTasks` | `read` | List upcoming tasks. |
| `tasks.getTask` | `streak.api.tasks.getTask` | `read` | Get task. |
| `tasks.getTasksForBox` | `streak.api.tasks.getTasksForBox` | `read` | List box tasks. |
| `tasks.updateTask` | `streak.api.tasks.updateTask` | `write` | Update task. |
| `teams.createTeam` | `streak.api.teams.createTeam` | `write` | Create team. |
| `teams.getCurrentUserTeams` | `streak.api.teams.getCurrentUserTeams` | `read` | List current user's teams. |
| `teams.getTeam` | `streak.api.teams.getTeam` | `read` | Get team. |
| `teams.updateTeam` | `streak.api.teams.updateTeam` | `write` | Update team. |
| `users.getCurrentUser` | `streak.api.users.getCurrentUser` | `read` | Get current user. |
| `users.getUser` | `streak.api.users.getUser` | `read` | Get user by key. |
| `users.getUserSettings` | `streak.api.users.getUserSettings` | `read` | Get user settings. |
| `users.getUsersOnTeam` | `streak.api.users.getUsersOnTeam` | `read` | Get all users on team. |
| `users.updateUser` | `streak.api.users.updateUser` | `write` | Update user by key. |
| `users.updateUserSettings` | `streak.api.users.updateUserSettings` | `write` | Update user settings. |
| `webhooks.createWebHook` | `streak.api.webhooks.createWebHook` | `destructive` | Create a webhook. |
| `webhooks.createWebHookForPipeline` | `streak.api.webhooks.createWebHookForPipeline` | `destructive` | Create a pipeline webhook. |
| `webhooks.createWebHookForTeam` | `streak.api.webhooks.createWebHookForTeam` | `destructive` | Create a team webhook. |
| `webhooks.deleteWebHook` | `streak.api.webhooks.deleteWebHook` | `destructive` | Delete a webhook. |
| `webhooks.getWebHook` | `streak.api.webhooks.getWebHook` | `read` | Get a webhook. |
| `webhooks.getWebHooksForPipeline` | `streak.api.webhooks.getWebHooksForPipeline` | `read` | List pipeline webhooks. |
| `webhooks.getWebHooksForTeam` | `streak.api.webhooks.getWebHooksForTeam` | `read` | List team webhooks. |
| `webhooks.updateWebHook` | `streak.api.webhooks.updateWebHook` | `destructive` | Update a webhook. |

## Auth

Store the Streak API key for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/streak

## License

Apache-2.0
