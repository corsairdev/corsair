# @corsair-dev/convex

Convex plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/convex
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessTokens.createPersonal` | `convex.api.accessTokens.createPersonal` | `destructive` | Create a personal access token. Convex shows the token once. Needs a personal access token: a sign-in is refused. |
| `accessTokens.createTeam` | `convex.api.accessTokens.createTeam` | `destructive` | Create an access token for a whole team. Convex shows the token once. Needs a personal access token: a sign-in is refused. |
| `accessTokens.deletePersonal` | `convex.api.accessTokens.deletePersonal` | `destructive` | Delete a personal access token. Needs a personal access token: a sign-in is refused. |
| `accessTokens.deleteTeam` | `convex.api.accessTokens.deleteTeam` | `destructive` | Delete a team access token, named by its value or its name. Needs a personal access token: a sign-in is refused. |
| `accessTokens.listPersonal` | `convex.api.accessTokens.listPersonal` | `read` | List your personal access tokens. Needs a personal access token: a sign-in is refused. |
| `accessTokens.listTeam` | `convex.api.accessTokens.listTeam` | `read` | List the team access tokens you created. Needs a personal access token: a sign-in is refused. |
| `backups.cancel` | `convex.api.backups.cancel` | `write` | Cancel a backup that has not finished |
| `backups.delete` | `convex.api.backups.delete` | `destructive` | Delete a completed backup |
| `backups.deleteSchedule` | `convex.api.backups.deleteSchedule` | `destructive` | Stop a deployment's scheduled backups |
| `backups.download` | `convex.api.backups.download` | `read` | Download a completed backup of up to 100 MB as a zip file |
| `backups.get` | `convex.api.backups.get` | `read` | Get one backup and its state |
| `backups.getSchedule` | `convex.api.backups.getSchedule` | `read` | Get a deployment's backup schedule, or null when it has none |
| `backups.list` | `convex.api.backups.list` | `read` | List a deployment's backups, newest first |
| `backups.request` | `convex.api.backups.request` | `write` | Start a backup of a deployment. Follow it with backups.get |
| `backups.restore` | `convex.api.backups.restore` | `write` | Prepare to replace all of a deployment's tables with a backup. Nothing changes until imports.confirm |
| `backups.setSchedule` | `convex.api.backups.setSchedule` | `write` | Back up a deployment every day or every week. Needs a paid Convex plan. |
| `customDomains.create` | `convex.api.customDomains.create` | `write` | Add a custom domain to a deployment. Needs a paid Convex plan. |
| `customDomains.delete` | `convex.api.customDomains.delete` | `destructive` | Remove a custom domain from a Convex deployment |
| `customDomains.list` | `convex.api.customDomains.list` | `read` | List a deployment's custom domains and whether each is verified. Needs a paid Convex plan. |
| `customDomains.validate` | `convex.api.customDomains.validate` | `write` | Check again the DNS records of the domains that are not verified yet. Needs a paid Convex plan. |
| `customRoles.create` | `convex.api.customRoles.create` | `write` | Create a custom role. Needs a personal access token and Convex's Business plan. |
| `customRoles.delete` | `convex.api.customRoles.delete` | `destructive` | Delete a custom role that no member has. Needs a personal access token and Convex's Business plan. |
| `customRoles.list` | `convex.api.customRoles.list` | `read` | List a team's custom roles. Needs a personal access token and Convex's Business plan. |
| `customRoles.update` | `convex.api.customRoles.update` | `write` | Replace a custom role's name, description and permissions. Needs a personal access token and Convex's Business plan. |
| `data.getActiveSync` | `convex.api.data.getActiveSync` | `read` | Get how far one data sync is. Needs a paid Convex plan. |
| `data.listActiveSyncs` | `convex.api.data.listActiveSyncs` | `read` | List the data syncs of the last 3 days and how far each one is. Needs a paid Convex plan. |
| `data.sync` | `convex.api.data.sync` | `read` | Export documents page by page: everything first, then only what changed since the last cursor. Needs a paid Convex plan. |
| `defaultEnvironmentVariables.list` | `convex.api.defaultEnvironmentVariables.list` | `read` | List the environment variables that a project's new deployments start with, values included |
| `defaultEnvironmentVariables.update` | `convex.api.defaultEnvironmentVariables.update` | `write` | Set or delete the environment variables that a project's new deployments start with |
| `deployKeys.create` | `convex.api.deployKeys.create` | `destructive` | Create a deploy key for a Convex deployment. Convex shows the key once. A key made through a sign-in is not listed afterwards |
| `deployKeys.createPreview` | `convex.api.deployKeys.createPreview` | `destructive` | Create a key that deploys to a project's preview deployments. Convex shows the key once. A key made through a sign-in is not listed afterwards |
| `deployKeys.delete` | `convex.api.deployKeys.delete` | `destructive` | Delete a deploy key. Anything that deploys with it stops working |
| `deployKeys.deletePreview` | `convex.api.deployKeys.deletePreview` | `destructive` | Delete a preview deploy key |
| `deployKeys.list` | `convex.api.deployKeys.list` | `read` | List deploy keys for a Convex deployment |
| `deployKeys.listPreview` | `convex.api.deployKeys.listPreview` | `read` | List a project's preview deploy keys |
| `deployment.executeQueryBatch` | `convex.api.deployment.executeQueryBatch` | `read` | Execute a batch of Convex queries against a deployment |
| `deployment.getCanonicalUrls` | `convex.api.deployment.getCanonicalUrls` | `read` | Get the addresses a deployment uses for itself |
| `deployment.getCurrentUsage` | `convex.api.deployment.getCurrentUsage` | `read` | Get a deployment's usage for today and this month, per metric |
| `deployment.getInfo` | `convex.api.deployment.getInfo` | `read` | Get a deployment's project, team and type |
| `deployment.getQueryTimestamp` | `convex.api.deployment.getQueryTimestamp` | `read` | Get the current query timestamp for a Convex deployment |
| `deployment.listAuditLogEvents` | `convex.api.deployment.listAuditLogEvents` | `read` | List who changed what in a deployment since a time. Needs a paid Convex plan. |
| `deployment.listLogStreams` | `convex.api.deployment.listLogStreams` | `read` | List log streams configured for a Convex deployment. Convex replaced this call with integrations.list |
| `deployment.pause` | `convex.api.deployment.pause` | `destructive` | Stop a deployment. Its functions return errors until deployment.unpause. No data is deleted |
| `deployment.unpause` | `convex.api.deployment.unpause` | `write` | Start a paused deployment again. Scheduled jobs that waited run now |
| `deployment.updateCanonicalUrl` | `convex.api.deployment.updateCanonicalUrl` | `write` | Set or clear the address a deployment uses for itself |
| `deployments.create` | `convex.api.deployments.create` | `write` | Create a new deployment for a Convex project |
| `deployments.delete` | `convex.api.deployments.delete` | `destructive` | Delete a Convex deployment and all of its data and files |
| `deployments.get` | `convex.api.deployments.get` | `read` | Get details about a Convex cloud deployment |
| `deployments.getForProject` | `convex.api.deployments.getForProject` | `read` | Get one deployment of a project: its default dev or prod one, or one by reference |
| `deployments.getForProjectSlug` | `convex.api.deployments.getForProjectSlug` | `read` | Get one deployment of a project named by team and project slug |
| `deployments.list` | `convex.api.deployments.list` | `read` | List deployments for a Convex project |
| `deployments.listDeleted` | `convex.api.deployments.listDeleted` | `read` | List a project's deployments deleted in the last 7 days |
| `deployments.listForTeam` | `convex.api.deployments.listForTeam` | `read` | List, search and sort the deployments of every project in a team |
| `deployments.listLocal` | `convex.api.deployments.listLocal` | `read` | List the local deployments of a team's members |
| `deployments.mintAiGatewayJwt` | `convex.api.deployments.mintAiGatewayJwt` | `destructive` | Make a short-lived AI gateway token for a local deployment. Calls made with it use the team's AI gateway |
| `deployments.recover` | `convex.api.deployments.recover` | `write` | Bring back a deleted deployment that is still available for recovery |
| `deployments.transfer` | `convex.api.deployments.transfer` | `write` | Move a deployment to another project in the same team |
| `deployments.update` | `convex.api.deployments.update` | `write` | Update properties of an existing Convex deployment |
| `environmentVariables.list` | `convex.api.environmentVariables.list` | `read` | List a deployment's environment variables with their values. A secret is listed without its value |
| `environmentVariables.update` | `convex.api.environmentVariables.update` | `write` | Set or delete environment variables on a deployment. With dryRun it only says what would change |
| `functions.action` | `convex.api.functions.action` | `destructive` | Run one of the app's action functions, which can call other services |
| `functions.mutation` | `convex.api.functions.mutation` | `destructive` | Run one of the app's mutation functions, which can change or delete data |
| `functions.query` | `convex.api.functions.query` | `read` | Run one of the app's query functions |
| `functions.queryAtTimestamp` | `convex.api.functions.queryAtTimestamp` | `read` | Run a query function as of a timestamp from deployment.getQueryTimestamp |
| `functions.run` | `convex.api.functions.run` | `destructive` | Run a function by name when you do not know if it is a query, a mutation or an action |
| `imports.cancel` | `convex.api.imports.cancel` | `write` | Cancel an import that has not finished |
| `imports.completeUpload` | `convex.api.imports.completeUpload` | `write` | Say that every part of an import file is uploaded |
| `imports.confirm` | `convex.api.imports.confirm` | `destructive` | Run an import after its plan was reviewed. Depending on its mode it adds to or replaces tables |
| `imports.create` | `convex.api.imports.create` | `write` | Start an import into a deployment, with the file in this call or in parts after it. Nothing changes until imports.confirm |
| `imports.get` | `convex.api.imports.get` | `read` | Get an import's state, and its plan while it waits for imports.confirm |
| `imports.uploadPart` | `convex.api.imports.uploadPart` | `write` | Send one part of an import file. Every part but the last is 5 to 64 MB |
| `integrations.create` | `convex.api.integrations.create` | `write` | Send a deployment's logs or data to Datadog, Axiom, Sentry, PostHog, S3 or a webhook. Needs a paid Convex plan. |
| `integrations.delete` | `convex.api.integrations.delete` | `destructive` | Delete an integration |
| `integrations.get` | `convex.api.integrations.get` | `read` | Get one integration of a deployment |
| `integrations.list` | `convex.api.integrations.list` | `read` | List a deployment's log streams, error tracking and S3 export |
| `integrations.rotateWebhookSecret` | `convex.api.integrations.rotateWebhookSecret` | `destructive` | Replace a webhook integration's signing secret. The old secret stops working |
| `integrations.update` | `convex.api.integrations.update` | `write` | Change an integration. A field you leave out stays as it is |
| `platform.getTokenDetails` | `convex.api.platform.getTokenDetails` | `read` | Get which team the connection belongs to. For a personal access token it says only that it is one |
| `platform.listDeploymentClasses` | `convex.api.platform.listDeploymentClasses` | `read` | List the deployment classes available to a Convex team. Needs a personal access token: a sign-in is refused |
| `platform.listDeploymentRegions` | `convex.api.platform.listDeploymentRegions` | `read` | List the deployment regions available to a Convex team |
| `projects.create` | `convex.api.projects.create` | `write` | Create a new Convex project, optionally provisioning a deployment |
| `projects.delete` | `convex.api.projects.delete` | `destructive` | Delete a Convex project and all of its deployments |
| `projects.getById` | `convex.api.projects.getById` | `read` | Get a Convex project by its ID |
| `projects.getBySlug` | `convex.api.projects.getBySlug` | `read` | Get a Convex project by team identifier and project slug |
| `projects.list` | `convex.api.projects.list` | `read` | List projects in a Convex team |
| `projects.listDeleted` | `convex.api.projects.listDeleted` | `read` | List deleted projects that can still be recovered, newest first |
| `projects.listTags` | `convex.api.projects.listTags` | `read` | List the tags used on a team's projects |
| `projects.recover` | `convex.api.projects.recover` | `write` | Bring back a recently deleted project and its deployments |
| `projects.update` | `convex.api.projects.update` | `write` | Change a project's name, slug or tags |
| `team.cancelInvite` | `convex.api.team.cancelInvite` | `write` | Cancel an invitation nobody has accepted yet. Needs a personal access token: a sign-in is refused. |
| `team.invite` | `convex.api.team.invite` | `destructive` | Invite someone to a team by email. Needs a personal access token: a sign-in is refused. |
| `team.listAuditLogEvents` | `convex.api.team.listAuditLogEvents` | `read` | List who changed what in a team between two times. Needs a paid Convex plan. |
| `team.listInvites` | `convex.api.team.listInvites` | `read` | List the invitations nobody has accepted yet. Needs a personal access token: a sign-in is refused. |
| `team.listMembers` | `convex.api.team.listMembers` | `read` | List the members of a team. Needs a personal access token: a sign-in is refused. |
| `team.updateMemberRole` | `convex.api.team.updateMemberRole` | `write` | Change what a team member may do. Needs a personal access token: a sign-in is refused. |
| `usageLimits.create` | `convex.api.usageLimits.create` | `write` | Add a usage limit that warns, or disables the deployment, when a metric passes it. Development deployments take only disable |
| `usageLimits.delete` | `convex.api.usageLimits.delete` | `destructive` | Delete a usage limit |
| `usageLimits.list` | `convex.api.usageLimits.list` | `read` | List a deployment's usage limits |
| `usageLimits.update` | `convex.api.usageLimits.update` | `write` | Replace a usage limit |

## Auth

A Convex team or personal access token by default. Use `convex({ authType: 'managed' })` to let people sign in with Convex through Corsair Hub, or `convex({ authType: 'oauth_2' })` for your own Convex OAuth app.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/convex

## License

Apache-2.0
