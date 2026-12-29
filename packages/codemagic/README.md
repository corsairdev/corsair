# @corsair-dev/codemagic

Start, cancel and follow Codemagic mobile CI/CD builds, and manage apps, build schedules, environment variable groups, tester groups, app previews, CodePush updates, team members, analytics and billing.

## Install

```bash
pnpm add @corsair-dev/codemagic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.getBuildDurationPercentiles` | `codemagic.api.analytics.getBuildDurationPercentiles` | `read` | Returns build duration percentiles for a team (25th, 50th and 75th unless percentile lists others). period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow. |
| `analytics.getBuilds` | `codemagic.api.analytics.getBuilds` | `read` | Returns a team's build counts over time. period_from and period_to (ISO 8601) set the window. |
| `analytics.getBuildsByStatus` | `codemagic.api.analytics.getBuildsByStatus` | `read` | Returns how many of a team's builds finished, failed, were canceled or timed out. period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow. |
| `analytics.getBuildsByStatusOverTime` | `codemagic.api.analytics.getBuildsByStatusOverTime` | `read` | Returns a team's build counts per status over time. period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow. |
| `analytics.getQueuedTimePercentiles` | `codemagic.api.analytics.getQueuedTimePercentiles` | `read` | Returns percentiles of how long a team's builds waited in the queue (25th, 50th and 75th unless percentile lists others). period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow. |
| `analytics.getSummary` | `codemagic.api.analytics.getSummary` | `read` | Returns a team's build usage summary: build count, total build duration and how many apps were built. period_from and period_to (ISO 8601) set the window. |
| `apps.add` | `codemagic.api.apps.add` | `write` | Adds a Git repository to Codemagic as an app, from its SSH or HTTPS clone URL (repositoryUrl); teamId adds it to a team you administer. A public repository needs no key. Legacy route on api.codemagic.io (the v3 API has no app creation). |
| `apps.addPrivate` | `codemagic.api.apps.addPrivate` | `destructive` | Adds a private Git repository as an app with an SSH key: repositoryUrl, sshKey.data (the base64-encoded private key file) and sshKey.passphrase (null for none); projectType flutter-app for a Flutter app; teamId for a team you administer. The key is a credential Codemagic keeps, so this is rated destructive. Legacy route on api.codemagic.io. |
| `apps.get` | `codemagic.api.apps.get` | `read` | Returns an app: name, team, repository, where its settings come from (codemagic.yaml or the Workflow Editor), project type, last build id and whether it is archived. |
| `apps.list` | `codemagic.api.apps.list` | `read` | Lists the apps you can reach, filtered by name; pages with page and page_size (up to 100). |
| `apps.listForTeam` | `codemagic.api.apps.listForTeam` | `read` | Lists a team's apps, filtered by app id or name; pages with page and page_size (up to 100). |
| `apps.listWorkflows` | `codemagic.api.apps.listWorkflows` | `read` | Lists an app's workflows. Workflows defined in codemagic.yaml are only known once a build has read the file. |
| `artifacts.createPublicUrl` | `codemagic.api.artifacts.createPublicUrl` | `destructive` | Creates a public download URL for a build artifact that works without a token until expiresAt (UNIX seconds, in the future: for an hour, the current time in seconds plus 3600). Anyone with the URL can download the artifact. Take the three parts from the artifact's `download` in builds.get. Legacy route on api.codemagic.io. |
| `artifacts.download` | `codemagic.api.artifacts.download` | `read` | Downloads a build artifact (an .ipa, .apk, .aab, log archive, ...). Take artifact_group, artifact_id and file_name from the artifact's `download` in builds.get (absent when Codemagic's URL has another form). Legacy route on api.codemagic.io. |
| `auditLog.deleteConnector` | `codemagic.api.auditLog.deleteConnector` | `destructive` | Turns off the team's Audit Log Connector and deletes its settings, including the AWS credentials it wrote with. |
| `auditLog.download` | `codemagic.api.auditLog.download` | `read` | Downloads the team's audit log as CSV: who did what, and when, in the team. |
| `auditLog.getConnector` | `codemagic.api.auditLog.getConnector` | `read` | Returns the team's Audit Log Connector settings: whether it is on, the AWS S3 bucket and access key id it writes to (never the secret key), and the last sync result. |
| `auditLog.updateConnector` | `codemagic.api.auditLog.updateConnector` | `destructive` | Sets the team's Audit Log Connector: Codemagic writes the audit log to the AWS S3 bucket with the AWS access key id and secret key given. The secret key is a credential, so this is rated destructive. |
| `billing.cards.list` | `codemagic.api.billing.cards.list` | `read` | Lists the cards saved for a team's billing: owner, brand, last four digits and expiry (never the full number); pages with cursor and page_size. |
| `billing.customer.get` | `codemagic.api.billing.customer.get` | `read` | Returns the team's billing customer record with its default payment method. Codemagic may send other billing fields too; only the default payment method is part of the contract. |
| `billing.customer.setDefaultPaymentMethod` | `codemagic.api.billing.customer.setDefaultPaymentMethod` | `destructive` | Sets the card the team's billing customer is charged to by default (type card and the card's provider_id from billing.cards.list). |
| `billing.invoices.list` | `codemagic.api.billing.invoices.list` | `read` | Lists a team's invoices, newest first; pages with cursor and page_size. |
| `billing.previewInvoice` | `codemagic.api.billing.previewInvoice` | `read` | Previews the invoice for chosen line items. Nothing is bought. |
| `billing.subscriptions.applyPromotionCode` | `codemagic.api.billing.subscriptions.applyPromotionCode` | `destructive` | Applies a promotion code to a team's subscription, which changes what the team pays. |
| `billing.subscriptions.cancel` | `codemagic.api.billing.subscriptions.cancel` | `destructive` | Cancels a team's subscription (202); the team falls back to the free allowance when the paid period ends. |
| `billing.subscriptions.create` | `codemagic.api.billing.subscriptions.create` | `destructive` | Creates a paid subscription for a team. Codemagic charges the team's payment method. |
| `billing.subscriptions.get` | `codemagic.api.billing.subscriptions.get` | `destructive` | Returns a team's subscription: pricing model, status, category, trial end, its items and, while the first payment waits on a 3-D Secure check, sca_secret (a Stripe client secret), so this read is rated destructive. |
| `billing.subscriptions.getInvoicePreview` | `codemagic.api.billing.subscriptions.getInvoicePreview` | `read` | Previews the next invoice of a team's subscription: line items, subtotal, taxes, discounts, total and billing period. |
| `billing.subscriptions.list` | `codemagic.api.billing.subscriptions.list` | `read` | Lists a team's subscriptions: pricing model, status, category and trial end. |
| `billing.subscriptions.listInvoices` | `codemagic.api.billing.subscriptions.listInvoices` | `read` | Lists the invoices of a team's subscription, newest first; pages with cursor and page_size. |
| `billing.subscriptions.setDefaultPaymentMethod` | `codemagic.api.billing.subscriptions.setDefaultPaymentMethod` | `destructive` | Sets the card a team's subscription is charged to (type card and the card's provider_id from billing.cards.list). |
| `billing.updateFeatures` | `codemagic.api.billing.updateFeatures` | `destructive` | Changes the paid features of a team's subscription, which changes what the team pays. |
| `builds.cancel` | `codemagic.api.builds.cancel` | `destructive` | Cancels a running build and releases its machine; the build's work so far is lost. A finished build answers an error. |
| `builds.get` | `codemagic.api.builds.get` | `read` | Returns a build: status, app, workflow, branch or tag, commit, start and finish times, and its artifacts: name, size, type, version and, when the artifact's URL has the /artifacts/<artifact_group>/<artifact_id>/<file_name> form, `download` (those three parts, which artifacts.download and artifacts.createPublicUrl take); otherwise no `download`. Codemagic also sends a short-lived download URL that works without the API token; the plugin leaves it out. |
| `builds.getRemoteAccess` | `codemagic.api.builds.getRemoteAccess` | `destructive` | Returns how to reach a running build's machine: an SSH script URL and VNC host, port, user name and password. The password is a secret, so this read is rated destructive. |
| `builds.list` | `codemagic.api.builds.list` | `read` | Lists a team's builds, newest first, filtered by app, status, workflow, branch, tag or label; pages with cursor. |
| `builds.listActions` | `codemagic.api.builds.listActions` | `read` | Lists the steps of a build in order: name, type, script, status, start and finish times, and whether the step has test results; pages with page and page_size. |
| `builds.start` | `codemagic.api.builds.start` | `destructive` | Starts a build of an app: workflow_id (a codemagic.yaml workflow key or a Workflow Editor workflow id) and exactly one of branch or tag; optional labels, instance type, priority, workflow inputs and environment overrides, and ssh_access_enabled (opens SSH and VNC access to the build machine while it runs). The workflow's own publishing steps run too: a release workflow can upload to App Store Connect, Google Play or other stores. Builds use the team's build minutes, billed past the plan's free allowance. |
| `buildSchedules.create` | `codemagic.api.buildSchedules.create` | `destructive` | Creates a schedule that starts builds of a workflow on a branch at set times. Each scheduled build uses build minutes. |
| `buildSchedules.delete` | `codemagic.api.buildSchedules.delete` | `destructive` | Deletes a build schedule of an app; builds it already started keep running. |
| `buildSchedules.list` | `codemagic.api.buildSchedules.list` | `read` | Lists an app's build schedules. A schedule starts one workflow on the given weekdays at the given hour (UTC); schedules are started once an hour, so a change counts from the next full hour. A schedule runs only while its workflow_source (ui for the Workflow Editor, file for codemagic.yaml) matches how the app is configured; pages with page and page_size (up to 100). |
| `buildSchedules.update` | `codemagic.api.buildSchedules.update` | `destructive` | Replaces a build schedule's workflow, branch and times. Each scheduled build uses build minutes. |
| `caches.delete` | `codemagic.api.caches.delete` | `destructive` | Deletes one build cache of an app (asynchronously, 202). Legacy route on api.codemagic.io. |
| `caches.deleteAll` | `codemagic.api.caches.deleteAll` | `destructive` | Deletes every build cache of an app. Codemagic answers 202 with the ids it is deleting and deletes them asynchronously. Legacy route on api.codemagic.io. |
| `caches.list` | `codemagic.api.caches.list` | `read` | Lists an app's build caches: id, workflow, size in bytes and when each was last used. Legacy route on api.codemagic.io. |
| `codePush.accessKeys.create` | `codemagic.api.codePush.accessKeys.create` | `destructive` | Creates a CodePush access key for a team. The answer holds its token once (a secret that can publish updates), so this is rated destructive. |
| `codePush.accessKeys.delete` | `codemagic.api.codePush.accessKeys.delete` | `destructive` | Deletes a CodePush access key; tools that publish updates with it stop working. |
| `codePush.accessKeys.list` | `codemagic.api.codePush.accessKeys.list` | `read` | Lists a team's CodePush access keys: name, creator, creation and expiry. Tokens are not returned; pages with page and page_size (up to 100). |
| `codePush.deploymentKeys.list` | `codemagic.api.codePush.deploymentKeys.list` | `destructive` | Lists a CodePush project's deployment keys. An app built with a key pulls that deployment's updates, so the keys are secrets and this read is rated destructive; pages with page and page_size (up to 100). |
| `codePush.deployments.getUsage` | `codemagic.api.codePush.deployments.getUsage` | `read` | Returns a CodePush deployment's usage over time for one metric: download_count, deployment_succeeded_count or deployment_failed_count. period_from and period_to (ISO 8601) set the window. |
| `codePush.getAccount` | `codemagic.api.codePush.getAccount` | `read` | Returns whether CodePush (over-the-air updates for React Native apps) is set up for you, and the team it runs under. |
| `codePush.getUsage` | `codemagic.api.codePush.getUsage` | `read` | Returns a team's CodePush usage over time with a summary. period_from and period_to (ISO 8601) set the window. |
| `codePush.projects.list` | `codemagic.api.codePush.projects.list` | `read` | Lists a team's CodePush projects with their deployment channels and last update; pages with page and page_size. |
| `codePush.releases.list` | `codemagic.api.codePush.releases.list` | `read` | Lists the releases of a CodePush deployment, newest first: version, app version, release time, status and summary; pages with page and page_size. |
| `dashboards.get` | `codemagic.api.dashboards.get` | `read` | Returns a shared build dashboard by its uuid. Codemagic answers it without a token; the plugin still needs a stored API key. |
| `dashboards.listBuilds` | `codemagic.api.dashboards.listBuilds` | `read` | Lists the builds shown on a shared build dashboard; pages with cursor. Codemagic answers it without a token; the plugin still needs a stored API key. |
| `dashboards.rename` | `codemagic.api.dashboards.rename` | `write` | Renames a build dashboard; its shared link stays the same. |
| `externalRecipients.add` | `codemagic.api.externalRecipients.add` | `destructive` | Registers email addresses outside the team as build notification recipients. Codemagic can email them build results. |
| `externalRecipients.list` | `codemagic.api.externalRecipients.list` | `read` | Lists the email addresses outside the team that get its build notifications; pages with page and page_size. |
| `externalRecipients.remove` | `codemagic.api.externalRecipients.remove` | `destructive` | Removes the recipient from this team. An address that has not confirmed, or that bounced or unsubscribed, is retained internally so that removing and re-adding it cannot be used to send it repeated confirmation requests. |
| `invitations.create` | `codemagic.api.invitations.create` | `destructive` | Invites a person to a team by email with a role; Codemagic emails them an invitation link. |
| `invitations.getByCode` | `codemagic.api.invitations.getByCode` | `read` | Returns a team invitation from the code in its invitation link (team name, role, inviter). Codemagic answers it without a token; the plugin still needs a stored API key. |
| `invitations.list` | `codemagic.api.invitations.list` | `read` | Lists a team's pending invitations: email, roles, status, creation and expiry, filtered by role, scope or app; pages with page and page_size. |
| `invitations.revoke` | `codemagic.api.invitations.revoke` | `destructive` | Revokes a pending team invitation; its link stops working. |
| `members.list` | `codemagic.api.members.list` | `read` | Lists a team's members: role, team roles, app grants, email, name and join date, filtered by user id, role, scope (team or app) or app; pages with page and page_size. |
| `members.remove` | `codemagic.api.members.remove` | `destructive` | Removes a member from a team; they lose access to its apps and builds. |
| `members.update` | `codemagic.api.members.update` | `destructive` | Changes a member's team role or the apps they can reach (role, or roles with app grants). It changes what that person can read and do in the team. |
| `meta.get` | `codemagic.api.meta.get` | `read` | Returns meta information about Codemagic, including a list of public IP addresses in use. These IP addresses are in CIDR notation (https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation). If needed, you can use an online conversion tool to convert from CIDR notation to IP address ranges. Please note that these IP addresses may change from time to time, so if you use them for IP whitelisting or any kind of automation, we strongly encourage you to regularly monitor our API. |
| `meta.getShorebird` | `codemagic.api.meta.getShorebird` | `read` | Returns the Flutter versions Codemagic's Shorebird integration supports and the Shorebird version it uses. Codemagic answers it without a token; the plugin still needs a stored API key. |
| `previews.get` | `codemagic.api.previews.get` | `destructive` | Returns an app preview: platform, app, build, artifact, creation, expiry, once stopped when it was deleted, and the streaming_public_key that opens a running preview's stream (rated destructive, like previews.share). |
| `previews.getShared` | `codemagic.api.previews.getShared` | `read` | Returns a shared app preview by the shared_preview_id previews.share returns. Codemagic answers it without a token; the plugin still needs a stored API key. |
| `previews.list` | `codemagic.api.previews.list` | `destructive` | Lists a team's app previews: platform, app, build, artifact, creation and expiry, and the streaming_public_key that opens a running preview's stream (rated destructive, like previews.share); pages with page and page_size. |
| `previews.share` | `codemagic.api.previews.share` | `destructive` | Shares an app preview: the answer has shared_preview_id, which previews.getShared takes. Anyone with the shared preview can use the running app. |
| `previews.start` | `codemagic.api.previews.start` | `destructive` | Starts an app preview of a build: the app runs on a cloud simulator or emulator you can open in a browser. Previews use build minutes. |
| `previews.stop` | `codemagic.api.previews.stop` | `destructive` | Stops an app preview and releases its simulator or emulator; shared links to it stop working. |
| `teams.get` | `codemagic.api.teams.get` | `read` | Returns a team: id, name, icon, creation time and whether it is a personal account. |
| `teams.getAllowedEmailDomains` | `codemagic.api.teams.getAllowedEmailDomains` | `read` | Returns the email domains the team's build notifications may be sent to. |
| `teams.list` | `codemagic.api.teams.list` | `read` | Lists the teams you belong to, your personal account included (personal: true tells it apart). With an OAuth access token, lists the teams the token was granted, whatever its scopes; pages with page and page_size (up to 100). |
| `teams.listRoles` | `codemagic.api.teams.listRoles` | `read` | Every role that can be held in the team, most privileged first, with the permissions it grants. A personal account lists only `owner`, with what owning a personal account grants. |
| `teams.transferOwnership` | `codemagic.api.teams.transferOwnership` | `destructive` | Transfers ownership of a team to another member. You lose owner rights. |
| `teams.updateAllowedEmailDomains` | `codemagic.api.teams.updateAllowedEmailDomains` | `destructive` | Replaces the email domains build notifications may be sent to. |
| `testerGroups.contacts.delete` | `codemagic.api.testerGroups.contacts.delete` | `destructive` | Removes a contact from a tester group; builds published to the group stop notifying them. |
| `testerGroups.contacts.import` | `codemagic.api.testerGroups.contacts.import` | `destructive` | Adds tester contacts (emails) to a tester group in bulk. Builds published to the group notify them. |
| `testerGroups.contacts.list` | `codemagic.api.testerGroups.contacts.list` | `read` | Lists a tester group's contacts: email, status, when added and when confirmed; pages with page and page_size. |
| `testerGroups.create` | `codemagic.api.testerGroups.create` | `write` | Creates a tester group for an app, by name. Contacts are added with testerGroups.contacts.import. |
| `testerGroups.delete` | `codemagic.api.testerGroups.delete` | `destructive` | Deletes a tester group and its contact list. |
| `testerGroups.get` | `codemagic.api.testerGroups.get` | `read` | Returns a tester group: id, name and creation time. |
| `testerGroups.list` | `codemagic.api.testerGroups.list` | `read` | Lists an app's tester groups (the groups its builds can be published to for testing); pages with page and page_size. |
| `testerGroups.update` | `codemagic.api.testerGroups.update` | `write` | Renames a tester group; its contacts stay. |
| `user.get` | `codemagic.api.user.get` | `read` | Returns the user the API token belongs to: id, email, name and avatar URL. |
| `user.getPreferences` | `codemagic.api.user.getPreferences` | `read` | Returns your Codemagic UI preferences: theme, selected team, whether navigation is expanded, onboarding flow and pinned apps per team. |
| `user.getTeamPermissions` | `codemagic.api.user.getTeamPermissions` | `read` | With an OAuth access token, the permissions the token may use. A team the token wasn't granted returns 404. |
| `user.listNotifications` | `codemagic.api.user.listNotifications` | `read` | Lists your Codemagic notifications: category, text and the link each points to; pages with page and page_size. |
| `user.revokeApiKey` | `codemagic.api.user.revokeApiKey` | `destructive` | Revokes your Codemagic API token: the token this plugin uses stops working at once. A new one is shown under Account settings > API token. |
| `user.updatePreferences` | `codemagic.api.user.updatePreferences` | `write` | Changes your Codemagic UI preferences (theme, selected team, expanded navigation, onboarding flow, pinned apps); fields left out keep their value. |
| `user.updateProfile` | `codemagic.api.user.updateProfile` | `write` | Updates your Codemagic profile (name and other profile fields). |
| `variableGroups.createForApp` | `codemagic.api.variableGroups.createForApp` | `write` | Creates an environment variable group for an app, by name. Variables are added with variables.import. |
| `variableGroups.createForTeam` | `codemagic.api.variableGroups.createForTeam` | `write` | Creates a team environment variable group, by name, with advanced security settings that limit which apps may use it. |
| `variableGroups.delete` | `codemagic.api.variableGroups.delete` | `destructive` | Deletes a variable group and every variable in it. |
| `variableGroups.get` | `codemagic.api.variableGroups.get` | `read` | Returns a variable group: id, name and, for a team's group, its advanced security settings (whether they are on and which apps may use the group). |
| `variableGroups.listForApp` | `codemagic.api.variableGroups.listForApp` | `read` | Lists an app's environment variable groups (codemagic.yaml imports them by name); pages with page and page_size. |
| `variableGroups.listForTeam` | `codemagic.api.variableGroups.listForTeam` | `read` | Lists a team's environment variable groups (shared by its apps); pages with page and page_size. |
| `variableGroups.update` | `codemagic.api.variableGroups.update` | `destructive` | Renames a variable group or changes a team group's advanced security settings (whether they are on and which apps may read its variables, secure ones included). Rated destructive, since it can open a team's secrets to more builds. |
| `variables.delete` | `codemagic.api.variables.delete` | `destructive` | Deletes a variable from a group; builds that import the group stop getting it. |
| `variables.get` | `codemagic.api.variables.get` | `read` | Returns one variable of a group. Secure variables come back with value null; the others with their value. |
| `variables.import` | `codemagic.api.variables.import` | `destructive` | Adds variables to a group in bulk (name, value, secure). Builds that import the group get them as environment variables; secure values are never shown again. |
| `variables.list` | `codemagic.api.variables.list` | `read` | Lists the variables of a group, filtered by search. Secure variables come back with value null; the others with their value; pages with page and page_size (up to 100). |
| `variables.update` | `codemagic.api.variables.update` | `destructive` | Changes a variable's name, value or secure flag. Builds that import the group get the new value. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/codemagic

## License

Apache-2.0
