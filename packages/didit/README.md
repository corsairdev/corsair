# @corsair-dev/didit

Manage Didit verification sessions, workflows, case reviews, lists, user and business records and signed event destinations.

## Install

```bash
pnpm add @corsair-dev/didit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `billing.balance` | `didit.api.billing.balance` | `read` | Read the current credit balance and automatic refill settings. |
| `blocklist.add` | `didit.api.blocklist.add` | `destructive` | Change the selected blocklist entries for a session. |
| `blocklist.list` | `didit.api.blocklist.list` | `read` | Inspect blocklisted session identifiers and dates. |
| `blocklist.remove` | `didit.api.blocklist.remove` | `destructive` | Change the selected blocklist entries for a session. |
| `businesses.changeStatus` | `didit.api.businesses.changeStatus` | `destructive` | Change the business lifecycle state. Blocking also updates the blocklist. |
| `businesses.create` | `didit.api.businesses.create` | `destructive` | Create a business record for the application. |
| `businesses.delete` | `didit.api.businesses.delete` | `destructive` | Delete selected businesses and related records. |
| `businesses.get` | `didit.api.businesses.get` | `read` | Read a business by external identifier. |
| `businesses.list` | `didit.api.businesses.list` | `read` | List businesses with session and decision counts. |
| `businesses.update` | `didit.api.businesses.update` | `destructive` | Change the business profile or review status. |
| `cases.addNote` | `didit.api.cases.addNote` | `destructive` | Add a case comment and optionally notify reviewers. |
| `cases.create` | `didit.api.cases.create` | `write` | Create a review case. |
| `cases.delete` | `didit.api.cases.delete` | `destructive` | Delete a specific investigation case. |
| `cases.get` | `didit.api.cases.get` | `read` | Read case details. |
| `cases.list` | `didit.api.cases.list` | `read` | Filter the case queue by ownership, priority, due dates and status. |
| `cases.notes` | `didit.api.cases.notes` | `read` | List review notes for a case. |
| `cases.requestInfo` | `didit.api.cases.requestInfo` | `destructive` | Move the case into the awaiting user state. |
| `cases.resolve` | `didit.api.cases.resolve` | `destructive` | Resolve an investigation with a decision. |
| `cases.statistics` | `didit.api.cases.statistics` | `read` | Read case queue totals and trends. |
| `cases.transfer` | `didit.api.cases.transfer` | `destructive` | Transfer a case to another blueprint. |
| `cases.update` | `didit.api.cases.update` | `write` | Change case priority, due date, tags or team. |
| `lists.addEntry` | `didit.api.lists.addEntry` | `destructive` | Add a value or session reference to an existing list. |
| `lists.create` | `didit.api.lists.create` | `write` | Create a custom list or allowlist. |
| `lists.delete` | `didit.api.lists.delete` | `destructive` | Delete a list and its entries. |
| `lists.deleteEntry` | `didit.api.lists.deleteEntry` | `destructive` | Remove an entry from a list. |
| `lists.entries` | `didit.api.lists.entries` | `read` | Search list entries by text or reference session. |
| `lists.get` | `didit.api.lists.get` | `read` | Read list details and entry count. |
| `lists.list` | `didit.api.lists.list` | `read` | Find lists by type and entry type. |
| `lists.update` | `didit.api.lists.update` | `write` | Rename a list and edit its description. |
| `sessions.create` | `didit.api.sessions.create` | `destructive` | Start a billable verification. Keep the returned session token and verification link private. |
| `sessions.delete` | `didit.api.sessions.delete` | `destructive` | Permanently delete the session with explicit retention settings. |
| `sessions.get` | `didit.api.sessions.get` | `read` | Read verification reports and optionally include events, prior submissions or both. |
| `sessions.list` | `didit.api.sessions.list` | `read` | Find verification sessions by workflow, time, status, identity and review filters. |
| `sessions.updateStatus` | `didit.api.sessions.updateStatus` | `destructive` | Approve, decline or request resubmission after human review. |
| `users.changeStatus` | `didit.api.users.changeStatus` | `destructive` | Change the user lifecycle state. Blocking also updates the blocklist. |
| `users.create` | `didit.api.users.create` | `destructive` | Create a user record for the application. |
| `users.delete` | `didit.api.users.delete` | `destructive` | Delete selected users and related records. |
| `users.get` | `didit.api.users.get` | `read` | Read a user by external identifier. |
| `users.list` | `didit.api.users.list` | `read` | List users with session and decision counts. |
| `users.lookup` | `didit.api.users.lookup` | `write` | Create a temporary match set for use with users.list. |
| `users.update` | `didit.api.users.update` | `destructive` | Change the user profile or review status. |
| `webhooks.activity` | `didit.api.webhooks.activity` | `read` | Read destination failure alerts in the application activity feed. |
| `webhooks.analytics` | `didit.api.webhooks.analytics` | `read` | Read webhook success and failure analytics. |
| `webhooks.createDestination` | `didit.api.webhooks.createDestination` | `destructive` | Subscribe an HTTPS destination to selected events. Retrieve its secret in the console. |
| `webhooks.deleteDestination` | `didit.api.webhooks.deleteDestination` | `destructive` | Stop sending events to the selected destination. |
| `webhooks.getDelivery` | `didit.api.webhooks.getDelivery` | `read` | Inspect response timing and status without original payloads or headers. |
| `webhooks.getDestination` | `didit.api.webhooks.getDestination` | `read` | Read destination configuration without revealing the signing secret. |
| `webhooks.listDeliveries` | `didit.api.webhooks.listDeliveries` | `read` | Find deliveries within an optional date range. |
| `webhooks.listDestinations` | `didit.api.webhooks.listDestinations` | `read` | List event destinations and delivery counts. |
| `webhooks.resend` | `didit.api.webhooks.resend` | `destructive` | Replay one webhook delivery to its destination. |
| `webhooks.updateDestination` | `didit.api.webhooks.updateDestination` | `destructive` | Update a destination. Supplying subscribed_events replaces the complete selection. |
| `workflows.create` | `didit.api.workflows.create` | `destructive` | Create a linear verification workflow with ordered feature settings. |
| `workflows.delete` | `didit.api.workflows.delete` | `destructive` | Delete a workflow by settings UUID. |
| `workflows.get` | `didit.api.workflows.get` | `read` | Inspect a workflow by its settings UUID. |
| `workflows.list` | `didit.api.workflows.list` | `read` | List verification workflow versions. |
| `workflows.update` | `didit.api.workflows.update` | `destructive` | Update verification features and publication settings. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 50 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/didit

## License

Apache-2.0
