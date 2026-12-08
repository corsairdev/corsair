# @corsair-dev/lokalise

Manage Lokalise projects, translation keys and files, contributors, branches, and localization tasks.

## Install

```bash
pnpm add @corsair-dev/lokalise
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `paymentCards.create` | `lokalise.api.paymentCards.create` | `write` | Create a card (POST /payment_cards). |
| `paymentCards.delete` | `lokalise.api.paymentCards.delete` | `destructive` | Delete a card (DELETE /payment_cards/{card_id}). |
| `paymentCards.get` | `lokalise.api.paymentCards.get` | `read` | Retrieve a card (GET /payment_cards/{card_id}). |
| `paymentCards.list` | `lokalise.api.paymentCards.list` | `read` | List all cards (GET /payment_cards). |
| `projects.branches.create` | `lokalise.api.projects.branches.create` | `write` | Create a branch (POST /projects/{project_id}/branches). |
| `projects.branches.delete` | `lokalise.api.projects.branches.delete` | `destructive` | Delete a branch (DELETE /projects/{project_id}/branches/{branch_id}). |
| `projects.branches.get` | `lokalise.api.projects.branches.get` | `read` | Retrieve a branch (GET /projects/{project_id}/branches/{branch_id}). |
| `projects.branches.list` | `lokalise.api.projects.branches.list` | `read` | List all branches (GET /projects/{project_id}/branches). |
| `projects.branches.replace` | `lokalise.api.projects.branches.replace` | `write` | Update a branch (PUT /projects/{project_id}/branches/{branch_id}). |
| `projects.branchesMerge.create` | `lokalise.api.projects.branchesMerge.create` | `destructive` | Merge a branch (POST /projects/{project_id}/branches/{branch_id}/merge). |
| `projects.comments.list` | `lokalise.api.projects.comments.list` | `read` | List project comments. |
| `projects.contributors.create` | `lokalise.api.projects.contributors.create` | `write` | Create contributors (POST /projects/{project_id}/contributors). |
| `projects.contributors.delete` | `lokalise.api.projects.contributors.delete` | `destructive` | Delete a contributor. |
| `projects.contributors.get` | `lokalise.api.projects.contributors.get` | `read` | Retrieve a contributor. |
| `projects.contributors.list` | `lokalise.api.projects.contributors.list` | `read` | List all contributors. |
| `projects.contributors.replace` | `lokalise.api.projects.contributors.replace` | `write` | Update a contributor. |
| `projects.contributorsImport.create` | `lokalise.api.projects.contributorsImport.create` | `write` | Import contributors (POST /projects/{project_id}/contributors/import). |
| `projects.contributorsImport.deleteAll` | `lokalise.api.projects.contributorsImport.deleteAll` | `destructive` | Delete all contributors. |
| `projects.contributorsJobs.get` | `lokalise.api.projects.contributorsJobs.get` | `read` | Get bulk deletion job status. |
| `projects.contributorsMe.get` | `lokalise.api.projects.contributorsMe.get` | `read` | Retrieve a contributor representing user sending a query. |
| `projects.create` | `lokalise.api.projects.create` | `write` | Create a project (POST /projects). |
| `projects.customTranslationStatuses.create` | `lokalise.api.projects.customTranslationStatuses.create` | `write` | Create a status (POST /projects/{project_id}/custom_translation_statuses). |
| `projects.customTranslationStatuses.delete` | `lokalise.api.projects.customTranslationStatuses.delete` | `destructive` | Delete a status (DELETE /projects/{project_id}/custom_translation_statuses/{status_id}). |
| `projects.customTranslationStatuses.get` | `lokalise.api.projects.customTranslationStatuses.get` | `read` | Retrieve a status (GET /projects/{project_id}/custom_translation_statuses/{status_id}). |
| `projects.customTranslationStatuses.list` | `lokalise.api.projects.customTranslationStatuses.list` | `read` | List all statuses (GET /projects/{project_id}/custom_translation_statuses). |
| `projects.customTranslationStatuses.replace` | `lokalise.api.projects.customTranslationStatuses.replace` | `write` | Update a status (PUT /projects/{project_id}/custom_translation_statuses/{status_id}). |
| `projects.customTranslationStatusesColors.get` | `lokalise.api.projects.customTranslationStatusesColors.get` | `read` | Retrieve available colors. |
| `projects.delete` | `lokalise.api.projects.delete` | `destructive` | Delete a project (DELETE /projects/{project_id}). |
| `projects.empty.replace` | `lokalise.api.projects.empty.replace` | `destructive` | Empty a project (PUT /projects/{project_id}/empty). |
| `projects.files.delete` | `lokalise.api.projects.files.delete` | `destructive` | Delete a file (DELETE /projects/{project_id}/files/{file_id}). |
| `projects.files.list` | `lokalise.api.projects.files.list` | `read` | List all files (GET /projects/{project_id}/files). |
| `projects.filesAsyncDownload.create` | `lokalise.api.projects.filesAsyncDownload.create` | `write` | Download files (Async). |
| `projects.filesDownload.create` | `lokalise.api.projects.filesDownload.create` | `write` | Download files (POST /projects/{project_id}/files/download). |
| `projects.filesUpload.create` | `lokalise.api.projects.filesUpload.create` | `destructive` | Upload a file (POST /projects/{project_id}/files/upload). |
| `projects.get` | `lokalise.api.projects.get` | `read` | Retrieve a project (GET /projects/{project_id}). |
| `projects.glossaryTerms.create` | `lokalise.api.projects.glossaryTerms.create` | `write` | Create glossary terms. |
| `projects.glossaryTerms.deleteMany` | `lokalise.api.projects.glossaryTerms.deleteMany` | `destructive` | Delete glossary terms. |
| `projects.glossaryTerms.get` | `lokalise.api.projects.glossaryTerms.get` | `read` | Retrieve a glossary term. |
| `projects.glossaryTerms.list` | `lokalise.api.projects.glossaryTerms.list` | `read` | List glossary terms (GET /projects/{project_id}/glossary-terms). |
| `projects.glossaryTerms.replace` | `lokalise.api.projects.glossaryTerms.replace` | `write` | Update glossary terms. |
| `projects.keys.create` | `lokalise.api.projects.keys.create` | `write` | Create keys (POST /projects/{project_id}/keys). |
| `projects.keys.delete` | `lokalise.api.projects.keys.delete` | `destructive` | Delete a key (DELETE /projects/{project_id}/keys/{key_id}). |
| `projects.keys.deleteMany` | `lokalise.api.projects.keys.deleteMany` | `destructive` | Delete multiple keys. |
| `projects.keys.get` | `lokalise.api.projects.keys.get` | `read` | Retrieve a key (GET /projects/{project_id}/keys/{key_id}). |
| `projects.keys.list` | `lokalise.api.projects.keys.list` | `read` | List all keys (GET /projects/{project_id}/keys). |
| `projects.keys.replace` | `lokalise.api.projects.keys.replace` | `write` | Update a key (PUT /projects/{project_id}/keys/{key_id}). |
| `projects.keys.updateMany` | `lokalise.api.projects.keys.updateMany` | `write` | Multi-update (PUT /projects/{project_id}/keys). |
| `projects.keysComments.create` | `lokalise.api.projects.keysComments.create` | `write` | Create comments (POST /projects/{project_id}/keys/{key_id}/comments). |
| `projects.keysComments.delete` | `lokalise.api.projects.keysComments.delete` | `destructive` | Delete a comment (DELETE /projects/{project_id}/keys/{key_id}/comments/{comment_id}). |
| `projects.keysComments.get` | `lokalise.api.projects.keysComments.get` | `read` | Retrieve a comment (GET /projects/{project_id}/keys/{key_id}/comments/{comment_id}). |
| `projects.keysComments.list` | `lokalise.api.projects.keysComments.list` | `read` | List key comments (GET /projects/{project_id}/keys/{key_id}/comments). |
| `projects.keysSegments.get` | `lokalise.api.projects.keysSegments.get` | `read` | Retrieve a segment for key language. |
| `projects.keysSegments.list` | `lokalise.api.projects.keysSegments.list` | `read` | List all segments for key language. |
| `projects.keysSegments.replace` | `lokalise.api.projects.keysSegments.replace` | `write` | Update a segment (PUT /projects/{project_id}/keys/{key_id}/segments/{language_iso}/{segment_number}). |
| `projects.languages.create` | `lokalise.api.projects.languages.create` | `write` | Create languages (POST /projects/{project_id}/languages). |
| `projects.languages.delete` | `lokalise.api.projects.languages.delete` | `destructive` | Delete a language (DELETE /projects/{project_id}/languages/{lang_id}). |
| `projects.languages.get` | `lokalise.api.projects.languages.get` | `read` | Retrieve a language (GET /projects/{project_id}/languages/{lang_id}). |
| `projects.languages.list` | `lokalise.api.projects.languages.list` | `read` | List project languages. |
| `projects.languages.replace` | `lokalise.api.projects.languages.replace` | `write` | Update a language (PUT /projects/{project_id}/languages/{lang_id}). |
| `projects.list` | `lokalise.api.projects.list` | `read` | List all projects (GET /projects). |
| `projects.processes.get` | `lokalise.api.projects.processes.get` | `read` | Retrieve a process (GET /projects/{project_id}/processes/{process_id}). |
| `projects.processes.list` | `lokalise.api.projects.processes.list` | `read` | List all processes (GET /projects/{project_id}/processes). |
| `projects.replace` | `lokalise.api.projects.replace` | `write` | Update a project (PUT /projects/{project_id}). |
| `projects.screenshots.create` | `lokalise.api.projects.screenshots.create` | `write` | Create screenshots (POST /projects/{project_id}/screenshots). |
| `projects.screenshots.delete` | `lokalise.api.projects.screenshots.delete` | `destructive` | Delete a screenshot (DELETE /projects/{project_id}/screenshots/{screenshot_id}). |
| `projects.screenshots.get` | `lokalise.api.projects.screenshots.get` | `read` | Retrieve a screenshot. |
| `projects.screenshots.list` | `lokalise.api.projects.screenshots.list` | `read` | List all screenshots. |
| `projects.screenshots.replace` | `lokalise.api.projects.screenshots.replace` | `write` | Update a screenshot (PUT /projects/{project_id}/screenshots/{screenshot_id}). |
| `projects.snapshots.create` | `lokalise.api.projects.snapshots.create` | `write` | Create a snapshot (POST /projects/{project_id}/snapshots). |
| `projects.snapshots.delete` | `lokalise.api.projects.snapshots.delete` | `destructive` | Delete a snapshot (DELETE /projects/{project_id}/snapshots/{snapshot_id}). |
| `projects.snapshots.list` | `lokalise.api.projects.snapshots.list` | `read` | List all snapshots (GET /projects/{project_id}/snapshots). |
| `projects.snapshots.restore` | `lokalise.api.projects.snapshots.restore` | `destructive` | Restore a snapshot (POST /projects/{project_id}/snapshots/{snapshot_id}). |
| `projects.tasks.create` | `lokalise.api.projects.tasks.create` | `destructive` | Create a task (POST /projects/{project_id}/tasks). |
| `projects.tasks.delete` | `lokalise.api.projects.tasks.delete` | `destructive` | Delete a task (DELETE /projects/{project_id}/tasks/{task_id}). |
| `projects.tasks.get` | `lokalise.api.projects.tasks.get` | `read` | Retrieve a task (GET /projects/{project_id}/tasks/{task_id}). |
| `projects.tasks.list` | `lokalise.api.projects.tasks.list` | `read` | List all tasks (GET /projects/{project_id}/tasks). |
| `projects.tasks.replace` | `lokalise.api.projects.tasks.replace` | `destructive` | Update a task (PUT /projects/{project_id}/tasks/{task_id}). |
| `projects.tasksEditMetrics.get` | `lokalise.api.projects.tasksEditMetrics.get` | `read` | Retrieve task edit metrics. |
| `projects.tasksEditMetricsKeys.list` | `lokalise.api.projects.tasksEditMetricsKeys.list` | `read` | Retrieve task edit metrics by key. |
| `projects.tasksUsageMetrics.get` | `lokalise.api.projects.tasksUsageMetrics.get` | `read` | Retrieve task usage metrics. |
| `projects.tokens.create` | `lokalise.api.projects.tokens.create` | `write` | Create a service JWT token. |
| `projects.translations.get` | `lokalise.api.projects.translations.get` | `read` | Retrieve a translation. |
| `projects.translations.list` | `lokalise.api.projects.translations.list` | `read` | List all translations. |
| `projects.translations.replace` | `lokalise.api.projects.translations.replace` | `write` | Update a translation. |
| `projects.webhooks.create` | `lokalise.api.projects.webhooks.create` | `write` | Create a webhook (POST /projects/{project_id}/webhooks). |
| `projects.webhooks.delete` | `lokalise.api.projects.webhooks.delete` | `destructive` | Delete a webhook (DELETE /projects/{project_id}/webhooks/{webhook_id}). |
| `projects.webhooks.get` | `lokalise.api.projects.webhooks.get` | `read` | Retrieve a webhook (GET /projects/{project_id}/webhooks/{webhook_id}). |
| `projects.webhooks.list` | `lokalise.api.projects.webhooks.list` | `read` | List all webhooks (GET /projects/{project_id}/webhooks). |
| `projects.webhooks.replace` | `lokalise.api.projects.webhooks.replace` | `write` | Update a webhook (PUT /projects/{project_id}/webhooks/{webhook_id}). |
| `projects.webhooksSecretRegenerate.update` | `lokalise.api.projects.webhooksSecretRegenerate.update` | `destructive` | Regenerate a webhook secret. |
| `system.languages.list` | `lokalise.api.system.languages.list` | `read` | List system languages. |
| `teams.billingDetails.create` | `lokalise.api.teams.billingDetails.create` | `write` | Create team user billing details. |
| `teams.billingDetails.get` | `lokalise.api.teams.billingDetails.get` | `read` | Retrieve team user billing details. |
| `teams.billingDetails.replace` | `lokalise.api.teams.billingDetails.replace` | `write` | Update team user billing details. |
| `teams.get` | `lokalise.api.teams.get` | `read` | Get team details (GET /teams/{team_id}). |
| `teams.groups.create` | `lokalise.api.teams.groups.create` | `write` | Create a group (POST /teams/{team_id}/groups). |
| `teams.groups.delete` | `lokalise.api.teams.groups.delete` | `destructive` | Delete a group (DELETE /teams/{team_id}/groups/{group_id}). |
| `teams.groups.get` | `lokalise.api.teams.groups.get` | `read` | Retrieve a group (GET /teams/{team_id}/groups/{group_id}). |
| `teams.groups.list` | `lokalise.api.teams.groups.list` | `read` | List all groups (GET /teams/{team_id}/groups). |
| `teams.groups.replace` | `lokalise.api.teams.groups.replace` | `write` | Update a group (PUT /teams/{team_id}/groups/{group_id}). |
| `teams.groupsMembersAdd.replace` | `lokalise.api.teams.groupsMembersAdd.replace` | `write` | Add members to group. |
| `teams.groupsMembersRemove.replace` | `lokalise.api.teams.groupsMembersRemove.replace` | `write` | Remove members from group. |
| `teams.groupsProjectsAdd.replace` | `lokalise.api.teams.groupsProjectsAdd.replace` | `write` | Add projects to group. |
| `teams.groupsProjectsRemove.replace` | `lokalise.api.teams.groupsProjectsRemove.replace` | `write` | Remove projects from group. |
| `teams.list` | `lokalise.api.teams.list` | `read` | List all teams (GET /teams). |
| `teams.orders.create` | `lokalise.api.teams.orders.create` | `destructive` | Create an order (POST /teams/{team_id}/orders). |
| `teams.orders.get` | `lokalise.api.teams.orders.get` | `read` | Retrieve an order (GET /teams/{team_id}/orders/{order_id}). |
| `teams.orders.list` | `lokalise.api.teams.orders.list` | `read` | List all orders (GET /teams/{team_id}/orders). |
| `teams.projectsWorkflowRuns.get` | `lokalise.api.teams.projectsWorkflowRuns.get` | `read` | Get workflow run (GET /v1/teams/{teamId}/projects/{projectId}/workflow-runs/{runId}). |
| `teams.projectsWorkflowRuns.list` | `lokalise.api.teams.projectsWorkflowRuns.list` | `read` | List workflow runs (GET /v1/teams/{teamId}/projects/{projectId}/workflow-runs). |
| `teams.projectsWorkflows.get` | `lokalise.api.teams.projectsWorkflows.get` | `read` | Get workflow (GET /v1/teams/{teamId}/projects/{projectId}/workflows/{workflowId}). |
| `teams.projectsWorkflows.list` | `lokalise.api.teams.projectsWorkflows.list` | `read` | List workflows (GET /v1/teams/{teamId}/projects/{projectId}/workflows). |
| `teams.projectsWorkflowsActions.run` | `lokalise.api.teams.projectsWorkflowsActions.run` | `destructive` | Start a workflow run. |
| `teams.roles.list` | `lokalise.api.teams.roles.list` | `read` | List all permission templates for particular team. |
| `teams.translationProviders.get` | `lokalise.api.teams.translationProviders.get` | `read` | Retrieve a provider (GET /teams/{team_id}/translation_providers/{provider_id}). |
| `teams.translationProviders.list` | `lokalise.api.teams.translationProviders.list` | `read` | List all providers (GET /teams/{team_id}/translation_providers). |
| `teams.users.delete` | `lokalise.api.teams.users.delete` | `destructive` | Delete a team user (DELETE /teams/{team_id}/users/{user_id}). |
| `teams.users.get` | `lokalise.api.teams.users.get` | `read` | Retrieve a team user. |
| `teams.users.list` | `lokalise.api.teams.users.list` | `read` | List all team users (GET /teams/{team_id}/users). |
| `teams.users.replace` | `lokalise.api.teams.users.replace` | `write` | Update a team user (PUT /teams/{team_id}/users/{user_id}). |
| `users.get` | `lokalise.api.users.get` | `read` | Retrieve a basic user data. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lokalise

## License

Apache-2.0
