# @corsair-dev/prefect

Watch Prefect Cloud flow runs, read their logs, start deployments, and manage schedules, work pools and automations.

## Install

```bash
pnpm add @corsair-dev/prefect
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.listServiceAccounts` | `prefect.api.access.listServiceAccounts` | `read` | List service accounts with access to the workspace. Uses limit and offset. |
| `access.listTeams` | `prefect.api.access.listTeams` | `read` | List teams with access to the workspace. Uses limit and offset. |
| `access.listUsers` | `prefect.api.access.listUsers` | `read` | List people with access to the workspace. Uses limit and offset. |
| `access.removeServiceAccount` | `prefect.api.access.removeServiceAccount` | `destructive` | Take away a service account's access to the workspace. Use the ID from access.listServiceAccounts. |
| `access.removeTeam` | `prefect.api.access.removeTeam` | `destructive` | Take away a team's access to the workspace. |
| `access.removeUser` | `prefect.api.access.removeUser` | `destructive` | Take away a person's access to the workspace. When their account role is Collaborator and this was their last workspace, they also lose their membership of the account. Use the ID from access.listUsers. |
| `access.saveServiceAccount` | `prefect.api.access.saveServiceAccount` | `destructive` | Give service accounts a role in the workspace, or change the role they have. |
| `access.saveTeams` | `prefect.api.access.saveTeams` | `destructive` | Give teams a role in the workspace, or change the role they have. |
| `access.saveUser` | `prefect.api.access.saveUser` | `destructive` | Give people a role in the workspace, or change the role they have. |
| `account.get` | `prefect.api.account.get` | `read` | Get the account: its plan, features, limits and settings. |
| `account.getSettings` | `prefect.api.account.getSettings` | `read` | Read the account settings. The data of a default result storage block is left out. |
| `account.getUsage` | `prefect.api.account.getUsage` | `read` | Read what the account has used. |
| `account.getUsageLimits` | `prefect.api.account.getUsageLimits` | `read` | Read what the plan allows. |
| `account.listDomains` | `prefect.api.account.listDomains` | `read` | List the email domains tied to the account. |
| `account.replaceDomains` | `prefect.api.account.replaceDomains` | `destructive` | Replace the account's list of email domains, which decides who can join through single sign-on. Domains you leave out are removed. |
| `account.update` | `prefect.api.account.update` | `destructive` | Change the account's name, handle, billing email or how long people stay signed in. A new handle changes the account's address. |
| `account.updateSettings` | `prefect.api.account.updateSettings` | `destructive` | Change account settings such as public workspaces, the IP allowlist, webhook authentication and AI log summaries. Some of them decide who can reach the account. |
| `accountRoles.get` | `prefect.api.accountRoles.get` | `read` | Get one account role. |
| `accountRoles.list` | `prefect.api.accountRoles.list` | `read` | List the account roles and their permissions. Uses limit and offset. |
| `agentSessions.getStatus` | `prefect.api.agentSessions.getStatus` | `read` | See whether an agent session is still going. |
| `agentSessions.getSummary` | `prefect.api.agentSessions.getSummary` | `read` | Get the outcome, tokens and tool calls of an agent session. |
| `agentSessions.list` | `prefect.api.agentSessions.list` | `read` | List the AI agent sessions recorded in the workspace. |
| `agentSessions.listActivity` | `prefect.api.agentSessions.listActivity` | `read` | List what happened in an agent session. |
| `artifacts.count` | `prefect.api.artifacts.count` | `read` | Count artifacts that match the filters. |
| `artifacts.create` | `prefect.api.artifacts.create` | `write` | Save an artifact such as a Markdown report, table or link. The same key makes a new version. |
| `artifacts.get` | `prefect.api.artifacts.get` | `read` | Get one artifact with its content. |
| `artifacts.getLatest` | `prefect.api.artifacts.getLatest` | `read` | Get the latest artifact with a key. |
| `artifacts.list` | `prefect.api.artifacts.list` | `read` | List artifacts, with filters for key, type, flow run and more. Uses limit and offset. |
| `artifacts.listLatest` | `prefect.api.artifacts.listLatest` | `read` | List the latest version of each artifact key. Uses limit and offset. |
| `artifacts.remove` | `prefect.api.artifacts.remove` | `destructive` | Delete an artifact. |
| `artifacts.update` | `prefect.api.artifacts.update` | `write` | Change an artifact's data, description or metadata. |
| `assets.get` | `prefect.api.assets.get` | `read` | Get one asset by its key, such as `s3://bucket/table`. |
| `assets.getNeighbors` | `prefect.api.assets.getNeighbors` | `read` | Get what an asset is made from and what is made from it. |
| `assets.list` | `prefect.api.assets.list` | `read` | List the assets that flows make. |
| `assets.listMaterializations` | `prefect.api.assets.listMaterializations` | `read` | List when assets were made and by which run. |
| `assets.nextPage` | `prefect.api.assets.nextPage` | `read` | Get the next page of assets.search. Pass next_page from the page before. |
| `assets.remove` | `prefect.api.assets.remove` | `destructive` | Delete an asset's record from Prefect. |
| `assets.search` | `prefect.api.assets.search` | `read` | Find assets by key, time or related resource. next_page leads to more. |
| `automations.count` | `prefect.api.automations.count` | `read` | Count automations. |
| `automations.create` | `prefect.api.automations.create` | `destructive` | Create an automation: a trigger and the actions to take. It is on unless enabled is false, and its actions can start or stop runs and send messages without asking. |
| `automations.get` | `prefect.api.automations.get` | `read` | Get one automation with its trigger and actions. |
| `automations.list` | `prefect.api.automations.list` | `read` | List automations. Uses limit and offset. |
| `automations.listByResource` | `prefect.api.automations.listByResource` | `read` | List the automations that involve a resource, such as `prefect.deployment.` and its ID. |
| `automations.remove` | `prefect.api.automations.remove` | `destructive` | Delete an automation. |
| `automations.replace` | `prefect.api.automations.replace` | `destructive` | Replace an automation. Everything you leave out goes back to its default, so read it with automations.get, change that record and send it back whole. |
| `automations.setEnabled` | `prefect.api.automations.setEnabled` | `destructive` | Turn an automation on or off. |
| `billing.get` | `prefect.api.billing.get` | `read` | Read the subscription and billing details. |
| `billing.getAlertThresholds` | `prefect.api.billing.getAlertThresholds` | `read` | Read when Prefect warns about credits or cost. |
| `billing.getRestrictions` | `prefect.api.billing.getRestrictions` | `read` | See what the subscription does not allow. |
| `billing.saveAlertThresholds` | `prefect.api.billing.saveAlertThresholds` | `write` | Set when Prefect warns about credits or cost. The list you send replaces the old one for that kind of alert. |
| `billing.updateSlots` | `prefect.api.billing.updateSlots` | `destructive` | Change how many extra users and workspaces the account pays for. Each number is the new total, not an addition. This changes the bill. |
| `blocks.count` | `prefect.api.blocks.count` | `read` | Count saved blocks. |
| `blocks.create` | `prefect.api.blocks.create` | `destructive` | Save a block, such as credentials or a storage location. A copy of another block needs its real secrets, because reads show asterisks. Get the type and schema IDs from blockTypes.list and blockTypes.listSchemas. |
| `blocks.get` | `prefect.api.blocks.get` | `read` | Get one block. Secret fields come back as asterisks. |
| `blocks.getAccess` | `prefect.api.blocks.getAccess` | `read` | See who can view and manage a block. |
| `blocks.getByName` | `prefect.api.blocks.getByName` | `read` | Get one block by its type's slug and its name. Secret fields come back as asterisks. |
| `blocks.list` | `prefect.api.blocks.list` | `read` | List saved blocks. Secret fields come back as asterisks. Uses limit and offset. |
| `blocks.remove` | `prefect.api.blocks.remove` | `destructive` | Delete a block. Flows and automations that use it fail. |
| `blocks.replaceAccess` | `prefect.api.blocks.replaceAccess` | `destructive` | Set who can view and manage a block. Anyone you leave out loses that access. |
| `blocks.update` | `prefect.api.blocks.update` | `destructive` | Change the fields of a block. Fields you leave out stay, unless merge_existing_data is false, which removes them. Flows use the new values. |
| `blockTypes.get` | `prefect.api.blockTypes.get` | `read` | Get one block type by its slug, such as `slack-webhook`. |
| `blockTypes.list` | `prefect.api.blockTypes.list` | `read` | List block types, the kinds of saved configuration. Uses limit and offset. |
| `blockTypes.listSchemas` | `prefect.api.blockTypes.listSchemas` | `read` | List block schemas, newest first. A block needs a schema ID and a type ID. Uses limit and offset. |
| `concurrencyLimits.create` | `prefect.api.concurrencyLimits.create` | `destructive` | Create a global concurrency limit. Runs that use its name start to wait for a slot. |
| `concurrencyLimits.get` | `prefect.api.concurrencyLimits.get` | `read` | Get one global concurrency limit by ID or name. |
| `concurrencyLimits.list` | `prefect.api.concurrencyLimits.list` | `read` | List global concurrency limits with the slots in use. Uses limit and offset. |
| `concurrencyLimits.remove` | `prefect.api.concurrencyLimits.remove` | `destructive` | Delete a global concurrency limit. Runs no longer wait for it. |
| `concurrencyLimits.update` | `prefect.api.concurrencyLimits.update` | `destructive` | Change a global concurrency limit. Set active_slots to 0 to free slots that a crashed run left behind. |
| `deployments.branch` | `prefect.api.deployments.branch` | `destructive` | Copy a deployment for a code branch. The copy can carry active schedules that start runs. |
| `deployments.count` | `prefect.api.deployments.count` | `read` | Count deployments that match the filters. |
| `deployments.create` | `prefect.api.deployments.create` | `destructive` | Create a deployment for a flow. If the flow already has one with this name, it is updated: its schedules are removed and replaced by the ones you send, so with none it stops running on its own, and its future auto-scheduled runs are deleted. An active schedule starts creating runs at once. |
| `deployments.get` | `prefect.api.deployments.get` | `read` | Get one deployment with its schedules, parameters and work pool. |
| `deployments.getAccess` | `prefect.api.deployments.getAccess` | `read` | See who can view, run and manage a deployment. |
| `deployments.getByName` | `prefect.api.deployments.getByName` | `read` | Get one deployment by flow name and deployment name. |
| `deployments.list` | `prefect.api.deployments.list` | `read` | List deployments, with filters for flows, runs, deployments and work pools. Uses limit and offset. |
| `deployments.pause` | `prefect.api.deployments.pause` | `destructive` | Pause a deployment. Its schedules stop, and auto-scheduled runs that are still in state Scheduled and never ran are deleted. A Pending run can still start, and runs you scheduled yourself stay. |
| `deployments.remove` | `prefect.api.deployments.remove` | `destructive` | Delete a deployment. Its schedules stop. This can't be undone. |
| `deployments.removeMany` | `prefect.api.deployments.removeMany` | `destructive` | Delete every deployment that matches a filter, up to limit. This can't be undone. Check the match with deployments.count first. |
| `deployments.replaceAccess` | `prefect.api.deployments.replaceAccess` | `destructive` | Set who can view, run and manage a deployment. Anyone you leave out loses that access. |
| `deployments.resume` | `prefect.api.deployments.resume` | `destructive` | Resume a paused deployment. Its active schedules create runs again. |
| `deployments.run` | `prefect.api.deployments.run` | `destructive` | Start a run of a deployment. It is scheduled for now unless you pass a state with a later scheduled_time. Parameters you leave out come from the deployment. Send idempotency_key so a repeated call can't start a second run. |
| `deployments.runMany` | `prefect.api.deployments.runMany` | `destructive` | Start several runs of one deployment in one call. Each entry takes the same fields as deployments.run. |
| `deployments.scheduleRuns` | `prefect.api.deployments.scheduleRuns` | `destructive` | Create the runs a deployment's schedules call for between two times. Times in the past make a backfill, which can start many runs at once. |
| `deployments.update` | `prefect.api.deployments.update` | `destructive` | Change a deployment: parameters, schedules, work pool, concurrency or whether it is paused. Prefect deletes its future auto-scheduled runs, and active schedules make new ones. parameters and job_variables replace the old ones. schedules replaces the old ones only when the deployment's schedules have no slug. When all have slugs, only the ones you name change: the others and an empty list keep starting runs. Use schedules.remove or deployments.pause to stop them. |
| `deploymentVersions.get` | `prefect.api.deploymentVersions.get` | `read` | Get one deployment version. |
| `deploymentVersions.list` | `prefect.api.deploymentVersions.list` | `read` | List a deployment's versions, a page at a time. |
| `deploymentVersions.promote` | `prefect.api.deploymentVersions.promote` | `destructive` | Make a version the live one. Later runs use it. |
| `deploymentVersions.remove` | `prefect.api.deploymentVersions.remove` | `destructive` | Delete a deployment version. |
| `events.count` | `prefect.api.events.count` | `read` | Count the workspace's events over time or by event or resource. |
| `events.create` | `prefect.api.events.create` | `destructive` | Send events to the workspace. They can start automations. |
| `events.list` | `prefect.api.events.list` | `read` | List the workspace's events in a period, by event name and resource. next_page leads to more. |
| `events.listAccount` | `prefect.api.events.listAccount` | `read` | List the account's audit events: sign-ins, access changes and keys. next_page leads to more. |
| `events.nextAccountPage` | `prefect.api.events.nextAccountPage` | `read` | Get the next page of events.listAccount. Pass next_page from the page before. |
| `events.nextPage` | `prefect.api.events.nextPage` | `read` | Get the next page of events.list. Pass next_page from the page before. |
| `executionPlans.countRuns` | `prefect.api.executionPlans.countRuns` | `read` | Count the runs of execution plans. |
| `executionPlans.listRuns` | `prefect.api.executionPlans.listRuns` | `read` | List the runs of execution plans. |
| `flowRunInputs.create` | `prefect.api.flowRunInputs.create` | `destructive` | Send an input to a flow run that waits for one. A running flow can act on it at once. |
| `flowRunInputs.get` | `prefect.api.flowRunInputs.get` | `read` | Read one input of a flow run. |
| `flowRunInputs.list` | `prefect.api.flowRunInputs.list` | `read` | List the inputs sent to a flow run, by key prefix. It returns one input unless you set limit. |
| `flowRunInputs.remove` | `prefect.api.flowRunInputs.remove` | `destructive` | Delete one input of a flow run. |
| `flowRuns.count` | `prefect.api.flowRuns.count` | `read` | Count flow runs that match the filters. |
| `flowRuns.get` | `prefect.api.flowRuns.get` | `read` | Get one flow run with its state, parameters and timing. |
| `flowRuns.getGraph` | `prefect.api.flowRuns.getGraph` | `read` | Get the task graph of a flow run with timing and dependencies. |
| `flowRuns.getHistory` | `prefect.api.flowRuns.getHistory` | `read` | Count flow runs by state over time, in intervals of a set length. |
| `flowRuns.getLateness` | `prefect.api.flowRuns.getLateness` | `read` | Get how late matching runs are on average, in seconds. A run that is overdue and has not started counts with its delay so far. |
| `flowRuns.getTokenUsage` | `prefect.api.flowRuns.getTokenUsage` | `read` | Get the AI tokens used by flow runs. |
| `flowRuns.list` | `prefect.api.flowRuns.list` | `read` | List flow runs, with filters for state, time, flow, deployment and work pool. Uses limit and offset. |
| `flowRuns.listArtifacts` | `prefect.api.flowRuns.listArtifacts` | `read` | List the artifacts a flow run made. |
| `flowRuns.listEvents` | `prefect.api.flowRuns.listEvents` | `read` | List the events of a flow run. |
| `flowRuns.listStates` | `prefect.api.flowRuns.listStates` | `read` | List every state a flow run has been through. |
| `flowRuns.remove` | `prefect.api.flowRuns.remove` | `destructive` | Delete a flow run with its task runs. This can't be undone. |
| `flowRuns.removeMany` | `prefect.api.flowRuns.removeMany` | `destructive` | Delete every flow run that matches a filter, up to limit. This can't be undone. Check the match with flowRuns.count first. With estimated_run_time in the filter, that count can differ. |
| `flowRuns.resume` | `prefect.api.flowRuns.resume` | `destructive` | Continue a paused or suspended flow run, with the input it waits for. |
| `flowRuns.setState` | `prefect.api.flowRuns.setState` | `destructive` | Move a flow run to another state. CANCELLING asks for it to be stopped, which a worker has to act on, so check flowRuns.get later. SCHEDULED runs it again. force skips Prefect's own rules. Read state in the reply for the state the run is in now: with status REJECT Prefect can put another one in its place, and ABORT or WAIT leave it as it was. |
| `flowRuns.setStateMany` | `prefect.api.flowRuns.setStateMany` | `destructive` | Move every matching flow run to another state, up to limit. CANCELLING asks for them to be stopped, which a worker has to act on. Check the match with flowRuns.count first. With estimated_run_time in the filter, that count can differ. |
| `flowRuns.update` | `prefect.api.flowRuns.update` | `destructive` | Change a flow run's name, tags, parameters or job variables. Parameters and job variables replace the old ones and only matter before the run starts. |
| `flowRuns.updateDetails` | `prefect.api.flowRuns.updateDetails` | `write` | Rename a flow run or change its tags. The tags you send replace the old ones. |
| `flowRuns.updateLabels` | `prefect.api.flowRuns.updateLabels` | `write` | Add or change labels on a flow run. Labels you leave out stay. |
| `flows.archive` | `prefect.api.flows.archive` | `destructive` | Archive a flow. The runs its deployments' schedules created and that have not started are deleted, late ones too. Runs you scheduled yourself stay. flows.unarchive brings the flow back, not those runs. A flow with an active schedule is refused with 409. |
| `flows.archiveMany` | `prefect.api.flows.archiveMany` | `destructive` | Archive every flow that matches a filter, up to limit. The runs their deployments' schedules created and that have not started are deleted, late ones too, and unarchiving does not bring those back. A flow with an active schedule is reported as BLOCKED. Check the match with flows.count first. |
| `flows.count` | `prefect.api.flows.count` | `read` | Count flows that match the filters. |
| `flows.create` | `prefect.api.flows.create` | `write` | Register a flow by name so deployments can use it. If the name exists, Prefect returns that flow unchanged. |
| `flows.get` | `prefect.api.flows.get` | `read` | Get one flow. |
| `flows.getByName` | `prefect.api.flows.getByName` | `read` | Get one flow by its exact name. |
| `flows.list` | `prefect.api.flows.list` | `read` | List flows, with filters for flows, runs, deployments and work pools. Uses limit and offset. |
| `flows.remove` | `prefect.api.flows.remove` | `destructive` | Delete a flow with its deployments and all its runs. This can't be undone. |
| `flows.removeMany` | `prefect.api.flows.removeMany` | `destructive` | Delete every flow that matches a filter, up to limit, with their deployments and runs. This can't be undone. Check the match with flows.count first. |
| `flows.unarchive` | `prefect.api.flows.unarchive` | `destructive` | Bring an archived flow back. |
| `flows.unarchiveMany` | `prefect.api.flows.unarchiveMany` | `destructive` | Bring back every archived flow that matches a filter, up to limit. |
| `flows.update` | `prefect.api.flows.update` | `write` | Change a flow's tags or labels. The tags you send replace the old ones. |
| `invitations.create` | `prefect.api.invitations.create` | `destructive` | Invite people to the account by email, each with a role. Prefect emails them, and takes back earlier invitations of the same person that are still open. |
| `invitations.get` | `prefect.api.invitations.get` | `read` | Get one invitation. |
| `invitations.list` | `prefect.api.invitations.list` | `read` | List invitations to the account. Uses limit and offset. |
| `invitations.revoke` | `prefect.api.invitations.revoke` | `destructive` | Take back an invitation, so its link stops working. |
| `logs.list` | `prefect.api.logs.list` | `read` | Read log lines, newest or oldest first. Filter by flow run, task run, level, time or text. Uses limit and offset. |
| `logs.summarize` | `prefect.api.logs.summarize` | `read` | Get Prefect's AI summary of a flow run's logs. It needs AI log summaries turned on for the account. |
| `managedAutomations.list` | `prefect.api.managedAutomations.list` | `read` | List the ready-made automations of the workspace. |
| `managedAutomations.listTypes` | `prefect.api.managedAutomations.listTypes` | `read` | List the kinds of ready-made automation and their settings. |
| `managedAutomations.remove` | `prefect.api.managedAutomations.remove` | `destructive` | Delete a ready-made automation from the workspace. |
| `managedAutomations.save` | `prefect.api.managedAutomations.save` | `destructive` | Turn on or change a ready-made automation. It can act on failing runs and send messages without asking. |
| `managedExecution.get` | `prefect.api.managedExecution.get` | `read` | Read the limits of Prefect Managed work pools. |
| `managedExecution.getUsage` | `prefect.api.managedExecution.getUsage` | `read` | Read how much Prefect Managed compute time was used. |
| `me.get` | `prefect.api.me.get` | `read` | Get the user or service account behind the key. |
| `me.listAccounts` | `prefect.api.me.listAccounts` | `read` | List the accounts this key can open. |
| `me.listScopes` | `prefect.api.me.listScopes` | `read` | List what this key may do in the connected workspace. Check it when a call answers 403. |
| `me.listWorkspaces` | `prefect.api.me.listWorkspaces` | `read` | List the workspaces this key can open, with their account and workspace IDs. |
| `members.count` | `prefect.api.members.count` | `read` | Count the people in the account. |
| `members.get` | `prefect.api.members.get` | `read` | Get one membership by its own ID, not the user's. |
| `members.getByServiceAccount` | `prefect.api.members.getByServiceAccount` | `read` | Get a service account's membership by its ID. |
| `members.getByUser` | `prefect.api.members.getByUser` | `read` | Get a person's membership by user ID. |
| `members.list` | `prefect.api.members.list` | `read` | List the people in the account with their roles. Uses limit and offset. |
| `members.remove` | `prefect.api.members.remove` | `destructive` | Remove a member from the account. They lose all access. |
| `members.setActive` | `prefect.api.members.setActive` | `destructive` | Turn a member's access to the account on or off. |
| `members.updateRole` | `prefect.api.members.updateRole` | `destructive` | Give a member another account role, which changes what they can do. |
| `metrics.getFlowRun` | `prefect.api.metrics.getFlowRun` | `read` | Read CPU, memory and other metrics of a flow run. |
| `metrics.listFlowRunNames` | `prefect.api.metrics.listFlowRunNames` | `read` | List the metrics a flow run recorded. |
| `publications.create` | `prefect.api.publications.create` | `destructive` | Share matching events with other workspaces in the account. |
| `publications.get` | `prefect.api.publications.get` | `read` | Get one event publication. |
| `publications.list` | `prefect.api.publications.list` | `read` | List the event publications this workspace shares with other workspaces. |
| `publications.listSubscribers` | `prefect.api.publications.listSubscribers` | `read` | List the workspaces that subscribe to a publication. |
| `publications.remove` | `prefect.api.publications.remove` | `destructive` | Delete an event publication. Its subscribers stop receiving events. |
| `publications.update` | `prefect.api.publications.update` | `destructive` | Change which events a publication shares, or turn it off. |
| `rateLimits.getApiUsage` | `prefect.api.rateLimits.getApiUsage` | `read` | Break down orchestration API usage by workspace, key or actor. |
| `rateLimits.getEventUsage` | `prefect.api.rateLimits.getEventUsage` | `read` | Break down event usage by workspace, key or actor. |
| `rateLimits.getStatus` | `prefect.api.rateLimits.getStatus` | `read` | See whether the account is close to its API rate limits. |
| `rateLimits.getUsage` | `prefect.api.rateLimits.getUsage` | `read` | Read API usage against the rate limits over a period. |
| `rateLimits.listAllocations` | `prefect.api.rateLimits.listAllocations` | `read` | List how the account's rate limit is shared between workspaces. |
| `rateLimits.saveAllocations` | `prefect.api.rateLimits.saveAllocations` | `destructive` | Share the account's rate limit between workspaces. Name every workspace of the account, or send an empty list to clear all shares. A workspace with a small share can have its runs refused. |
| `resources.list` | `prefect.api.resources.list` | `read` | Find resources that events name, such as flows, deployments and your own. next_page leads to more. |
| `resources.nextPage` | `prefect.api.resources.nextPage` | `read` | Get the next page of resources.list. Pass next_page from the page before. |
| `savedSearches.list` | `prefect.api.savedSearches.list` | `read` | List saved searches. Uses limit and offset. |
| `savedSearches.remove` | `prefect.api.savedSearches.remove` | `destructive` | Delete a saved search. |
| `savedSearches.save` | `prefect.api.savedSearches.save` | `write` | Save a search by name. One that exists with the name is replaced. |
| `schedules.create` | `prefect.api.schedules.create` | `destructive` | Add schedules to a deployment. An active one starts creating runs. |
| `schedules.list` | `prefect.api.schedules.list` | `read` | List a deployment's schedules. |
| `schedules.remove` | `prefect.api.schedules.remove` | `destructive` | Delete a schedule. The deployment's future auto-scheduled runs are deleted, and other active schedules make new ones. |
| `schedules.update` | `prefect.api.schedules.update` | `destructive` | Change a schedule or turn it on or off. The deployment's future auto-scheduled runs are deleted, and active schedules make new ones. |
| `serviceAccounts.create` | `prefect.api.serviceAccounts.create` | `destructive` | Create a service account with a role. The reply holds its API key once: save it, because no later call shows it. |
| `serviceAccounts.get` | `prefect.api.serviceAccounts.get` | `read` | Get one service account. |
| `serviceAccounts.list` | `prefect.api.serviceAccounts.list` | `read` | List service accounts. Uses limit and offset. Keys are never shown. |
| `serviceAccounts.listKeys` | `prefect.api.serviceAccounts.listKeys` | `read` | List a service account's keys with their names and expiry. The keys themselves are never shown. |
| `serviceAccounts.remove` | `prefect.api.serviceAccounts.remove` | `destructive` | Delete a service account. Everything that uses its key stops working. |
| `serviceAccounts.removeKey` | `prefect.api.serviceAccounts.removeKey` | `destructive` | Delete one key of a service account. Everything that uses it stops working. |
| `serviceAccounts.rotateKey` | `prefect.api.serviceAccounts.rotateKey` | `destructive` | Replace a service account's API key. The reply holds the new key once. The old key stops working now, or after old_key_expires_in_seconds. |
| `serviceAccounts.update` | `prefect.api.serviceAccounts.update` | `destructive` | Rename a service account or change its account role. |
| `slas.create` | `prefect.api.slas.create` | `destructive` | Create a service level agreement for a deployment. A breach makes an event that can start automations. |
| `slas.get` | `prefect.api.slas.get` | `read` | Get one service level agreement. |
| `slas.list` | `prefect.api.slas.list` | `read` | List service level agreements. Uses limit and offset. |
| `slas.remove` | `prefect.api.slas.remove` | `destructive` | Delete a service level agreement. |
| `slas.setEnabled` | `prefect.api.slas.setEnabled` | `destructive` | Turn a service level agreement on or off. |
| `subscriptions.create` | `prefect.api.subscriptions.create` | `destructive` | Receive another workspace's published events. They can start automations here. |
| `subscriptions.get` | `prefect.api.subscriptions.get` | `read` | Get one event subscription. |
| `subscriptions.list` | `prefect.api.subscriptions.list` | `read` | List the event publications this workspace subscribes to. |
| `subscriptions.remove` | `prefect.api.subscriptions.remove` | `destructive` | Stop receiving another workspace's events. |
| `subscriptions.update` | `prefect.api.subscriptions.update` | `destructive` | Change which events a subscription receives, or turn it off. |
| `tagLimits.get` | `prefect.api.tagLimits.get` | `read` | Get the concurrency limit on a task tag, with the task runs that hold a slot. |
| `tagLimits.list` | `prefect.api.tagLimits.list` | `read` | List the concurrency limits on task tags. Uses limit and offset. |
| `tagLimits.remove` | `prefect.api.tagLimits.remove` | `destructive` | Delete the concurrency limit on a task tag. |
| `tagLimits.reset` | `prefect.api.tagLimits.reset` | `destructive` | Free the slots of a tag's limit, for example after a crash. Task runs that still hold one keep running. |
| `tagLimits.save` | `prefect.api.tagLimits.save` | `destructive` | Limit how many task runs with a tag can run at once. A limit that exists for the tag is changed. |
| `tags.list` | `prefect.api.tags.list` | `read` | List the tags used in the workspace. |
| `tags.remove` | `prefect.api.tags.remove` | `destructive` | Delete a tag from everything in the workspace that has it. |
| `taskRuns.count` | `prefect.api.taskRuns.count` | `read` | Count task runs that match the filters. |
| `taskRuns.get` | `prefect.api.taskRuns.get` | `read` | Get one task run with its state and timing. |
| `taskRuns.getHistory` | `prefect.api.taskRuns.getHistory` | `read` | Count task runs by state over time, in intervals of a set length. |
| `taskRuns.list` | `prefect.api.taskRuns.list` | `read` | List task runs, with filters for state, flow run, flow and deployment. Uses limit and offset. |
| `taskRuns.listArtifacts` | `prefect.api.taskRuns.listArtifacts` | `read` | List the artifacts a task run made. |
| `taskRuns.listStates` | `prefect.api.taskRuns.listStates` | `read` | List every state a task run has been through. |
| `taskRuns.remove` | `prefect.api.taskRuns.remove` | `destructive` | Delete a task run. This can't be undone. |
| `taskRuns.rename` | `prefect.api.taskRuns.rename` | `write` | Rename a task run. |
| `teams.addMembers` | `prefect.api.teams.addMembers` | `destructive` | Add people or service accounts to a team, which gives them the team's access. |
| `teams.create` | `prefect.api.teams.create` | `write` | Create an empty team. |
| `teams.get` | `prefect.api.teams.get` | `read` | Get one team with its members. |
| `teams.list` | `prefect.api.teams.list` | `read` | List teams. Uses limit and offset. |
| `teams.remove` | `prefect.api.teams.remove` | `destructive` | Delete a team. Its members lose the access the team gave them. |
| `teams.removeMember` | `prefect.api.teams.removeMember` | `destructive` | Take someone out of a team. They lose the team's access. |
| `teams.update` | `prefect.api.teams.update` | `write` | Rename a team or change its description. Send both. Prefect does not document whether a description you leave out stays. |
| `traces.findByRun` | `prefect.api.traces.findByRun` | `read` | Find the trace and span of a flow run or task run. |
| `traces.get` | `prefect.api.traces.get` | `read` | Read the spans of a trace. |
| `variables.count` | `prefect.api.variables.count` | `read` | Count variables. |
| `variables.create` | `prefect.api.variables.create` | `destructive` | Create a variable. Flows read it the next time they run. A name that exists is refused. |
| `variables.get` | `prefect.api.variables.get` | `read` | Read one variable by ID. |
| `variables.getByName` | `prefect.api.variables.getByName` | `read` | Read one variable by name. |
| `variables.list` | `prefect.api.variables.list` | `read` | List variables with their values. Prefect stores them as plain text, so secrets belong in blocks. Uses limit and offset. |
| `variables.remove` | `prefect.api.variables.remove` | `destructive` | Delete a variable by ID. Flows that need it fail. |
| `variables.removeByName` | `prefect.api.variables.removeByName` | `destructive` | Delete a variable by name. Flows that need it fail. |
| `variables.update` | `prefect.api.variables.update` | `destructive` | Change a variable by ID. Flows use the new value the next time they read it. |
| `variables.updateByName` | `prefect.api.variables.updateByName` | `destructive` | Change a variable by name. Flows use the new value the next time they read it. |
| `webhooks.create` | `prefect.api.webhooks.create` | `destructive` | Create an inbound webhook, an address that turns HTTP calls into Prefect events. The reply holds its slug once: the address is `https://api.prefect.cloud/hooks/` and the slug. |
| `webhooks.get` | `prefect.api.webhooks.get` | `read` | Get one inbound webhook with its template. The slug is left out, because anyone who has it can send events. |
| `webhooks.list` | `prefect.api.webhooks.list` | `read` | List the workspace's inbound webhooks. Their address part, the slug, is left out, because anyone who has it can send events. |
| `webhooks.remove` | `prefect.api.webhooks.remove` | `destructive` | Delete an inbound webhook. Its address stops working. |
| `webhooks.replace` | `prefect.api.webhooks.replace` | `destructive` | Replace an inbound webhook. With service_account_id null it stops asking for a key. Read it with webhooks.get, change that record and send it back whole. |
| `webhooks.rotate` | `prefect.api.webhooks.rotate` | `destructive` | Give an inbound webhook a new address. The old one stops working. |
| `webhooks.setEnabled` | `prefect.api.webhooks.setEnabled` | `destructive` | Turn an inbound webhook on or off. |
| `workers.list` | `prefect.api.workers.list` | `read` | List the workers of a work pool and when they last reported. Uses limit and offset. |
| `workers.remove` | `prefect.api.workers.remove` | `destructive` | Delete a worker's record. A worker that is still running registers again. |
| `workPools.count` | `prefect.api.workPools.count` | `read` | Count work pools. |
| `workPools.create` | `prefect.api.workPools.create` | `destructive` | Create a work pool. Workers that match its type can pick it up. Managed and push pools run on paid compute. |
| `workPools.get` | `prefect.api.workPools.get` | `read` | Get one work pool with its base job template. |
| `workPools.getAccess` | `prefect.api.workPools.getAccess` | `read` | See who can view, run and manage a work pool. |
| `workPools.getConcurrency` | `prefect.api.workPools.getConcurrency` | `read` | See how many slots of a work pool are in use and by which runs. |
| `workPools.list` | `prefect.api.workPools.list` | `read` | List work pools with their status. Uses limit and offset. |
| `workPools.listTypes` | `prefect.api.workPools.listTypes` | `read` | List the kinds of work pool you can create, with their default job templates. |
| `workPools.remove` | `prefect.api.workPools.remove` | `destructive` | Delete a work pool with its queues. Deployments that use it stop running. |
| `workPools.replaceAccess` | `prefect.api.workPools.replaceAccess` | `destructive` | Set who can view, run and manage a work pool. Anyone you leave out loses that access. |
| `workPools.update` | `prefect.api.workPools.update` | `destructive` | Change a work pool: pause it, set its concurrency limit or replace its base job template. Pausing stops new runs from starting. |
| `workQueues.create` | `prefect.api.workQueues.create` | `destructive` | Add a queue to a work pool, with its priority and concurrency limit. |
| `workQueues.get` | `prefect.api.workQueues.get` | `read` | Get one queue of a work pool. |
| `workQueues.getStatus` | `prefect.api.workQueues.getStatus` | `read` | See whether a queue is healthy, when it was last polled and how many runs are late. |
| `workQueues.list` | `prefect.api.workQueues.list` | `read` | List the queues of a work pool. Uses limit and offset. |
| `workQueues.remove` | `prefect.api.workQueues.remove` | `destructive` | Delete a queue of a work pool. |
| `workQueues.update` | `prefect.api.workQueues.update` | `destructive` | Change a queue: pause it, or set its priority or concurrency limit. Pausing stops new runs from starting. |
| `workspaceRoles.create` | `prefect.api.workspaceRoles.create` | `destructive` | Create a workspace role from a list of scopes. |
| `workspaceRoles.get` | `prefect.api.workspaceRoles.get` | `read` | Get one workspace role. |
| `workspaceRoles.list` | `prefect.api.workspaceRoles.list` | `read` | List workspace roles and their scopes. Uses limit and offset. |
| `workspaceRoles.listScopes` | `prefect.api.workspaceRoles.listScopes` | `read` | List every scope a workspace role can hold. |
| `workspaceRoles.remove` | `prefect.api.workspaceRoles.remove` | `destructive` | Delete a workspace role. |
| `workspaceRoles.update` | `prefect.api.workspaceRoles.update` | `destructive` | Change a workspace role. Everyone who has it gains or loses those scopes. |
| `workspaces.create` | `prefect.api.workspaces.create` | `destructive` | Create a workspace. It counts towards the plan. This connection keeps using its own workspace, so connect the new one separately. |
| `workspaces.get` | `prefect.api.workspaces.get` | `read` | Get the connected workspace. |
| `workspaces.getSettings` | `prefect.api.workspaces.getSettings` | `read` | Read the connected workspace's settings. |
| `workspaces.list` | `prefect.api.workspaces.list` | `read` | List the workspaces in the account. Uses limit and offset. |
| `workspaces.update` | `prefect.api.workspaces.update` | `destructive` | Change the connected workspace's name, handle, description or default role. A new handle changes its address, and the default role decides what new members can do. |
| `workspaces.updateSettings` | `prefect.api.workspaces.updateSettings` | `destructive` | Change where the connected workspace stores results by default. |

## Auth

In Prefect Cloud, open your profile, then API keys, and create one. A service account key works too. Then open the workspace in your browser and copy its address.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/prefect

## License

Apache-2.0
