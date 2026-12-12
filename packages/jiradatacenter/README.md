# @corsair-dev/jiradatacenter

Manage issues, comments, and project metadata in Jira Data Center.

## Install

```bash
pnpm add @corsair-dev/jiradatacenter
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.create` | `jiradatacenter.api.comments.create` | `destructive` | Add a plain-text or Jira wiki markup comment. Jira can notify watchers. |
| `comments.delete` | `jiradatacenter.api.comments.delete` | `destructive` | Permanently delete an issue comment. |
| `comments.get` | `jiradatacenter.api.comments.get` | `read` | Get a comment by issue and comment IDs. |
| `comments.list` | `jiradatacenter.api.comments.list` | `read` | List issue comments along with the current page and total count. |
| `comments.update` | `jiradatacenter.api.comments.update` | `destructive` | Replace a comment’s text and optionally set its role or group visibility. |
| `instance.getCurrentUser` | `jiradatacenter.api.instance.getCurrentUser` | `read` | Get the PAT owner’s Jira username and profile metadata. |
| `instance.getServerInfo` | `jiradatacenter.api.instance.getServerInfo` | `read` | Read the Jira version and instance information. |
| `issues.assign` | `jiradatacenter.api.issues.assign` | `destructive` | Assign an issue by Jira username. Use null to unassign it. |
| `issues.create` | `jiradatacenter.api.issues.create` | `destructive` | Create an issue with project, issue type, summary, and any required instance-specific fields. |
| `issues.delete` | `jiradatacenter.api.issues.delete` | `destructive` | Permanently delete an issue. Optionally delete its subtasks too. |
| `issues.get` | `jiradatacenter.api.issues.get` | `read` | Get an issue’s visible fields by issue key or ID. |
| `issues.getEditMetadata` | `jiradatacenter.api.issues.getEditMetadata` | `read` | Get fields and allowed values for the current issue and user. |
| `issues.listTransitions` | `jiradatacenter.api.issues.listTransitions` | `read` | List applicable workflow transitions for the issue. |
| `issues.search` | `jiradatacenter.api.issues.search` | `read` | Search Jira issues with JQL and return the page counters and issue list. |
| `issues.transition` | `jiradatacenter.api.issues.transition` | `destructive` | Apply a workflow transition and supply any required fields. |
| `issues.update` | `jiradatacenter.api.issues.update` | `destructive` | Update issue fields or apply Jira field operations. Jira can send notifications. |
| `links.create` | `jiradatacenter.api.links.create` | `destructive` | Link two issues with a configured Jira relationship type. |
| `links.delete` | `jiradatacenter.api.links.delete` | `destructive` | Remove an issue relationship by link ID. |
| `links.get` | `jiradatacenter.api.links.get` | `read` | Get a relationship between Jira issues by link ID. |
| `metadata.listFields` | `jiradatacenter.api.metadata.listFields` | `read` | List Jira fields visible to the authenticated app. |
| `metadata.listIssueTypes` | `jiradatacenter.api.metadata.listIssueTypes` | `read` | List Jira issuetypes visible to the authenticated app. |
| `metadata.listLinkTypes` | `jiradatacenter.api.metadata.listLinkTypes` | `read` | List Jira linktypes visible to the authenticated app. |
| `metadata.listPriorities` | `jiradatacenter.api.metadata.listPriorities` | `read` | List Jira priorities visible to the authenticated app. |
| `metadata.listStatuses` | `jiradatacenter.api.metadata.listStatuses` | `read` | List Jira statuses visible to the authenticated app. |
| `projects.get` | `jiradatacenter.api.projects.get` | `read` | Get one project by key or numeric ID. |
| `projects.list` | `jiradatacenter.api.projects.list` | `read` | List projects visible to the current Jira account. |
| `projects.listComponents` | `jiradatacenter.api.projects.listComponents` | `read` | List a project’s components. |
| `projects.listStatuses` | `jiradatacenter.api.projects.listStatuses` | `read` | List a project’s statuses. |
| `projects.listVersions` | `jiradatacenter.api.projects.listVersions` | `read` | List a project’s versions. |
| `worklogs.create` | `jiradatacenter.api.worklogs.create` | `destructive` | Record time spent and apply the selected Jira estimate adjustment. |
| `worklogs.delete` | `jiradatacenter.api.worklogs.delete` | `destructive` | Permanently delete a worklog and leave the issue estimate unchanged. |
| `worklogs.get` | `jiradatacenter.api.worklogs.get` | `read` | Get a single worklog by issue and worklog IDs. |
| `worklogs.list` | `jiradatacenter.api.worklogs.list` | `read` | Get worklogs associated with an issue and its returned page counters. |

## Auth

Supply a Jira personal access token as `key` and the HTTPS instance URL as `baseUrl`, including any context path such as `https://jira.example.com/jira`. A saved account PAT and `base_url` override the default tenant's factory options. Named tenants require their own saved PAT and instance URL.

Jira Data Center 8.14 or later supports PATs. For Jira Cloud, use [the Jira plugin](https://docs.corsair.dev/plugins/jira).

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jiradatacenter

## License

Apache-2.0
