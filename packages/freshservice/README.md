# @corsair-dev/freshservice

Work with Freshservice through its documented REST API (110 operations).

## Install

```bash
pnpm add @corsair-dev/freshservice
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.create` | `freshservice.api.agents.create` | `write` | Create an Agent in Freshservice. |
| `agents.delete` | `freshservice.api.agents.delete` | `destructive` | Deactivate an Agent in Freshservice. |
| `agents.forget` | `freshservice.api.agents.forget` | `destructive` | Forget an Agent in Freshservice. |
| `agents.get` | `freshservice.api.agents.get` | `read` | View an Agent in Freshservice. |
| `agents.list` | `freshservice.api.agents.list` | `read` | List all Agents in Freshservice. |
| `agents.update` | `freshservice.api.agents.update` | `write` | Update an Agent in Freshservice. |
| `approvalChainRule.update` | `freshservice.api.approvalChainRule.update` | `write` | Update approval chain rule for a service request |
| `approvalGroups.create` | `freshservice.api.approvalGroups.create` | `write` | Create Approval Groups for a Service Request |
| `approvalGroups.list` | `freshservice.api.approvalGroups.list` | `read` | List all Ticket Approval Groups |
| `approvalGroups.listForChanges` | `freshservice.api.approvalGroups.listForChanges` | `read` | List all Approval Groups within a Change |
| `approvalGroups.update` | `freshservice.api.approvalGroups.update` | `write` | Update Approval Group In A Service Request |
| `approvalGroups.updateForChanges` | `freshservice.api.approvalGroups.updateForChanges` | `write` | Update Approval Group In A Change Request |
| `approvals.cancel` | `freshservice.api.approvals.cancel` | `destructive` | Cancel an approval in Freshservice. |
| `approvals.cancelForChanges` | `freshservice.api.approvals.cancelForChanges` | `destructive` | Cancel a Change Approval |
| `approvals.create` | `freshservice.api.approvals.create` | `destructive` | Request Approval for a Service Request |
| `approvals.get` | `freshservice.api.approvals.get` | `read` | View an Approval in Freshservice. |
| `approvals.getForChanges` | `freshservice.api.approvals.getForChanges` | `read` | View a Change Approval |
| `approvals.list` | `freshservice.api.approvals.list` | `read` | List all Ticket Approvals |
| `approvals.listForChanges` | `freshservice.api.approvals.listForChanges` | `read` | List all Change Approvals |
| `assets.create` | `freshservice.api.assets.create` | `write` | Create an Asset in Freshservice. |
| `assets.delete` | `freshservice.api.assets.delete` | `destructive` | Delete an Asset in Freshservice. |
| `assets.get` | `freshservice.api.assets.get` | `read` | View an Asset in Freshservice. |
| `assets.list` | `freshservice.api.assets.list` | `read` | List assets in Freshservice. |
| `assets.update` | `freshservice.api.assets.update` | `write` | Update an Asset in Freshservice. |
| `changes.create` | `freshservice.api.changes.create` | `write` | Create a Change in Freshservice. |
| `changes.delete` | `freshservice.api.changes.delete` | `destructive` | Delete a Change in Freshservice. |
| `changes.get` | `freshservice.api.changes.get` | `read` | View a Change in Freshservice. |
| `changes.list` | `freshservice.api.changes.list` | `read` | View List of Changes |
| `changes.moveWorkspace` | `freshservice.api.changes.moveWorkspace` | `write` | Move a Change in Freshservice. |
| `changes.update` | `freshservice.api.changes.update` | `write` | Update a Change in Freshservice. |
| `communications.create` | `freshservice.api.communications.create` | `destructive` | Trigger email for a major incident |
| `communications.get` | `freshservice.api.communications.get` | `read` | Retrieve specific emails using ID |
| `communications.list` | `freshservice.api.communications.list` | `read` | Retrieve emails related to a ticket |
| `components.create` | `freshservice.api.components.create` | `write` | Create a Component in Freshservice. |
| `components.list` | `freshservice.api.components.list` | `read` | List all Asset Components |
| `components.update` | `freshservice.api.components.update` | `write` | Update a Component in Freshservice. |
| `contracts.list` | `freshservice.api.contracts.list` | `read` | List all associated Contracts |
| `conversations.list` | `freshservice.api.conversations.list` | `read` | List all Conversations of a Ticket |
| `csatResponse.list` | `freshservice.api.csatResponse.list` | `read` | CSAT Response in Freshservice. |
| `departments.create` | `freshservice.api.departments.create` | `write` | Create a Department in Freshservice. |
| `departments.delete` | `freshservice.api.departments.delete` | `destructive` | Delete a Department in Freshservice. |
| `departments.get` | `freshservice.api.departments.get` | `read` | View a Department in Freshservice. |
| `departments.list` | `freshservice.api.departments.list` | `read` | List all Departments |
| `departments.update` | `freshservice.api.departments.update` | `write` | Update a Department in Freshservice. |
| `groups.create` | `freshservice.api.groups.create` | `write` | Create a Group in Freshservice. |
| `groups.delete` | `freshservice.api.groups.delete` | `destructive` | Delete a Group in Freshservice. |
| `groups.get` | `freshservice.api.groups.get` | `read` | View a Group in Freshservice. |
| `groups.list` | `freshservice.api.groups.list` | `read` | List all Groups in Freshservice. |
| `groups.update` | `freshservice.api.groups.update` | `write` | Update a Group in Freshservice. |
| `locations.create` | `freshservice.api.locations.create` | `write` | Create a Location in Freshservice. |
| `locations.delete` | `freshservice.api.locations.delete` | `destructive` | Delete a Location in Freshservice. |
| `locations.get` | `freshservice.api.locations.get` | `read` | View a Location in Freshservice. |
| `locations.list` | `freshservice.api.locations.list` | `read` | List all Locations in Freshservice. |
| `locations.update` | `freshservice.api.locations.update` | `write` | Update a Location in Freshservice. |
| `notes.create` | `freshservice.api.notes.create` | `write` | Create a note in Freshservice. |
| `notes.createForChanges` | `freshservice.api.notes.createForChanges` | `write` | Create a Note in Freshservice. |
| `notes.createForReleases` | `freshservice.api.notes.createForReleases` | `write` | Create a note in Freshservice. |
| `notes.delete` | `freshservice.api.notes.delete` | `destructive` | Delete a note in Freshservice. |
| `notes.deleteForChanges` | `freshservice.api.notes.deleteForChanges` | `destructive` | Delete a Note in Freshservice. |
| `notes.deleteForReleases` | `freshservice.api.notes.deleteForReleases` | `destructive` | Delete a note in Freshservice. |
| `notes.list` | `freshservice.api.notes.list` | `read` | View all notes in Freshservice. |
| `notes.listForChanges` | `freshservice.api.notes.listForChanges` | `read` | View all Notes in Freshservice. |
| `notes.listForReleases` | `freshservice.api.notes.listForReleases` | `read` | View all notes in Freshservice. |
| `notes.update` | `freshservice.api.notes.update` | `write` | Update a Note in Freshservice. |
| `problems.create` | `freshservice.api.problems.create` | `write` | Create a Problem in Freshservice. |
| `problems.delete` | `freshservice.api.problems.delete` | `destructive` | Delete a Problem in Freshservice. |
| `problems.get` | `freshservice.api.problems.get` | `read` | View a Problem in Freshservice. |
| `problems.list` | `freshservice.api.problems.list` | `read` | View List of Problems |
| `problems.moveWorkspace` | `freshservice.api.problems.moveWorkspace` | `write` | Move a Problem in Freshservice. |
| `problems.update` | `freshservice.api.problems.update` | `write` | Update a Problem in Freshservice. |
| `releases.delete` | `freshservice.api.releases.delete` | `destructive` | Delete a Release in Freshservice. |
| `releases.get` | `freshservice.api.releases.get` | `read` | View a Release in Freshservice. |
| `releases.list` | `freshservice.api.releases.list` | `read` | Filter Releases in Freshservice. |
| `releases.moveWorkspace` | `freshservice.api.releases.moveWorkspace` | `write` | Move a Release in Freshservice. |
| `releases.update` | `freshservice.api.releases.update` | `write` | Update a Release in Freshservice. |
| `requesters.delete` | `freshservice.api.requesters.delete` | `destructive` | Deactivate a Requester/Contact |
| `requesters.forget` | `freshservice.api.requesters.forget` | `destructive` | Forget a Requester/Contact |
| `requesters.get` | `freshservice.api.requesters.get` | `read` | View a Requester/Contact |
| `requesters.list` | `freshservice.api.requesters.list` | `read` | List All Requesters/Contacts |
| `requesters.update` | `freshservice.api.requesters.update` | `write` | Update a Requester/Contact |
| `requests.list` | `freshservice.api.requests.list` | `read` | List all Associated Requests |
| `tasks.create` | `freshservice.api.tasks.create` | `write` | Create a Task in Freshservice. |
| `tasks.createForChanges` | `freshservice.api.tasks.createForChanges` | `write` | Create a Task in Freshservice. |
| `tasks.createForProblems` | `freshservice.api.tasks.createForProblems` | `write` | Create a Task in Freshservice. |
| `tasks.createForReleases` | `freshservice.api.tasks.createForReleases` | `write` | Create a Task in Freshservice. |
| `tasks.delete` | `freshservice.api.tasks.delete` | `destructive` | Delete a Task in Freshservice. |
| `tasks.deleteForChanges` | `freshservice.api.tasks.deleteForChanges` | `destructive` | Delete a Task in Freshservice. |
| `tasks.deleteForProblems` | `freshservice.api.tasks.deleteForProblems` | `destructive` | Delete a Task in Freshservice. |
| `tasks.deleteForReleases` | `freshservice.api.tasks.deleteForReleases` | `destructive` | Delete a Task in Freshservice. |
| `tasks.list` | `freshservice.api.tasks.list` | `read` | View all Tasks in Freshservice. |
| `tasks.listForChanges` | `freshservice.api.tasks.listForChanges` | `read` | View all Tasks in Freshservice. |
| `tasks.listForProblems` | `freshservice.api.tasks.listForProblems` | `read` | View all Tasks in Freshservice. |
| `tasks.listForReleases` | `freshservice.api.tasks.listForReleases` | `read` | View all Tasks in Freshservice. |
| `tasks.update` | `freshservice.api.tasks.update` | `write` | Update a Task in Freshservice. |
| `tasks.updateForChanges` | `freshservice.api.tasks.updateForChanges` | `write` | Update a Task in Freshservice. |
| `tasks.updateForProblems` | `freshservice.api.tasks.updateForProblems` | `write` | Update a Task in Freshservice. |
| `tickets.create` | `freshservice.api.tickets.create` | `destructive` | Create a Ticket in Freshservice. |
| `tickets.createChildTicket` | `freshservice.api.tickets.createChildTicket` | `destructive` | Create a Child Ticket |
| `tickets.createRequestedItems` | `freshservice.api.tickets.createRequestedItems` | `write` | Add Catalog Item to Existing Service Request |
| `tickets.delete` | `freshservice.api.tickets.delete` | `destructive` | Delete a Ticket in Freshservice. |
| `tickets.demote` | `freshservice.api.tickets.demote` | `write` | Demote an incident from a major incident |
| `tickets.get` | `freshservice.api.tickets.get` | `read` | View a Ticket in Freshservice. |
| `tickets.list` | `freshservice.api.tickets.list` | `read` | View List of Tickets |
| `tickets.listActivities` | `freshservice.api.tickets.listActivities` | `read` | Get Ticket Activity in Freshservice. |
| `tickets.listRequestedItems` | `freshservice.api.tickets.listRequestedItems` | `read` | View Requested Items of a Service Request |
| `tickets.moveWorkspace` | `freshservice.api.tickets.moveWorkspace` | `write` | Move a Ticket in Freshservice. |
| `tickets.promote` | `freshservice.api.tickets.promote` | `write` | Promote an incident to a major incident |
| `tickets.search` | `freshservice.api.tickets.search` | `read` | Filter Tickets in Freshservice. |
| `tickets.update` | `freshservice.api.tickets.update` | `write` | Update a Ticket in Freshservice. |
| `tickets.updateRequestedItems` | `freshservice.api.tickets.updateRequestedItems` | `write` | Update Requested Items of a Service Request |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/freshservice

## License

Apache-2.0
