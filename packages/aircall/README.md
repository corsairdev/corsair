# @corsair-dev/aircall

Manage Aircall calls, contacts, messages, and users (86 operations).

## Install

```bash
pnpm add @corsair-dev/aircall
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calls.archive` | `aircall.api.calls.archive` | `write` | Sets the archived attribute of a Call to false . |
| `calls.comment` | `aircall.api.calls.comment` | `destructive` | Comments (also called Notes) can be added to Calls and a Call can have a maximum of five of them. After five comments added, those requests will fail with a 400 HTTP code. A comment posted via the Public API does not have an owner. |
| `calls.dial` | `aircall.api.calls.dial` | `destructive` | Outbound calls can be automatically started for a User from their Aircall Workspace. It is often used to build a Click-to-call feature! |
| `calls.dialInWorkspace` | `aircall.api.calls.dialInWorkspace` | `destructive` | Sending a request to this endpoint will fill the User's Aircall Workspace with the to params. They will then be able to start the call within Aircall Workspace and will be free to choose from which Number they want to start the call from. It is often used to build a Click-to-dial feature! |
| `calls.get` | `aircall.api.calls.get` | `read` | Use this endpoint to asynchronously retrieve a Call data like duration, direction, status, timestamps, comments or tags… |
| `calls.getActionItems` | `aircall.api.calls.getActionItems` | `read` | Use this endpoint to get action items from a call. |
| `calls.getCustomSummaryResult` | `aircall.api.calls.getCustomSummaryResult` | `read` | Use this endpoint to retrieve the custom summary result for a specific call. |
| `calls.getEvaluations` | `aircall.api.calls.getEvaluations` | `read` | Use this endpoint to retrieve the evaluations for a specific call. |
| `calls.getPlaybookResult` | `aircall.api.calls.getPlaybookResult` | `read` | Use this endpoint to get playbook result from a call. You'll need to subscribe to AI Assist Pro to generate and to call this endpoint. |
| `calls.getPredictedCsat` | `aircall.api.calls.getPredictedCsat` | `read` | Use this endpoint to retrieve Predicted CSAT scores. |
| `calls.getRealtimeTranscription` | `aircall.api.calls.getRealtimeTranscription` | `read` | realtime_transcription endpoint will be deprecated soon. Please migrate to transcription endpoint. |
| `calls.getSentiments` | `aircall.api.calls.getSentiments` | `read` | Use this endpoint to retrieve sentiments. |
| `calls.getSummary` | `aircall.api.calls.getSummary` | `read` | Use this endpoint to retrieve summary from a call. |
| `calls.getTopics` | `aircall.api.calls.getTopics` | `read` | Use this endpoint to retrieve topics from a call. |
| `calls.getTranscription` | `aircall.api.calls.getTranscription` | `read` | Use this endpoint to retrieve a transcription after a call is ended. |
| `calls.list` | `aircall.api.calls.list` | `read` | Fetch all Calls associated to a company and their information. |
| `calls.pauseRecording` | `aircall.api.calls.pauseRecording` | `write` | When live recording is active on a Call , it can be automatically paused via the Public API. |
| `calls.resumeRecording` | `aircall.api.calls.resumeRecording` | `write` | When live recording is active on a Call and has been paused, it can be automatically resumed via the Public API. |
| `calls.search` | `aircall.api.calls.search` | `read` | Search for specific Calls depending on several Query Params like user_id , phone_number or tags . Given a call transferred between A and B phone numbers, the call will not appear when filtering by A but it will for B . |
| `calls.sendInsightCards` | `aircall.api.calls.sendInsightCards` | `destructive` | Insight Cards display custom data to Agents in their Aircall Workspace during ongoing Calls. |
| `calls.tag` | `aircall.api.calls.tag` | `write` | Tags are created in the Dashboard by Admins and calls can be tagged by Agents from Aircall Workspace . |
| `calls.transfer` | `aircall.api.calls.transfer` | `destructive` | Calls can be transferred to another User , Team or phone number. |
| `calls.unarchive` | `aircall.api.calls.unarchive` | `write` | Sets the archived attribute of a Call to false . |
| `company.get` | `aircall.api.company.get` | `read` | Company information can be retrieved with this GET request. |
| `configuration.create` | `aircall.api.configuration.create` | `destructive` | Create or update the number configuration to allow a number to use the Send Message Skipping Aircall Inbox or Send WhatsApp Message Skipping Aircall Inbox endpoints. |
| `configuration.deleteMany` | `aircall.api.configuration.deleteMany` | `destructive` | Delete configuration associated to a number Numbers for Aircall Messaging public api. |
| `configuration.list` | `aircall.api.configuration.list` | `destructive` | Fetch settings associated to a number Numbers and their information for Aircall Messaging public api. |
| `connection.ping` | `aircall.api.connection.ping` | `read` | Verify the Aircall API credential |
| `contacts.create` | `aircall.api.contacts.create` | `write` | Contacts created via Aircall Public API will be automatically shared across the company. |
| `contacts.delete` | `aircall.api.contacts.delete` | `destructive` | Delete a contact from the Company. |
| `contacts.get` | `aircall.api.contacts.get` | `read` | Retrieve details of a specific Contact. |
| `contacts.list` | `aircall.api.contacts.list` | `read` | Fetch all the shared Contacts associated to a company with their phone numbers and emails information. |
| `contacts.search` | `aircall.api.contacts.search` | `read` | Search within a company's shared Contacts with extra query parameters. |
| `contacts.update` | `aircall.api.contacts.update` | `write` | Update a shared Contact. Response will be the updated Contact. |
| `conversations.assign` | `aircall.api.conversations.assign` | `write` | Assigns a Conversation to a User , or reassigns it to another User. |
| `conversations.close` | `aircall.api.conversations.close` | `write` | Closes an opened Conversation . This is the same action as when an agent closes a Conversation in Aircall Workspace. |
| `conversations.get` | `aircall.api.conversations.get` | `read` | Fetch the data of a single Conversation with its id : status, Number, assignee and dates. |
| `conversations.list` | `aircall.api.conversations.list` | `read` | Fetch all Conversations of a company, with the most recent ones first. |
| `conversations.markRead` | `aircall.api.conversations.markRead` | `write` | Marks a Conversation as read for every User of your Company who has it unread. |
| `conversations.markUnread` | `aircall.api.conversations.markUnread` | `write` | Marks a Conversation as unread for every User assigned to its Number . |
| `conversations.reopen` | `aircall.api.conversations.reopen` | `write` | Reopens a closed Conversation . |
| `emailDetails.create` | `aircall.api.emailDetails.create` | `write` | Emails can be added one by one to a Contact (with a limit of 20, beyond 20 emails, a 400 error will be returned). |
| `emailDetails.delete` | `aircall.api.emailDetails.delete` | `destructive` | Email addresses can be removed from a Contact by using the following endpoint. |
| `emailDetails.update` | `aircall.api.emailDetails.update` | `write` | The value field must be sent each time an email address is updated. |
| `engagements.list` | `aircall.api.engagements.list` | `read` | Fetch the history of a Conversation : its calls, messages, WhatsApp messages, assignments, unassignments, closes and reopens. The most recent Engagements come first. |
| `messages.send` | `aircall.api.messages.send` | `destructive` | Send a text message or a multimedia message from a public api configured number. |
| `messages.sendGroup` | `aircall.api.messages.sendGroup` | `destructive` | Send a group message with text or multimedia from a public api configured number. |
| `messages.sendGroupInWorkspace` | `aircall.api.messages.sendGroupInWorkspace` | `destructive` | Send a group text message from an Aircall SMS-capable number that will be stored and added in the group conversation. If no group conversation with the recipients already exists, it will be created. |
| `messages.sendInWorkspace` | `aircall.api.messages.sendInWorkspace` | `destructive` | Send a text message from an Aircall SMS-capable number that will be stored and added in the agents’ conversation. If no conversation with the recipient already exists, it will be created. |
| `messages.sendWhatsApp` | `aircall.api.messages.sendWhatsApp` | `destructive` | Send a WhatsApp message (text, media, or template) from a WhatsApp-capable number directly to a recipient, without storing the message in the Aircall agent inbox. |
| `messages.sendWhatsAppInWorkspace` | `aircall.api.messages.sendWhatsAppInWorkspace` | `destructive` | Send a WhatsApp message from an Aircall WhatsApp-capable number that will be stored and visible in the agents' conversation inbox. If no conversation with the recipient already exists, it will be created. |
| `numbers.get` | `aircall.api.numbers.get` | `read` | Retrieve details of a specific Number . |
| `numbers.getRegistrationStatus` | `aircall.api.numbers.getRegistrationStatus` | `read` | Fetch compliance status for: |
| `numbers.getWhatsappStatus` | `aircall.api.numbers.getWhatsappStatus` | `read` | Retrieve the current WhatsApp registration and health status of a WhatsApp-capable number. Use this endpoint to check whether a number is online, its messaging limit tier, and whether it can currently send messages. |
| `numbers.list` | `aircall.api.numbers.list` | `read` | Fetch all Numbers associated to a company and their information. |
| `numbers.update` | `aircall.api.numbers.update` | `write` | Updates a specific Number . Response will be the updated Number . |
| `phoneDetails.create` | `aircall.api.phoneDetails.create` | `write` | Phone numbers can be added one by one to a Contact (with a limit of 20, beyond 20 numbers, a 400 error will be returned). |
| `phoneDetails.delete` | `aircall.api.phoneDetails.delete` | `destructive` | Phone numbers can be removed from a Contact by using the following endpoint. |
| `phoneDetails.update` | `aircall.api.phoneDetails.update` | `write` | Phone number's value will be normalized before being stored. |
| `recording.deleteMany` | `aircall.api.recording.deleteMany` | `destructive` | Delete the recording of a specific Call . It takes between 10 and 15 minutes to delete a call recording from our servers. |
| `tags.create` | `aircall.api.tags.create` | `write` | Aircall will perform validation before inserting new Tag (like presence of a name ). |
| `tags.delete` | `aircall.api.tags.delete` | `destructive` | Tag will be removed from Calls . |
| `tags.get` | `aircall.api.tags.get` | `read` | Retrieve details of a specific Tag. |
| `tags.list` | `aircall.api.tags.list` | `read` | Fetch all Tags associated to a company and their information. |
| `tags.update` | `aircall.api.tags.update` | `write` | Some fields can be updated via the Public API. |
| `teams.addUser` | `aircall.api.teams.addUser` | `write` | Users can be added one by one to a Team . |
| `teams.create` | `aircall.api.teams.create` | `write` | A name must be provided when creating a Team . |
| `teams.delete` | `aircall.api.teams.delete` | `destructive` | When deleting Teams , they will be removed from the Numbers call distribution. |
| `teams.get` | `aircall.api.teams.get` | `read` | Retrieve details of a specific Team . |
| `teams.list` | `aircall.api.teams.list` | `read` | Fetch all Teams associated to a company and their information. |
| `teams.removeUser` | `aircall.api.teams.removeUser` | `destructive` | Users can be deleted one by one from a Team . |
| `templates.list` | `aircall.api.templates.list` | `read` | Retrieve a paginated list of WhatsApp templates associated with a WhatsApp-capable number. The number must be registered for WhatsApp to use this endpoint. |
| `users.create` | `aircall.api.users.create` | `destructive` | Users can be created one at a time. After creation, a unique user ID will be included in the response's payload. An invitation email will be sent to the User V2 , they will have to confirm their account before being able to use Aircall. |
| `users.delete` | `aircall.api.users.delete` | `destructive` | When deleting a User , all data associated to them will also be destroyed and won't be recoverable. |
| `users.get` | `aircall.api.users.get` | `read` | Retrieve details of a specific User V2 . |
| `users.getAvailability` | `aircall.api.users.getAvailability` | `read` | Retrieve the detailed availability of a specific User, displayed in the Dashboard's Activity Feed. |
| `users.list` | `aircall.api.users.list` | `read` | Fetch all Users V2 associated to a Company and their information. |
| `users.listAvailability` | `aircall.api.users.listAvailability` | `read` | List the detailed availability of all Users, displayed in the Dashboard's Activity Feed. |
| `users.listNumbers` | `aircall.api.users.listNumbers` | `read` | Fetch all Numbers associated to a specific User V2 . |
| `users.update` | `aircall.api.users.update` | `write` | Some fields can be updated via the Public API. For instance, a User V2's availability status could be automatically updated based on information from their calendar or a workforce management tool. |
| `voicemail.deleteMany` | `aircall.api.voicemail.deleteMany` | `destructive` | Delete the voicemail of a specific Call . It can take up to 1 minute to delete a call voicemail from our servers. |
| `webhooks.create` | `aircall.api.webhooks.create` | `destructive` | Webhook creation can be done either from the Aircall Dashboard or via the Public API. Webhook have a list of events attached to it, linked to Calls , Users , Contacts and/or Numbers . |
| `webhooks.delete` | `aircall.api.webhooks.delete` | `destructive` | Webhook objects can be deleted either from the Aircall Dashboard or via the Public API. Aircall will stop sending events and configuration of the Webhook will be lost. |
| `webhooks.get` | `aircall.api.webhooks.get` | `destructive` | Retrieve details of a specific Webhook. |
| `webhooks.list` | `aircall.api.webhooks.list` | `destructive` | Fetch all Webhooks associated to a company and their information. |
| `webhooks.update` | `aircall.api.webhooks.update` | `destructive` | Webhook objects can be updated either from the Aircall Dashboard or via the Public API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 72 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aircall

## License

Apache-2.0
