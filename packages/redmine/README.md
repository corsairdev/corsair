# Redmine for Corsair

Manage Redmine issues, projects, wiki pages, attachments, time entries, news and access.

## Connect

Use Redmine 6.1 with REST enabled. End the installation URL with a slash to keep every folder when the path looks like an issue or project page. Copy the installation URL and the API key under My account. HTTPS is required except on loopback. Start with projects.list and issues.list. Use offset and limit with total_count on paged lists. Upload attachments first. Pass the token, filename and content_type in issue.uploads. For files.create use file.token and file.filename. Supply wiki page titles as plain text. Deleting issues, notifying watchers and changing access need approval.

Redmine requires an API key for account.update. For OAuth, have an administrator register the client at /oauth/applications on that installation. Set server on the plugin and in the account. Register the exact HTTPS callback. Use the server’s permission names as scopes. Project and membership operations use project, member and version permissions. Issues, relations, watchers, news, wiki, time and file operations use their matching permissions. Admin is needed for user and group administration. Override scopes to omit capabilities you do not need.

view_project, search_project, add_project, edit_project, close_project, delete_project, select_project_publicity, select_project_modules, view_members, manage_members, manage_versions, add_subprojects, view_issues, add_issues, edit_issues, manage_issue_relations, manage_subtasks, set_issues_private, add_issue_notes, edit_issue_notes, view_private_notes, set_notes_private, delete_issues, view_issue_watchers, add_issue_watchers, delete_issue_watchers, manage_categories, view_time_entries, log_time, edit_time_entries, log_time_for_other_users, view_news, manage_news, view_files, manage_files, view_wiki_pages, view_wiki_edits, edit_wiki_pages, delete_wiki_pages, manage_related_issues. Add admin to scopes explicitly for user and group administration. Use the installation root or My account URL. A bare projects path is treated as part of the installation.

Built against Redmine 6.1 stable. No native signed webhook contract in that release. Excludes add-ons and the Documents API absent from this release. Text filters accept Redmine expressions. File transfers are capped at 256 MiB.

To run the optional live read, set REDMINE_SERVER, REDMINE_API_KEY and REDMINE_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { redmine } from "@corsair-dev/redmine"

const sdk = createCorsair({
  plugins: [redmine({server: process.env.REDMINE_SERVER, key: process.env.REDMINE_API_KEY})]
})
await sdk.redmine.api.account.get({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `account.get` | read | Read the connected profile without its API key. |
| `account.update` | destructive | Update your name, language or email preferences. |
| `issues.list` | read | List issues. |
| `issues.get` | read | Get one issue. |
| `issues.create` | write | Create an issue. Project notifications may reach watchers. Use issues.addWatcher for additional recipients. |
| `issues.update` | destructive | Move an issue, change visibility or add notes. Redmine may notify watchers. Use issues.addWatcher to subscribe someone. |
| `issues.delete` | destructive | Delete this issue, its sub-issues and their logged time. |
| `projects.list` | read | List projects. |
| `projects.get` | read | Get one project. |
| `projects.create` | destructive | Create project. |
| `projects.update` | destructive | Edit project. Supplied access lists replace existing entries. |
| `projects.delete` | destructive | Delete the project. |
| `memberships.list` | read | List memberships. |
| `memberships.get` | read | Get one membership. |
| `memberships.create` | destructive | Create membership. |
| `memberships.update` | destructive | Edit membership. Supplied access lists replace existing entries. |
| `memberships.delete` | destructive | Delete the membership. |
| `versions.list` | read | List versions. |
| `versions.get` | read | Get one version. |
| `versions.create` | destructive | Create version. |
| `versions.update` | destructive | Edit version. |
| `versions.delete` | destructive | Delete the version. |
| `categories.list` | read | List issue categories. |
| `categories.get` | read | Get one issue category. |
| `categories.create` | write | Create issue category. |
| `categories.update` | write | Edit issue category. |
| `categories.delete` | destructive | Delete the issue category. |
| `relations.list` | read | List relations. |
| `relations.get` | read | Get one relation. |
| `relations.create` | write | Create relation. |
| `relations.delete` | destructive | Delete the relation. |
| `timeEntries.list` | read | List time entries. |
| `timeEntries.get` | read | Get one time entry. |
| `timeEntries.create` | write | Create time entry. |
| `timeEntries.update` | write | Edit time entry. |
| `timeEntries.delete` | destructive | Delete the time entry. |
| `users.list` | read | List users. |
| `users.get` | read | Get one user. |
| `users.create` | destructive | Create user. |
| `users.update` | destructive | Edit user. |
| `users.delete` | destructive | Delete the user. |
| `groups.list` | read | List groups. |
| `groups.get` | read | Get one group. |
| `groups.create` | destructive | Create group. |
| `groups.update` | destructive | Edit group. Supplied access lists replace existing entries. |
| `groups.delete` | destructive | Delete the group. |
| `news.list` | read | List news. |
| `news.get` | read | Get one news. |
| `news.create` | destructive | Create news. May notify watchers. |
| `news.update` | destructive | Edit news. |
| `news.delete` | destructive | Delete the news. |
| `projects.editDetails` | write | Edit descriptive fields without moving the record or changing access. |
| `versions.editDetails` | write | Edit descriptive fields without moving the record or changing access. |
| `issues.editDetails` | write | Edit issue text and custom fields. Redmine may notify existing watchers. |
| `projects.archive` | destructive | Archive the project. |
| `projects.unarchive` | destructive | Unarchive the project. |
| `projects.close` | destructive | Close the project. |
| `projects.reopen` | destructive | Reopen the project. |
| `roles.list` | read | List roles. |
| `queries.list` | read | List queries. |
| `trackers.list` | read | List trackers. |
| `statuses.list` | read | List issue statuses. |
| `customFields.list` | read | List custom fields. |
| `activities.list` | read | List time entry activities. |
| `documentCategories.list` | read | List document categories. |
| `priorities.list` | read | List issue priorities. |
| `roles.get` | read | Get a role and its permissions. |
| `groups.addUser` | destructive | Grant group membership. |
| `groups.removeUser` | destructive | Remove group membership. |
| `issues.addWatcher` | destructive | Subscribe a watcher to notifications. |
| `issues.removeWatcher` | destructive | Unsubscribe a watcher. |
| `journals.update` | destructive | Edit an issue note or its visibility. |
| `news.listAll` | read | List visible news across projects. |
| `search.project` | read | Search visible content. |
| `search.all` | read | Search visible content. |
| `wiki.list` | read | List wiki page titles. |
| `wiki.getVersion` | read | Read the wiki page text. |
| `wiki.get` | read | Read the wiki page text. |
| `wiki.save` | destructive | Create a page or replace its entire text. Include version to detect conflicts. |
| `wiki.delete` | destructive | Delete a wiki page. |
| `attachments.upload` | write | Upload a file and return the one-time token for attachment. |
| `attachments.get` | read | Get attachment details. |
| `attachments.download` | read | Download the attachment file. |
| `attachments.thumbnail` | read | Download the attachment thumbnail. |
| `attachments.update` | write | Edit attachment metadata. |
| `attachments.delete` | destructive | Delete the attachment. |
| `files.list` | read | List project files. |
| `files.create` | destructive | Publish an uploaded file to the project and notify members. |
| `revisions.linkIssue` | write | Link a revision to an issue. |
| `revisions.unlinkIssue` | destructive | Remove a revision link. |
