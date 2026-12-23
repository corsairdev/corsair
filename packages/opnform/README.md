# @corsair-dev/opnform

Manage OpnForm workspaces, forms, submissions, exports, and webhook integrations.

## Install

```bash
pnpm add @corsair-dev/opnform
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `forms.create` | `opnform.api.forms.create` | `destructive` | Create a form with the supplied properties. Public visibility publishes the form immediately. |
| `forms.delete` | `opnform.api.forms.delete` | `destructive` | Delete a form so it is no longer available to respondents. |
| `forms.get` | `opnform.api.forms.get` | `read` | Fetch the form definition and field IDs by its slug. |
| `forms.listByWorkspace` | `opnform.api.forms.listByWorkspace` | `read` | List form summaries in one workspace. Use page and per_page to retrieve additional results. |
| `forms.update` | `opnform.api.forms.update` | `destructive` | Replace the form definition and its settings. Updates to a public form are immediately visible to respondents. |
| `integrationEvents.list` | `opnform.api.integrationEvents.list` | `read` | List recent attempts and retry eligibility for the specified form integration. |
| `integrationEvents.retry` | `opnform.api.integrationEvents.retry` | `destructive` | Retry an eligible failed delivery, sending its submission to the integration destination again. |
| `integrations.createWebhook` | `opnform.api.integrations.createWebhook` | `destructive` | Register a destination for form submissions. The signing secret and optional custom headers come from the account’s stored form configuration. |
| `integrations.delete` | `opnform.api.integrations.delete` | `destructive` | Delete the integration from the form and stop further deliveries. |
| `integrations.list` | `opnform.api.integrations.list` | `read` | List integration IDs, types and statuses for a form without returning webhook credentials. |
| `integrations.updateWebhook` | `opnform.api.integrations.updateWebhook` | `destructive` | Replace a webhook’s destination, status and signing settings for future submissions. |
| `invites.cancel` | `opnform.api.invites.cancel` | `destructive` | Cancel the pending workspace invitation so it can no longer be accepted. |
| `invites.list` | `opnform.api.invites.list` | `read` | List pending and accepted invitations for a workspace where you are an administrator. |
| `invites.resend` | `opnform.api.invites.resend` | `destructive` | Send another invitation email for a pending workspace invite. |
| `members.add` | `opnform.api.members.add` | `destructive` | Add an existing user or send a workspace invite to the specified email address. |
| `members.leave` | `opnform.api.members.leave` | `destructive` | Remove the current user’s membership and access to the workspace. |
| `members.list` | `opnform.api.members.list` | `read` | List the users who belong to the workspace and their current roles. |
| `members.remove` | `opnform.api.members.remove` | `destructive` | Remove the specified member’s access to the workspace. |
| `members.updateRole` | `opnform.api.members.updateRole` | `destructive` | Change the workspace access level of the selected member. |
| `submissions.create` | `opnform.api.submissions.create` | `destructive` | Send answers to a public form by slug. A completed submission can trigger the form’s integrations. |
| `submissions.delete` | `opnform.api.submissions.delete` | `destructive` | Delete an individual form response and the data attached to it. |
| `submissions.export` | `opnform.api.submissions.export` | `write` | Export selected columns of form responses as CSV. Large exports return a job ID for submissions.getExport. |
| `submissions.get` | `opnform.api.submissions.get` | `read` | Fetch one response by form and submission ID. Supply attachment_field to retrieve a submitted file without exposing its signed link. |
| `submissions.getExport` | `opnform.api.submissions.getExport` | `read` | Check an asynchronous export and optionally download its completed file as data. The private file URL is kept inside the plugin. |
| `submissions.list` | `opnform.api.submissions.list` | `read` | Page through submissions for a form and optionally filter by search text and completion status. |
| `submissions.update` | `opnform.api.submissions.update` | `destructive` | Update the answers and timing of a submission. Completed updates can send the form’s configured webhooks. |
| `workspaces.create` | `opnform.api.workspaces.create` | `write` | Create a named workspace and optionally set its icon. |
| `workspaces.delete` | `opnform.api.workspaces.delete` | `destructive` | Permanently delete a workspace, including its forms and their submissions. |
| `workspaces.list` | `opnform.api.workspaces.list` | `read` | List the workspaces accessible to the personal access token. |
| `workspaces.update` | `opnform.api.workspaces.update` | `write` | Set the workspace name and icon. Omitting the emoji clears the existing icon. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/opnform

## License

Apache-2.0
