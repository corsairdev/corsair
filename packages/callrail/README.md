# @corsair-dev/callrail

Manage CallRail calls, trackers, companies, messages, and forms (70 operations).

## Install

```bash
pnpm add @corsair-dev/callrail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `callrail.api.accounts.get` | `read` | Retrieving A Single Account in CallRail. |
| `accounts.list` | `callrail.api.accounts.list` | `read` | Listing All Accounts in CallRail. |
| `callerIds.create` | `callrail.api.callerIds.create` | `destructive` | Creating an Outbound Caller ID in CallRail. |
| `callerIds.delete` | `callrail.api.callerIds.delete` | `destructive` | Deleting an Outbound Caller ID in CallRail. |
| `callerIds.get` | `callrail.api.callerIds.get` | `read` | Retrieving a Single Outbound Caller ID in CallRail. |
| `callerIds.list` | `callrail.api.callerIds.list` | `read` | Listing All Outbound Caller ID's in CallRail. |
| `calls.get` | `callrail.api.calls.get` | `read` | Retrieving a Single Call in CallRail. |
| `calls.getRecording` | `callrail.api.calls.getRecording` | `read` | Retrieving a Single Call Recording in CallRail. |
| `calls.getTimeSeries` | `callrail.api.calls.getTimeSeries` | `read` | Summarizing Call Data by Time Series in CallRail. |
| `calls.list` | `callrail.api.calls.list` | `read` | Listing All Calls in CallRail. |
| `calls.place` | `callrail.api.calls.place` | `destructive` | Creating an Outbound Phone Call in CallRail. |
| `calls.summarize` | `callrail.api.calls.summarize` | `read` | Summarizing Call Data in CallRail. |
| `calls.update` | `callrail.api.calls.update` | `write` | Updating a Call in CallRail. |
| `companies.create` | `callrail.api.companies.create` | `write` | Creating a Company in CallRail. |
| `companies.delete` | `callrail.api.companies.delete` | `destructive` | Disabling a Company in CallRail. |
| `companies.get` | `callrail.api.companies.get` | `read` | Retrieving a Single Company in CallRail. |
| `companies.list` | `callrail.api.companies.list` | `read` | Listing All Companies in CallRail. |
| `companies.updateMany` | `callrail.api.companies.updateMany` | `write` | Update Multiple Companies in CallRail. |
| `conversations.get` | `callrail.api.conversations.get` | `read` | Retrieving A Single Text Conversation in CallRail. |
| `conversations.list` | `callrail.api.conversations.list` | `read` | Listing All Conversations in CallRail. |
| `formSubmissions.create` | `callrail.api.formSubmissions.create` | `write` | Creating a form submission in CallRail. |
| `formSubmissions.ignoreFields` | `callrail.api.formSubmissions.ignoreFields` | `write` | Ignoring Form Fields in CallRail. |
| `formSubmissions.list` | `callrail.api.formSubmissions.list` | `read` | Listing All Form Submissions in CallRail. |
| `formSubmissions.summarize` | `callrail.api.formSubmissions.summarize` | `read` | Summarizing Form Data in CallRail. |
| `formSubmissions.update` | `callrail.api.formSubmissions.update` | `write` | Updating a Form Submission in CallRail. |
| `integrationFilters.create` | `callrail.api.integrationFilters.create` | `write` | Creating an Integration Filter in CallRail. |
| `integrationFilters.delete` | `callrail.api.integrationFilters.delete` | `destructive` | Deleting an Integration Filter in CallRail. |
| `integrationFilters.get` | `callrail.api.integrationFilters.get` | `read` | Retrieving a Single Integration Filter in CallRail. |
| `integrationFilters.list` | `callrail.api.integrationFilters.list` | `read` | Listing All Integration Filters in CallRail. |
| `integrationFilters.update` | `callrail.api.integrationFilters.update` | `write` | Updating an Integration Filter in CallRail. |
| `integrations.create` | `callrail.api.integrations.create` | `write` | Creating an Integration in CallRail. |
| `integrations.delete` | `callrail.api.integrations.delete` | `destructive` | Disabling an Integration in CallRail. |
| `integrations.get` | `callrail.api.integrations.get` | `read` | Retrieving a Single Integration in CallRail. |
| `integrations.list` | `callrail.api.integrations.list` | `read` | Listing All Integrations in CallRail. |
| `integrations.update` | `callrail.api.integrations.update` | `destructive` | Updating an Integration in CallRail. |
| `leads.getTimeline` | `callrail.api.leads.getTimeline` | `read` | Retrieving a Single Lead Timeline in CallRail. |
| `leads.list` | `callrail.api.leads.list` | `read` | Listing All Leads in CallRail. |
| `messageFlows.create` | `callrail.api.messageFlows.create` | `destructive` | Creating a message flow in CallRail. |
| `messageFlows.delete` | `callrail.api.messageFlows.delete` | `destructive` | Deleting a message flow in CallRail. |
| `messageFlows.get` | `callrail.api.messageFlows.get` | `read` | Retrieving a single message flow in CallRail. |
| `messageFlows.list` | `callrail.api.messageFlows.list` | `read` | Listing all message flows in CallRail. |
| `messageFlows.update` | `callrail.api.messageFlows.update` | `destructive` | Updating a message flow in CallRail. |
| `messages.send` | `callrail.api.messages.send` | `destructive` | Send a Text Message in CallRail. |
| `notifications.create` | `callrail.api.notifications.create` | `destructive` | Creating a Notification in CallRail. |
| `notifications.delete` | `callrail.api.notifications.delete` | `destructive` | Removing a Notification in CallRail. |
| `notifications.list` | `callrail.api.notifications.list` | `read` | Listing All Notifications in CallRail. |
| `notifications.update` | `callrail.api.notifications.update` | `destructive` | Updating a Notification in CallRail. |
| `pageViews.listForCall` | `callrail.api.pageViews.listForCall` | `read` | Retrieving All Page Views For A Call in CallRail. |
| `smsThreads.get` | `callrail.api.smsThreads.get` | `read` | Retrieving A Single SMS Thread in CallRail. |
| `smsThreads.list` | `callrail.api.smsThreads.list` | `read` | Listing All SMS Threads in CallRail. |
| `smsThreads.update` | `callrail.api.smsThreads.update` | `write` | Update an SMS Thread in CallRail. |
| `summaryEmails.create` | `callrail.api.summaryEmails.create` | `destructive` | Create a Summary Email Subscription in CallRail. |
| `summaryEmails.delete` | `callrail.api.summaryEmails.delete` | `destructive` | Delete a Summary Email Subscription in CallRail. |
| `summaryEmails.get` | `callrail.api.summaryEmails.get` | `read` | Retrieving a Summary Email Subscription in CallRail. |
| `summaryEmails.list` | `callrail.api.summaryEmails.list` | `read` | Listing All Summary Email Subscriptions in CallRail. |
| `summaryEmails.update` | `callrail.api.summaryEmails.update` | `destructive` | Update a Summary Email Subscription in CallRail. |
| `tags.create` | `callrail.api.tags.create` | `write` | Creating a Tag in CallRail. |
| `tags.delete` | `callrail.api.tags.delete` | `destructive` | Removing a Tag in CallRail. |
| `tags.list` | `callrail.api.tags.list` | `read` | Retrieving All Tags in CallRail. |
| `tags.update` | `callrail.api.tags.update` | `write` | Updating a Tag in CallRail. |
| `trackers.create` | `callrail.api.trackers.create` | `destructive` | Create a source or session tracking number in CallRail. |
| `trackers.delete` | `callrail.api.trackers.delete` | `destructive` | Disabling a Tracker in CallRail. |
| `trackers.get` | `callrail.api.trackers.get` | `read` | Retrieving a Single Tracker in CallRail. |
| `trackers.list` | `callrail.api.trackers.list` | `read` | Listing All Trackers in CallRail. |
| `trackers.update` | `callrail.api.trackers.update` | `destructive` | Update a source or session tracking number in CallRail. |
| `users.create` | `callrail.api.users.create` | `destructive` | Creating a User in CallRail. |
| `users.delete` | `callrail.api.users.delete` | `destructive` | Deleting a User in CallRail. |
| `users.get` | `callrail.api.users.get` | `read` | Retrieving a Single User in CallRail. |
| `users.list` | `callrail.api.users.list` | `read` | Listing All Users in CallRail. |
| `users.update` | `callrail.api.users.update` | `write` | Updating a User in CallRail. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/callrail

## License

Apache-2.0
